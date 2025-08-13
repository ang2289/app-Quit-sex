#!/usr/bin/env node
// Usage: node scripts/bump-version.js [patch|minor|major]
import fs from 'fs'
import path from 'path'

const bumpType = process.argv[2] || 'patch'
const pkgPath = path.resolve('package.json')

const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'))
const oldVersion = pkg.version || '1.0.0'
const parts = oldVersion.split('.').map(n=>parseInt(n,10))
if(bumpType === 'patch') parts[2]++
if(bumpType === 'minor') { parts[1]++; parts[2]=0 }
if(bumpType === 'major') { parts[0]++; parts[1]=0; parts[2]=0 }
const newVersion = parts.join('.')
pkg.version = newVersion
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2))
console.log(`Bumped ${oldVersion} -> ${newVersion}`)

// Update capacitor.config.ts if exists
const capConfigPath = path.resolve('capacitor.config.ts')
if(fs.existsSync(capConfigPath)){
  let text = fs.readFileSync(capConfigPath,'utf-8')
  if(text.includes('version')){
    text = text.replace(/version:\s*['"]([^'"]+)['"]/, `version: '${newVersion}'`)
  } else {
    // Insert version
    text = text.replace(/(const config:\s*CapacitorConfig\s*=\s*{)/, `$1\n  version: '${newVersion}',`)
  }
  fs.writeFileSync(capConfigPath, text)
  console.log('Updated capacitor.config.ts version.')
}
