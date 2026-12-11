const {test}=require('node:test');const assert=require('node:assert/strict');const {parse,url}=require('./horizons');
test('vector distance',()=>{const d=parse('$$SOE\n2460000.5, A.D. date, 3, 4, 12,\n$$EOE');assert.equal(d.km,13);});
test('missing and invalid vectors',()=>{assert.throws(()=>parse('error'));assert.throws(()=>parse('$$SOE\n1,date,,4,12\n$$EOE'));});
test('Earth centred request',()=>{const p=new URL(url('-31',new Date('2026-12-11'))).searchParams;assert.equal(p.get('CENTER'),"'500@399'");assert.equal(p.get('COMMAND'),"'-31'");});

const {select}=require('./selection');
test('automatic selection',()=>{const s=select({});assert.equal(s.limit,10);assert.equal(s.keys.length,16);});
test('manual selection and unlimited',()=>{const s=select({missions:['voyager1','bad','voyager1','jwst'],maxMissions:0});assert.deepEqual(s.keys,['voyager1','jwst']);assert.equal(s.limit,2);});
test('random selection preserves catalogue',()=>{assert.deepEqual(select({randomiseMissions:true},()=>0).keys.sort(),select({}).keys.sort());});
