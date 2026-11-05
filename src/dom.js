// Mini-helper para construir DOM sin framework. `html:` es solo para nuestros
// propios SVG/íconos de confianza; el texto va siempre como TextNode.

/** Atributos/propiedades de `h()`: `class`, `style` (objeto), `html`, `on*` (handlers) y atributos. @typedef {Record<string, unknown>} Props */
/** Hijo de `h()`: un nodo, o texto; null/false se ignoran. @typedef {Node | string | number | boolean | null | undefined} Kid */

/**
 * El elemento que crea `document.createElement(tag)`: el de la etiqueta si se conoce, si no HTMLElement.
 * @template {string} T
 * @typedef {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : HTMLElement} ElementFor
 */

/**
 * @template {string} T
 * @param {T} tag
 * @param {Props} [props]
 * @param {...(Kid | Kid[])} kids
 * @returns {ElementFor<T>}
 */
export function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const k in props) {
    const v = props[k];
    if (v == null || v === false) continue;
    if (k === 'class') e.className = String(v);
    else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
    else if (k === 'html') e.innerHTML = String(v);
    else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2).toLowerCase(), /** @type {EventListener} */ (v));
    else if (v === true) e.setAttribute(k, '');
    else e.setAttribute(k, String(v));
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue;
    e.append(typeof kid === 'object' && kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return /** @type {ElementFor<T>} */ (e);
}

/**
 * Vacía un nodo y lo devuelve.
 * @template {Node} N
 * @param {N} node
 * @returns {N}
 */
export function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); return node; }
