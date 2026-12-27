import assert from 'node:assert/strict';
import test from 'node:test';

// The app reads the saved language when it builds the index at startup.
let language = 'pl';
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: { getItem: key => key === 'dprn-language' ? language : null }
});
const { fresh, visible } = await import('../model.js');
const { entryText } = await import('../i18n.js');

function search(q, view = 'language', filters = {}) {
  return visible({ ...fresh(view), q, ...filters });
}

test('both definitions find accva before and after a language switch', () => {
  for (const [lang, definition] of [['pl', 'woda'], ['en', 'water'], ['pl', 'woda']]) {
    language = lang;
    for (const view of ['language', 'all']) {
      for (const query of ['accva', 'woda', ' WATER! ']) {
        const [first] = search(query, view);
        assert.equal(first?.id, 'word-accva', `${lang} / ${view} / ${query}`);
        assert.equal(entryText(first).summary, definition);
      }
    }
  }
});

test('multi-word definitions and individual English senses are searchable', () => {
  assert.equal(search('biological cell')[0]?.id, 'word-celo');
  assert.equal(search('I; me')[0]?.id, 'word-mi');
  assert.equal(search('home')[0]?.id, 'word-domo');
  assert.equal(search('house')[0]?.id, 'word-domo');
  assert.ok(search('before yesterday').some(r => r.id === 'word-anteheri'));
});

test('search preserves Polish text, aliases and dictionary filters', () => {
  assert.ok(search('wezszym znaczeniu').some(r => r.id === 'word-hiponimo'));
  assert.ok(!search('Polish').some(r => r.id === 'word-hiponimo'));
  assert.equal(search('acctes')[0]?.id, 'word-accto');
  assert.equal(search('water', 'language', {status: 'DRAFT'})[0]?.id, 'word-accva');
  assert.ok(!search('water', 'language', {letter: 'b'}).some(r => r.id === 'word-accva'));
});
