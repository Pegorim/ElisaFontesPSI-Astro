import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const layout = readFileSync(new URL('../src/layouts/Layout.astro', import.meta.url), 'utf8');
const script = [...layout.matchAll(/<script is:inline>([\s\S]*?)<\/script>/g)]
  .find(([,code]) => code.includes('whatsapp_cta_click'))[1];

function simulate(href, enabled=true) {
  const hits = [];
  class Element {
    closest(selector) {
      assert.equal(selector, 'a[data-whatsapp-cta]');
      return href && Object.assign(new URL(href), {dataset:{whatsappCta:'header_nav'}});
    }
  }
  const window = {location:new URL('https://elisafontes.com.br/contato/?utm_campaign=test&private=1#section')};
  if (enabled) window.gtag = (...args) => hits.push(args);
  const document = {addEventListener(type, handler) {
    assert.equal(type,'click');
    handler({target:new Element()});
  }};
  runInNewContext(script, {Element,window,document});
  return JSON.parse(JSON.stringify(hits));
}
const destination = 'https://wa.me/5521987449887?text=private';
test('one GA4 intent event, no outgoing URL, message or query', () => {
  assert.deepEqual(simulate(destination), [['event','whatsapp_cta_click',{
    send_to:'G-6RJEY1WCFN', cta_id:'header_nav', page_location:'https://elisafontes.com.br/contato/'
  }]]);
});
test('no events on unrelated clicks or missing analytics', () => {
  for (const href of [null,'https://example.org/?url='+destination,'https://wa.me/123']) {
    assert.deepEqual(simulate(href), []);
  }
  assert.deepEqual(simulate(destination,false), []);
});
