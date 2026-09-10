import assert from 'node:assert/strict';
import {test} from 'node:test';
import {parseFootLength,recommend} from './sizing.mjs';
test('strict parsing accepts comma but rejects suffixes, exponents and partial decimals',()=>{
  assert.equal(parseFootLength(' 24,5 '),24.5);
  for(const raw of ['24abc','24.5.3','2e1','24.','NaN',''])assert.equal(parseFootLength(raw),null);
});
test('manufacturer examples and inclusive boundaries',()=>{
  assert.equal(recommend(24.5).eu,'39');assert.equal(recommend(24.5).br,'37');
  assert.equal(recommend(22).eu,'35–36');assert.equal(recommend(29).eu,'45–46');
});
test('do not extrapolate or choose a single size between rows',()=>{
  for(const n of [21.9,29.1,245,NaN,Infinity])assert.equal(recommend(n),null);
  assert.equal(recommend(25).between,true);assert.equal(recommend(25).eu,'39 / 40');
});
