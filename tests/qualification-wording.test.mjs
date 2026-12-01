import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const sourceFiles = [
  'src/components/Features.astro',
  'src/components/FAQ.astro',
  'src/components/HowToBecome.astro',
  'src/components/KokushiReport.astro',
  'src/components/Qualifications.astro',
  'src/components/StatsBar.astro',
  'src/data/pageMeta.js',
  'src/lib/seo.js',
]

const source = sourceFiles
  .map((file) => readFileSync(resolve(file), 'utf8'))
  .join('\n')

test('public qualification copy does not overstate first-class health supervisor claims', () => {
  assert.doesNotMatch(source, /全国の大学で本学のみ|全国唯一のダブルライセンス|全国唯一の組み合わせ|全国でも希少/)

  const lines = source.split('\n')
  assert.ok(
    lines.every(
      (line) =>
        !(line.includes('第一種衛生管理者') && line.includes('卒業と同時に取得')),
    ),
  )
})

test('public qualification copy states the supported course requirement', () => {
  assert.match(source, /第一種衛生管理者免許の試験免除に必要な科目/)
  assert.match(source, /必要な単位を修得/)
})
