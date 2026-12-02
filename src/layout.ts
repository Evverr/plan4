/** How far every panel stands from the screen's edges, and at least from one another. */
export const EDGE = 12;

/** A box on screen. */
export interface Box { left: number; top: number; width: number; height: number }

/** The boxes on screen of what matches the selector and is showing (but `except`). */
export function shownRects(selector: string, except?: Element | null): DOMRect[] {
  return [...document.querySelectorAll(selector)].filter((el) => el !== except && !el.classList.contains('gone')).map((el) => el.getBoundingClientRect()).filter((r) => r.width && r.height);
}

/** Whether a box comes within `gap` of another (or over it). */
export function crowds(a: Box, b: Box, gap = EDGE): boolean {
  return a.left < b.left + b.width + gap && a.left + a.width > b.left - gap && a.top < b.top + b.height + gap && a.top + a.height > b.top - gap;
}

/** The horizontal room a panel popover can use without crossing another visible panel on its row. */
export function horizontalPanelRoom(pop: Box, panels: Box[], viewportWidth: number, edge = EDGE): { left: number; maxWidth: number } {
  const screenRight = Math.max(edge, viewportWidth - edge);
  let rooms: Array<[number, number]> = [[edge, screenRight]];
  for (const panel of panels) {
    const crossesRow = pop.top < panel.top + panel.height + edge && pop.top + pop.height > panel.top - edge;
    if (!crossesRow) continue;
    const cutLeft = Math.max(edge, panel.left - edge), cutRight = Math.min(screenRight, panel.left + panel.width + edge);
    if (cutRight <= cutLeft) continue;
    rooms = rooms.flatMap(([left, right]) => {
      if (cutRight <= left || cutLeft >= right) return [[left, right] as [number, number]];
      const next: Array<[number, number]> = [];
      if (cutLeft > left) next.push([left, cutLeft]);
      if (cutRight < right) next.push([cutRight, right]);
      return next;
    });
  }
  if (!rooms.length) rooms = [[edge, screenRight]];
  const centre = pop.left + pop.width / 2;
  const distance = ([left, right]: [number, number]) => centre < left ? left - centre : centre > right ? centre - right : 0;
  const minControl = Math.min(pop.width, 44), usable = rooms.filter(([left, right]) => right - left >= minControl);
  const choices = usable.length ? usable : rooms;
  choices.sort((a, b) => distance(a) - distance(b) || (b[1] - b[0]) - (a[1] - a[0]));
  const [leftEdge, rightEdge] = choices[0], maxWidth = Math.max(0, rightEdge - leftEdge), width = Math.min(pop.width, maxWidth);
  return {
    left: Math.round(Math.max(leftEdge, Math.min(pop.left, rightEdge - width))),
    maxWidth: Math.round(maxWidth),
  };
}

/**
 * A popover opened from a panel (its palette, a menu of its button), above or below the panel as it
 * opens by itself: turned to the other side when it would lie over the panel or past the window's
 * edge (under the top bar, when level with it), if there's room there. `.down`/`.up` turn it.
 */
export function fitPopover(pop: HTMLElement, panel: Element): void {
  pop.classList.remove('down', 'up');
  const bad = () => {
    const r = pop.getBoundingClientRect(), b = panel.getBoundingClientRect(), bar = document.querySelector('.topbar')?.getBoundingClientRect();
    const top = (bar && bar.left < r.right && bar.right > r.left && bar.top < innerHeight / 2 ? bar.bottom : 0) + EDGE;
    return (r.top < b.bottom && r.bottom > b.top) || r.top < top || r.bottom > innerHeight - EDGE;
  };
  if (!bad()) return;
  const above = pop.getBoundingClientRect().top < panel.getBoundingClientRect().top;
  pop.classList.add(above ? 'down' : 'up');
  if (bad()) pop.classList.remove('down', 'up');
}

/** Keeps every popover opened from `panel` (matching `selector`) clear of it, as it opens. */
export function fitPopovers(panel: HTMLElement, selector: string): () => void {
  const mo = new MutationObserver((records) => {
    for (const r of records) for (const n of r.addedNodes) {
      if (!(n instanceof HTMLElement)) continue;
      const pops = n.matches(selector) ? [n] : [...n.querySelectorAll<HTMLElement>(selector)];
      pops.forEach((p) => fitPopover(p, panel));
    }
  });
  mo.observe(panel, { childList: true, subtree: true });
  return () => mo.disconnect();
}
