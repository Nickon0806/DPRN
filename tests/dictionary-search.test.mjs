import assert from 'node:assert/strict';
import test from 'node:test';

// The app reads the saved language when it builds the index at startup.
let language = 'pl';
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: { getItem: key => key === 'dprn-language' ? language : null }
});
const { filterOptions, fresh, visible } = await import('../model.js');
const { entryText, sourceSection, statusLabel } = await import('../i18n.js');
const { wordGlosses } = await import('../lexicon-en.js');

test.afterEach(() => { language = 'pl'; });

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

test('every Nickonian headword has a displayable English definition', () => {
  const words = search('');
  const keys = words.map(r => r.title.toLowerCase());
  assert.deepEqual(Object.keys(wordGlosses).sort(), keys.sort());
  language = 'en';
  for (const word of words) {
    const translated = entryText(word);
    const gloss = wordGlosses[word.title.toLowerCase()];
    assert.ok(gloss.trim(), word.title);
    assert.doesNotMatch(gloss, /Polish:|translation unavailable/i);
    assert.equal(translated.title, word.title);
    assert.equal(translated.summary, gloss);
    if (word.open) {
      assert.ok(translated.open, word.title);
      assert.notEqual(translated.open, word.open);
    }
    for (const variant of word.aliases) {
      assert.ok(translated.facts.some(note => note.includes(variant)), variant);
    }
    for (const [sentence, meaning] of translated.samples) {
      assert.ok(meaning?.trim(), sentence);
    }
  }
});

test('later dictionary rounds show and find English meanings while preserving Polish', () => {
  for (const [query, title, english, polish] of [
    ['document', 'dokumento', 'document', 'dokument'],
    ['archipelago', 'arkipelago', 'archipelago', 'archipelag'],
    ['washing machine', 'lavmashino', 'washing machine', 'pralka'],
    ['hyponym', 'hiponimo', 'hyponym; a more specific term within a category', 'hiponim']
  ]) {
    language = 'en';
    const [word] = search(query);
    assert.equal(word.title, title);
    assert.equal(entryText(word).summary, english);
    assert.equal(search(query, 'all')[0].id, word.id);
    language = 'pl';
    assert.ok(entryText(word).summary.startsWith(polish));
    assert.ok(search(polish).includes(word));
  }
});

test('English source labels and corpus filters keep the original identifiers', () => {
  const filter = { status: 'KORPUS' };
  const original = search('', 'language', filter);
  assert.ok(original.length);
  assert.equal(statusLabel(filter.status), 'KORPUS');
  assert.equal(sourceSection('Przykłady użycia'), 'Przykłady użycia');
  language = 'en';
  assert.equal(statusLabel(filter.status), 'CORPUS');
  assert.equal(filterOptions(fresh('all')).status.KORPUS, 'CORPUS');
  assert.deepEqual(search('', 'language', filter), original);
  assert.equal(sourceSection('Przykłady użycia'), 'Usage examples');
  assert.equal(sourceSection('Projekt na koniec 2040 r.'), 'Proposal as of late 2040');
  assert.equal(sourceSection('VI §5 i §14'), 'VI §5 and §14');
  assert.equal(sourceSection('R230'), 'R230');
});

test('the index finds translated titles after switching languages', () => {
  language = 'en';
  for (const [id, title] of Object.entries({
    cemetery: 'K5 Cemetery', 'thanatos-protocol': 'Thanatos Protocol', masks: 'Masks',
    'vctl-draft': 'νCTL Sessions', education: 'Education', alarms: 'Alarm Complexes'
  })) {
    const match = search(title, 'all').find(r => r.id === id);
    assert.ok(match, title);
    assert.equal(entryText(match).title, title);
  }
});
