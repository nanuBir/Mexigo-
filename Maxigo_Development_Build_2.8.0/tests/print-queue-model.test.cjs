const assert=require('node:assert/strict')
const ts=require('/opt/nvm/versions/node/v22.16.0/lib/node_modules/typescript')
const fs=require('node:fs')
const src=fs.readFileSync('src/modules/printers/printQueueModel.ts','utf8')
const js=ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText
const mod={exports:{}}
new Function('exports','require','module','__filename','__dirname',js)(mod.exports,require,mod,__filename,__dirname)
const m=mod.exports
const base={labelName:'Gold tag',copies:2,profileId:'p1',profileName:'Main printer',protocol:'tspl',payload:'PRINT 1'}
assert.equal(m.validateQueueInput(base,0),null)
assert.equal(m.validateQueueInput({...base,labelName:' '},0),'Job name is required.')
assert.equal(m.validateQueueInput({...base,copies:0},0),'Copies must be between 1 and 999.')
assert.equal(m.validateQueueInput({...base,copies:1000},0),'Copies must be between 1 and 999.')
assert.equal(m.validateQueueInput(base,1000),'Queue limit is 1,000 jobs. Remove old jobs before adding more.')
assert.equal(m.validateQueueInput({...base,payload:'x'.repeat(65537)},0),'Payload is too large (maximum 64 KB). Use a separate file or smaller command.')
const j=m.createQueueJob(base,'2026-11-30T00:00:00.000Z','id1')
assert.equal(j.state,'queued');assert.equal(j.retries,0);assert.equal(j.completedAt,null);assert.equal(j.id,'id1')
const cancelled=m.cancelJob(j,'t2');assert.equal(cancelled.state,'cancelled');assert.equal(cancelled.id,j.id)
const requeued=m.requeueJob(cancelled,'t3');assert.equal(requeued.state,'queued');assert.equal(requeued.retries,1);assert.equal(requeued.completedAt,null)
const completed=m.confirmJobComplete(requeued,'t4');assert.equal(completed.state,'confirmed-complete');assert.equal(completed.completedAt,'t4')
const retried=m.requeueJob(completed,'t5');assert.equal(retried.state,'queued');assert.equal(retried.completedAt,null);assert.equal(retried.retries,2)
console.log('Print queue model tests: 12 assertions passed')
