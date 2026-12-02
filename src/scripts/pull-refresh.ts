const REFRESH_DISTANCE = 88;
const DIRECTION_SLOP = 12;
const initialized = new WeakSet<HTMLElement>();
type PullState = 'waiting' | 'cancel' | 'pulling' | 'ready';

// A horizontal gesture, upward swipe, or ordinary scrolling must not reload.
export function classifyPull(dx: number, dy: number, scrollTop: number): PullState {
  if (scrollTop > 1 || dy < -DIRECTION_SLOP) return 'cancel';
  if (Math.abs(dx) > DIRECTION_SLOP && Math.abs(dx) >= dy) return 'cancel';
  if (dy < DIRECTION_SLOP) return 'waiting';
  if (Math.abs(dx) > dy * .65) return 'cancel';
  return dy >= REFRESH_DISTANCE ? 'ready' : 'pulling';
}

export function setupPullRefresh() {
  const scroller = document.getElementById('main-content');
  const indicator = document.getElementById('pull-refresh-indicator');
  const label = indicator?.querySelector('span');
  if (!scroller || !indicator || !label || initialized.has(scroller)) return;
  initialized.add(scroller);
  let start: { id: number; x: number; y: number } | null = null;
  let ready = false;
  let refreshing = false;
  const blocked = () => document.body.classList.contains('mobile-menu-open')
    || !!document.querySelector('.lightbox-overlay.active, [role="dialog"][aria-hidden="false"], dialog[open]')
    || !!document.activeElement?.matches('input, textarea, select, [contenteditable="true"]');
  function reset() {
    start = null; ready = false;
    if (!refreshing) indicator!.hidden = true;
  }
  scroller.addEventListener('touchstart', event => {
    reset();
    if (refreshing || event.touches.length !== 1 || scroller.scrollTop > 1 || blocked()) return;
    const target = event.target;
    if (target instanceof Element && target.closest('input, textarea, select, button, [contenteditable], .table-scroll, .code-body, pre, .mermaid-diagram__canvas, #friend-request-form')) return;
    const t = event.touches[0];
    start = { id: t.identifier, x: t.clientX, y: t.clientY };
  }, { passive: true });
  scroller.addEventListener('touchmove', event => {
    if (!start) return;
    if (event.touches.length !== 1 || blocked()) { reset(); return; }
    const t = event.touches[0];
    if (t.identifier !== start.id) { reset(); return; }
    const state = classifyPull(t.clientX - start.x, t.clientY - start.y, scroller.scrollTop);
    if (state === 'cancel') { reset(); return; }
    if (state === 'waiting') { ready = false; indicator.hidden = true; return; }
    if (event.cancelable) event.preventDefault();
    ready = state === 'ready';
    indicator.hidden = false;
    label.textContent = ready ? '放開即可刷新' : '下拉刷新';
  }, { passive: false });
  scroller.addEventListener('touchend', event => {
    if (!start || !ready || event.touches.length !== 0 || scroller.scrollTop > 1 || blocked()) { reset(); return; }
    const ended = Array.from(event.changedTouches).find(t => t.identifier === start?.id);
    if (!ended || classifyPull(ended.clientX - start.x, ended.clientY - start.y, scroller.scrollTop) !== 'ready') { reset(); return; }
    refreshing = true;
    start = null;
    label.textContent = '重新整理中…';
    window.location.reload();
  }, { passive: true });
  scroller.addEventListener('touchcancel', reset, { passive: true });
}
