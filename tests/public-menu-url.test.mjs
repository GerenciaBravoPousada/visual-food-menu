import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../public/assets/index-BP0a-rN1.js', import.meta.url), 'utf8');
const origin = 'https://visual-food-menu-ten.vercel.app';
const ctx = { URL, location: {origin} };
vm.runInNewContext(source.slice(source.indexOf('function validMenuUrl('), source.indexOf('function co(e)', source.indexOf('function validMenuUrl('))), ctx);
const slug = 'iconiko-rodizio';
const official = 'https://www.iconiko.com.br/menu-online-rodizio';
const company = {slug, publicMenuUrl:official, publicMenuEnabled:true};

test('A URL de divulgação não muda a rota interna do iframe', () => {
  assert.equal(ctx.so(company), official);
  assert.equal(ctx.legacyMenuRoute(slug), origin + '/menu/' + slug);
  assert.equal(ctx.so({...company, publicMenuEnabled:false}), origin + '/menu/' + slug);
});
test('Mantém os atalhos tradicionais e permite desativar a divulgação personalizada', () => {
  for (const [slug, domain] of [['iconiko','iconiko'],['bravo-cafe','obravocafe'],['lena-casa-italiana','lenacasaitaliana']]) {
    assert.equal(ctx.legacyMenuRoute(slug), 'https://www.' + domain + '.com.br/menu-online');
    assert.equal(ctx.so({slug}), origin + '/menu/' + slug + '?direct=true');
  }
});
test('Recusa endereços internos, credenciais e protocolos inseguros', () => {
  for (const publicMenuUrl of ['', 'http://example.com', 'javascript:void(0)', 'https://user@example.com', origin + '/menu/' + slug, 'https://preview.vercel.app', 'https://localhost']) {
    assert.equal(ctx.so({...company, publicMenuUrl}), origin + '/menu/' + slug);
  }
});
