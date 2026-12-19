import {DecisionTreeClassifier} from 'ml-cart';
export const starter=[{id:'b1',color:0,corners:0,label:0},{id:'b2',color:0,corners:0,label:0},{id:'o1',color:1,corners:3,label:1},{id:'o2',color:1,corners:3,label:1}];
export const additions=[{id:'o3',color:1,corners:0,label:0},{id:'b3',color:0,corners:3,label:1},{id:'o4',color:1,corners:0,label:0},{id:'b4',color:0,corners:3,label:1}];
export const testSet=[{id:'t1',color:0,corners:0,label:0},{id:'t2',color:1,corners:0,label:0},{id:'t3',color:0,corners:3,label:1},{id:'t4',color:1,corners:3,label:1}];
export function train(examples){if(examples.length<4||new Set(examples.map(x=>x.label)).size<2)throw new Error('Add examples from both shape groups first.');const model=new DecisionTreeClassifier({gainFunction:'gini',maxDepth:1,minNumSamples:1,gainThreshold:0.001});model.train(examples.map(x=>[x.color,x.corners]),examples.map(x=>x.label));return model;}
export function predict(model,examples=testSet){return model.predict(examples.map(x=>[x.color,x.corners]));}
export function evaluate(model){const predictions=predict(model);return {predictions,correct:predictions.filter((p,i)=>p===testSet[i].label).length,total:testSet.length};}
export function feature(model){return model.toJSON().root.splitColumn===0?'color':'corners';}
