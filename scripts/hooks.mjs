import {execFileSync} from 'node:child_process'
import {chmodSync} from 'node:fs'
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim()
const current=git('config','--get-regexp','^(core\\.hookspath|core\\.repositoryformatversion)$')
if (current.split('\n').some(s=>s.startsWith('core.hookspath ')&&s!=='core.hookspath .githooks'))throw Error('An existing hooks path is configured. Merge the checks manually.')
for(const hook of ['pre-commit','pre-push'])chmodSync('.githooks/'+hook,0o755)
git('config','--local','core.hooksPath','.githooks')
