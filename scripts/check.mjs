import {readFileSync,readdirSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
const slugs=new Set()
for(const game of JSON.parse(readFileSync('games.json'))){
  assert(/^[a-z0-9-]+$/.test(game.slug)&&!slugs.has(game.slug),'Invalid or duplicate slug')
  slugs.add(game.slug)
  assert(game.title&&game.description&&new URL(game.url).protocol==='https:')
  for(const path of [game.entry,game.cover]){
    assert(path.startsWith('games/'+game.slug+'/')&&!path.includes('..')&&existsSync(path),path)
  }
}
for(const file of execFileSync('git',['ls-files','-co','--exclude-standard','-z'],{encoding:'utf8'}).split('\0')){
  if(/\.m?js$/.test(file)&&existsSync(file))execFileSync(process.execPath,['--check',file],{stdio:'inherit'})
}
// Quiet when everything passes, the full report when something does not.
try{execFileSync(process.execPath,['--test',...readdirSync('tests/unit').map(f=>'tests/unit/'+f)],{encoding:'utf8',stdio:'pipe'})}
catch(e){console.error(e.stdout);process.exit(1)}
