import fs from 'node:fs'
import path from 'node:path'

const DOCS_DIR = path.resolve(process.cwd(), 'docs')
const TODO_FILE = path.resolve(process.cwd(), 'i18n-todo.md')
const LOCALES = ['ja', 'ko', 'en']
const IGNORED_DIRS = new Set(['.vitepress', 'ko', 'en'])

const args = new Set(process.argv.slice(2))
const shouldStub = args.has('--stub')
const isStrict = args.has('--strict')

function walkMarkdown(dir, baseDir, { ignoreLocaleDirs = false } = {}) {
  const results = []
  if (!fs.existsSync(dir)) return results

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (ignoreLocaleDirs && IGNORED_DIRS.has(entry.name)) continue
      results.push(...walkMarkdown(path.join(dir, entry.name), baseDir))
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push(path.relative(baseDir, path.join(dir, entry.name)).replaceAll(path.sep, '/'))
    }
  }
  return results.sort()
}

function getFilePath(locale, relPath) {
  return locale === 'ja'
    ? path.join(DOCS_DIR, relPath)
    : path.join(DOCS_DIR, locale, relPath)
}

function getDisplayPath(locale, relPath) {
  return locale === 'ja' ? `docs/${relPath}` : `docs/${locale}/${relPath}`
}

function hasNeedsTranslationFlag(filePath) {
  const content = fs.readFileSync(filePath, 'utf8')
  return /^---[\s\S]*?needs_translation:\s*true[\s\S]*?---/m.test(content)
}

function extractTitle(filePath) {
  const content = fs.readFileSync(filePath, 'utf8')
  const headingMatch = content.match(/^#\s+(.+)$/m)
  return headingMatch ? headingMatch[1].trim() : path.basename(filePath, '.md')
}

function createStubContent(targetLocale, sourceLocale, sourceRelPath, sourceTitle) {
  const sourceUrl = sourceLocale === 'ja' ? `/${sourceRelPath.replace(/\.md$/, '')}` : `/${sourceLocale}/${sourceRelPath.replace(/\.md$/, '')}`
  const notices = {
    ja: `この記事は現在未翻訳です。AI または手動で翻訳してください。\n\n- 原文 (${sourceLocale}): [${sourceTitle}](${sourceUrl})`,
    ko: `이 문서는 아직 번역되지 않았습니다. AI 또는 수동으로 번역을 채워 주세요.\n\n- 원문 (${sourceLocale}): [${sourceTitle}](${sourceUrl})`,
    en: `This page has not been translated yet. Please translate it manually or with AI.\n\n- Source (${sourceLocale}): [${sourceTitle}](${sourceUrl})`
  }

  return `---
needs_translation: true
source_locale: ${sourceLocale}
source_file: ${getDisplayPath(sourceLocale, sourceRelPath)}
---

# ${sourceTitle}

::: warning Translation Pending
${notices[targetLocale]}
:::
`
}

const filesByLocale = {
  ja: new Set(walkMarkdown(DOCS_DIR, DOCS_DIR, { ignoreLocaleDirs: true })),
  ko: new Set(walkMarkdown(path.join(DOCS_DIR, 'ko'), path.join(DOCS_DIR, 'ko'))),
  en: new Set(walkMarkdown(path.join(DOCS_DIR, 'en'), path.join(DOCS_DIR, 'en')))
}

const allRelPaths = Array.from(
  new Set([...filesByLocale.ja, ...filesByLocale.ko, ...filesByLocale.en])
).sort()

const missingItems = []
const stubbedItems = []

for (const relPath of allRelPaths) {
  // Pick primary source locale (prefer ja -> ko -> en)
  const sourceLocale = LOCALES.find((loc) => {
    if (!filesByLocale[loc].has(relPath)) return false
    return !hasNeedsTranslationFlag(getFilePath(loc, relPath))
  })

  if (!sourceLocale) continue

  const sourcePath = getFilePath(sourceLocale, relPath)
  const sourceTitle = extractTitle(sourcePath)

  for (const targetLocale of LOCALES) {
    if (targetLocale === sourceLocale) continue
    const targetPath = getFilePath(targetLocale, relPath)

    if (!filesByLocale[targetLocale].has(relPath)) {
      if (shouldStub) {
        fs.mkdirSync(path.dirname(targetPath), { recursive: true })
        fs.writeFileSync(
          targetPath,
          createStubContent(targetLocale, sourceLocale, relPath, sourceTitle),
          'utf8'
        )
        stubbedItems.push({
          targetLocale,
          targetFile: getDisplayPath(targetLocale, relPath),
          sourceLocale,
          sourceFile: getDisplayPath(sourceLocale, relPath),
          status: 'stubbed'
        })
      } else {
        missingItems.push({
          targetLocale,
          targetFile: getDisplayPath(targetLocale, relPath),
          sourceLocale,
          sourceFile: getDisplayPath(sourceLocale, relPath),
          status: 'missing'
        })
      }
    } else if (hasNeedsTranslationFlag(targetPath)) {
      stubbedItems.push({
        targetLocale,
        targetFile: getDisplayPath(targetLocale, relPath),
        sourceLocale,
        sourceFile: getDisplayPath(sourceLocale, relPath),
        status: 'needs_translation'
      })
    }
  }
}

const pending = [...missingItems, ...stubbedItems]

if (pending.length === 0) {
  console.log('[i18n] All documents are translated across ja, ko, and en.')
  if (fs.existsSync(TODO_FILE)) fs.unlinkSync(TODO_FILE)
  process.exit(0)
}

const lines = [
  '# i18n Translation TODO',
  '',
  'The following documents are missing or marked `needs_translation: true`.',
  'Ask your AI assistant: `"i18n-todo.md를 보고 누락된 언어 문서를 번역해서 채워줘"`',
  '',
  '| Target Locale | Target File | Source Locale | Source File | Status |',
  '| :--- | :--- | :--- | :--- | :--- |',
  ...pending.map(
    (item) =>
      `| \`${item.targetLocale}\` | \`${item.targetFile}\` | \`${item.sourceLocale}\` | \`${item.sourceFile}\` | \`${item.status}\` |`
  ),
  ''
]

fs.writeFileSync(TODO_FILE, lines.join('\n'), 'utf8')

console.warn(`\n[i18n] Found ${pending.length} untranslated document(s).`)
console.warn('[i18n] Report written to i18n-todo.md:')
for (const item of pending) {
  console.warn(`  - [${item.status}] ${item.targetFile} <- ${item.sourceFile}`)
}
console.warn('')

if (isStrict) {
  process.exit(1)
}
