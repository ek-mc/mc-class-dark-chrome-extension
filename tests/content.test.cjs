const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, existsSync } = require('node:fs');
const vm = require('node:vm');
const source = readFileSync('content.js', 'utf8');
function fixture({ paths = [], grid = null, list = null, stored = false } = {}) {
  const images = paths.map(src => ({ dataset: {}, style: {}, src, getAttribute() { return this.src; } }));
  const storage = new Map(stored ? [['mc-class-force-list-clicked:/lessons?q=1', '1']] : []);
  const callbacks = {};
  let observerOptions;
  const document = {
    documentElement: {}, querySelectorAll: () => images,
    querySelector: selector => selector.includes('grid-view') ? grid : list,
    addEventListener: (event, fn) => { callbacks[event] = fn; }
  };
  vm.runInNewContext(source, {
    document, location: { pathname: '/lessons', search: '?q=1' }, window: {},
    sessionStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) },
    MouseEvent: class { constructor(type, options) { this.type = type; Object.assign(this, options); } },
    MutationObserver: class { constructor(fn) { callbacks.mutation = fn; } observe(element, options) { assert.equal(element, document.documentElement); observerOptions = options; } }
  });
  return { images, storage, callbacks, get observerOptions() { return observerOptions; } };
}
test('lesson and news missing previews become local SVG; normal images are untouched', () => {
  const f = fixture({ paths: ['/admin/lessons/cover/NoPhoto.jpg', '/admin/news/photos/nophoto.jpg', '/real.jpg'] });
  for (const img of f.images.slice(0, 2)) {
    assert.match(img.src, /^data:image\/svg\+xml/);
    assert.match(decodeURIComponent(img.src), /No Preview/);
    assert.equal(img.dataset.darkPatched, '1');
    assert.equal(img.style.borderRadius, '8px');
  }
  assert.equal(f.images[2].src, '/real.jpg');
  assert.deepEqual(f.images[2].dataset, {});
});
test('DOMContentLoaded and mutations patch new images without rewriting patched images', () => {
  const f = fixture({ paths: ['/admin/lessons/cover/nophoto.jpg'] });
  const first = f.images[0].src;
  const added = { src: '/admin/news/photos/nophoto.jpg', dataset: {}, style: {}, getAttribute() { return this.src; } };
  f.images.push(added); f.callbacks.DOMContentLoaded(); f.callbacks.mutation();
  assert.equal(f.images[0].src, first); assert.equal(added.dataset.darkPatched, '1');
  assert.equal(f.observerOptions.childList, true); assert.equal(f.observerOptions.subtree, true);
});
test('active grid triggers existing list switching only once per page session', () => {
  let dispatched = 0, clicked = 0;
  const list = { dispatchEvent(e) { assert.equal(e.type, 'click'); assert.equal(e.bubbles, true); dispatched++; }, click() { clicked++; } };
  const f = fixture({ grid: { className: 'LessonView RDCicon-grid-view active' }, list });
  f.callbacks.mutation(); f.callbacks.DOMContentLoaded();
  assert.equal(dispatched, 1); assert.equal(clicked, 1);
  assert.equal(f.storage.get('mc-class-force-list-clicked:/lessons?q=1'), '1');
});
test('existing session choice never dispatches clicks', () => {
  fixture({ stored: true, grid: { className: 'active' }, list: { dispatchEvent() { assert.fail('unexpected click'); }, click() { assert.fail('unexpected click'); } } });
});
test('already-list view records choice and absent controls do not write session state', () => {
  const f = fixture({ grid: { className: 'grid' }, list: {} });
  assert.equal(f.storage.size, 1);
  assert.equal(fixture().storage.size, 0);
});
test('manifest references real packaged files and keeps injection limited to MC-Class', () => {
  const m = JSON.parse(readFileSync('manifest.json', 'utf8'));
  assert.equal(m.manifest_version, 3);
  const c = m.content_scripts[0];
  assert.deepEqual(c.matches, ['*://mc-class.gr/*', '*://*.mc-class.gr/*']);
  assert.equal(c.run_at, 'document_start');
  for (const file of [...c.css, ...c.js, ...Object.values(m.icons)]) assert.ok(existsSync(file), file);
});
