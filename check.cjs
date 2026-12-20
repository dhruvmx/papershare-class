const fs=require('fs'),assert=require('assert/strict')
const plan=eval('('+fs.readFileSync('index.html','utf8').match(/function plan.*}/)[0]+')')
let cases=0
for(let a=0;a<=30;a++)for(let h=0;h<=30;h++)for(let k=1;k<=24;k++)for(let s=1;s<=12;s++){
const r=plan(a,h,k,s)
assert.equal(r.n*s+2*r.left+r.loose,2*a+h)
assert.ok(r.left>=0&&r.loose>=0&&r.n<=k)
assert.ok(r.n===k||2*r.left+r.loose<s)
assert.ok(!r.cut||r.loose<2)
assert.equal(r.equal>=s,r.n===k)
cases++
}
console.log(cases)
