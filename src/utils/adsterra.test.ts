import test from 'node:test';
import assert from 'node:assert/strict';
import { buildAdsterraSrcDoc, hasAdCode } from './adsterra';

test('hasAdCode detects empty vs populated ad snippets', () => {
  assert.equal(hasAdCode(''), false);
  assert.equal(hasAdCode('   \n  '), false);
  assert.equal(hasAdCode(null), false);
  assert.equal(hasAdCode('<script src="https://ads.example.com/invoke.js"></script>'), true);
});

test('buildAdsterraSrcDoc wraps script cleanly inside isolated HTML document', () => {
  const snippet = '<script>console.log("ad")</script>';
  const doc = buildAdsterraSrcDoc(snippet);
  assert.ok(doc.includes('<!doctype html>'));
  assert.ok(doc.includes(snippet));
  assert.ok(doc.includes('display: flex'));
});
