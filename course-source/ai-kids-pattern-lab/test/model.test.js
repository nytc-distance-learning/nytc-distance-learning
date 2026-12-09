import {test} from 'node:test';import assert from 'node:assert/strict';import {starter,additions,testSet,train,evaluate,predict} from '../src/model.js';
test('limited examples lead to mistakes on held-out shapes',()=>{const r=evaluate(train(starter));assert.equal(r.correct,2);assert.equal(r.total,4);});
test('varied training examples improve the same held-out test',()=>{const r=evaluate(train([...starter,...additions]));assert.equal(r.correct,4);assert.deepEqual(r.predictions,[0,0,1,1]);});
test('adding more of the same does not solve missing variety',()=>{assert.equal(evaluate(train([...starter,...starter])).correct,2);});
test('labels are learned, not hardcoded to shape names',()=>{const reversed=[...starter,...additions].map(x=>({...x,label:1-x.label}));assert.deepEqual(predict(train(reversed),testSet),[1,1,0,0]);});
test('training requires both classes',()=>assert.throws(()=>train(starter.slice(0,2))));
