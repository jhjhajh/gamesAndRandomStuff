// Puts the checks from .githooks into this clone. They are copies, so that a branch somebody only wants to look at cannot swap them.
import {execFileSync} from 'node:child_process'
import {chmodSync,existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim(),mark='# From .githooks, put here by npm run hooks.'
const path=execFileSync('git',['config','--default','','--get','core.hooksPath'],{encoding:'utf8'}).trim()
if(path&&path!=='.githooks')throw Error('An existing hooks path is configured. Merge the checks manually.')
// This script used to point git at the folder itself.
if(path)git('config','--local','--unset','core.hooksPath')
const dir=git('rev-parse','--git-path','hooks');mkdirSync(dir,{recursive:true})
const hooks=['pre-commit','pre-push'].map(name=>[join(dir,name),readFileSync('.githooks/'+name,'utf8').replace('\n','\n'+mark+'\n')])
for(const [file] of hooks)if(existsSync(file)&&!readFileSync(file,'utf8').includes(mark))throw Error(file+' is there already. Merge the checks manually.')
for(const [file,text] of hooks){writeFileSync(file,text);chmodSync(file,0o755)}
