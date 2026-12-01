/**
 * @fileoverview Registry-neutral implementation of Hawk's TypeFlow animation adapter.
 * Runtime-specific entrypoints inject the TypeFlow singleton so npm and JSR can resolve
 * their native dependency specifiers independently.
 * @module hawk-animation-typeflow-core
 */

const DEFAULT_TITLE_CONFIG = {
  speed: 2,
  cursor: '',
  cursorBlink: false,
  typeStyle: 'zoom-in-space',
  direction: 'left',
  respectReducedMotion: true,
};

const DEFAULT_ANCHOR_TITLE_CONFIG = { ...DEFAULT_TITLE_CONFIG };

const DEFAULT_CONTENT_CONFIG = {
  html: true,
  typeStyle: 'zoom-in-space',
  direction: 'left',
  allowedTags: [
    'article',
    'section',
    'div',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'pre',
    'code',
    'table',
    'thead',
    'tbody',
    'tr',
    'th',
    'td',
    'strong',
    'em',
    'blockquote',
    'p',
    'ul',
    'ol',
    'li',
    'dl',
    'dt',
    'dd',
    'details',
    'summary',
    'figure',
    'figcaption',
    'mark',
    'a',
    'kbd',
    'span',
    'b',
    'i',
    'br',
    'hr',
    'del',
  ],
  speed: 2,
  cursor: '',
  respectReducedMotion: true,
};

const PREVIEW_TAGS = new Set([...DEFAULT_CONTENT_CONFIG.allowedTags, 'small', 'sub', 'sup', 'u']);
const LINK_ATTRIBUTES = ['href', 'title', 'target', 'rel'];
const PREVIEW_BLOCKS =
  'h1,h2,h3,h4,h5,h6,p,ul,ol,dl,blockquote,figure,pre,table,details,.hawk-preview-section-row';

function isSafePreviewLink(href, baseURI) {
  try {
    return !/^(?:javascript|data|vbscript):$/.test(new URL(href, baseURI).protocol);
  } catch {
    return false;
  }
}

/** Parses preview HTML inertly and retains the default TypeFlow tag and attribute allow-lists. */
function previewFragment(document, html) {
  const template = document.createElement('template');
  template.innerHTML = html;
  const fragment = document.createDocumentFragment();

  function appendNodes(source, destination) {
    for (const node of source.childNodes) {
      if (node.nodeType === 3) {
        destination.appendChild(document.createTextNode(node.data));
      } else if (node.nodeType === 1) {
        const tag = node.localName;
        if (!PREVIEW_TAGS.has(tag)) {
          appendNodes(node, destination);
          continue;
        }

        const element = document.createElement(tag);
        if (node.hasAttribute('class')) element.setAttribute('class', node.getAttribute('class'));
        if (tag === 'a') {
          for (const name of LINK_ATTRIBUTES) {
            const value = node.getAttribute(name);
            if (value === null) continue;
            if (name === 'href' && !isSafePreviewLink(value, document.baseURI)) continue;
            element.setAttribute(name, value);
          }
          if (element.target === '_blank') element.rel = 'noopener noreferrer';
        }
        appendNodes(node, element);
        destination.appendChild(element);
      }
    }
  }

  appendNodes(template.content, fragment);
  return fragment;
}

/** Reveals a bounded set of visible blocks while leaving the full preview in the DOM. */
function revealPreview(el, viewport, html, respectReducedMotion) {
  el.replaceChildren(previewFragment(el.ownerDocument, html));
  if (!el.animate || viewport.closest('[hidden], [data-hawk-anim-state="closing"]')) return null;
  if (
    respectReducedMotion &&
    el.ownerDocument.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  )
    return null;

  const { top, bottom } = viewport.getBoundingClientRect();
  if (top >= bottom) return null;

  const blocks = [];
  for (const block of el.querySelectorAll(PREVIEW_BLOCKS)) {
    if (blocks[blocks.length - 1]?.contains(block)) continue;
    const bounds = block.getBoundingClientRect();
    if (bounds.top >= bottom) break;
    if (bounds.top >= top && bounds.bottom <= bottom && bounds.height > 0) blocks.push(block);
    if (blocks.length === 8) break;
  }
  if (!blocks.length) return null;

  const animations = blocks.map((block) =>
    block.animate(
      [
        { opacity: 0.35, transform: 'translateY(3px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 220, easing: 'ease-out' }
    )
  );
  const interaction = new AbortController();
  const stop = () => {
    interaction.abort();
    animations.forEach((animation) => animation.cancel());
  };
  for (const event of ['scroll', 'focusin', 'pointerdown']) {
    viewport.addEventListener(event, stop, { passive: true, signal: interaction.signal });
  }
  const promise = Promise.allSettled(animations.map((animation) => animation.finished)).then(
    (outcomes) => {
      interaction.abort();
      return { completed: outcomes.every(({ status }) => status === 'fulfilled'), text: html };
    }
  );
  return { stop, promise };
}

const DEFAULT_ROTATE_CONFIG = {
  holdDuration: 3000,
  pauseBetween: 200,
  respectReducedMotion: true,
  typeConfig: {
    speed: 2,
    cursor: '',
    cursorBlink: false,
    typeStyle: 'zoom-in-space',
    direction: 'left',
  },
  eraseConfig: { speed: 2, eraseStyle: 'end' },
};

/**
 * Builds an animation driver backed by a running TypeFlow instance.
 * @param {object} TypeFlow The TypeFlow singleton.
 * @param {object} [options] Overrides merged into the default title/content/rotate configs.
 * @param {object} [options.title] TypeFlow config for plain (non-anchor) title typing.
 * @param {object} [options.anchorTitle] TypeFlow config for anchor/section title typing.
 * @param {object} [options.content] TypeFlow config for preview content typing.
 * @param {object} [options.rotate] TypeFlow rotate config for placeholder rotation.
 * @returns {import('./hawk-animation-instant.js').HawkAnimationDriver}
 */
export function createHawkAnimationTypeflow(TypeFlow, options = {}) {
  if (!TypeFlow || typeof TypeFlow.type !== 'function') {
    throw new Error('createHawkAnimationTypeflow requires a running TypeFlow instance.');
  }

  const titleConfig = { ...DEFAULT_TITLE_CONFIG, ...options.title };
  const anchorTitleConfig = { ...DEFAULT_ANCHOR_TITLE_CONFIG, ...options.anchorTitle };
  const contentConfig = { ...DEFAULT_CONTENT_CONFIG, ...options.content };
  const usesDefaultPreview = Object.entries(options.content ?? {}).every(
    ([key, value]) => key === 'respectReducedMotion' || value === DEFAULT_CONTENT_CONFIG[key]
  );
  const rotateConfig = {
    ...DEFAULT_ROTATE_CONFIG,
    ...options.rotate,
    typeConfig: { ...DEFAULT_ROTATE_CONFIG.typeConfig, ...options.rotate?.typeConfig },
    eraseConfig: { ...DEFAULT_ROTATE_CONFIG.eraseConfig, ...options.rotate?.eraseConfig },
  };

  return {
    typeTitle(el, text, { isAnchor = false } = {}) {
      return TypeFlow.type(el, text, isAnchor ? anchorTitleConfig : titleConfig);
    },
    typeContent(el, html) {
      const viewport = usesDefaultPreview && el.closest('.hawk-preview-pane');
      if (viewport) return revealPreview(el, viewport, html, contentConfig.respectReducedMotion);
      return TypeFlow.type(el, html, contentConfig);
    },
    rotatePlaceholder(el, strings) {
      return TypeFlow.rotate(el, strings, rotateConfig);
    },
    stop(controller) {
      controller?.stop?.();
    },
  };
}
