import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { JSDOM } from 'jsdom';
import { ChatBot } from '../components/ChatBot';

const NOTICE =
  'Ju po flisni me Norën, një asistente të inteligjencës artificiale të NOVARIC®. Ajo është një mjet softuerik dhe nuk mund të marrë vendime për ju. Mund të kërkoni një person në çdo kohë duke dërguar email në contact@media.novaric.al.';

describe('Nora Assistant AI-interaction disclosure (NDQA-EU-02)', () => {
  it('renders the Art. 50 notice above the messages area, including the empty greeting', () => {
    const html = renderToStaticMarkup(React.createElement(ChatBot));
    const { document, Node } = new JSDOM(html).window;
    const note = document.querySelector('[role="note"]');
    assert.ok(note, 'disclosure notice missing');
    assert.equal(note.textContent?.replace(/\s+/g, ' ').trim(), NOTICE);
    assert.equal(note.querySelector('sup')?.textContent, '®');

    const link = note.querySelector('a');
    assert.equal(link?.getAttribute('href'), 'mailto:contact@media.novaric.al');
    assert.equal(link?.textContent, 'contact@media.novaric.al');

    const greeting = [...document.querySelectorAll('p')].find((el) =>
      el.textContent?.includes("Si mund t'ju ndihmoj sot?"),
    );
    const greetingWrap = greeting?.closest('div');
    assert.ok(greetingWrap, 'empty-state greeting missing');
    assert.equal(greetingWrap.contains(note), false);
    assert.equal(note.contains(greetingWrap), false);
    const messages = greetingWrap.parentElement;
    assert.equal(messages?.contains(note), false);
    assert.match(messages?.className || '', /overflow-y-auto/);
    assert.ok(
      note.compareDocumentPosition(messages!) & Node.DOCUMENT_POSITION_FOLLOWING,
      'notice must sit above the messages area',
    );
    assert.equal(note.parentElement, messages?.parentElement);
  });

  it('keeps the notice outside the temporary empty-state branch in the widget source', () => {
    const source = fs.readFileSync(path.resolve(process.cwd(), 'components/ChatBot.tsx'), 'utf8');
    const noteAt = source.indexOf('role="note"');
    const emptyAt = source.indexOf('messages.length === 0');
    assert.ok(noteAt > 0 && emptyAt > noteAt, 'notice must be declared before the empty-state greeting');
    const emptyBlock = source.slice(emptyAt, source.indexOf('messages.map'));
    assert.equal(emptyBlock.includes('role="note"'), false);
    assert.equal(emptyBlock.includes('contact@media.novaric.al'), false);
  });
});
