import { strToU8, zipSync, type Zippable } from 'fflate'

const skillFiles = import.meta.glob<string>(
  ['../../.agents/skills/good-review-bank-generator/**/*', '!../../.agents/skills/good-review-bank-generator/**/.DS_Store'],
  { query: '?raw', import: 'default', eager: true }
)

export function createSkillArchive(skillFolder: string): Uint8Array {
  const marker = '/' + skillFolder + '/'
  const files: Zippable = {}
  const paths = Object.keys(skillFiles).sort((a, b) => {
    const aMain = a.endsWith(marker + 'SKILL.md')
    const bMain = b.endsWith(marker + 'SKILL.md')
    if (aMain !== bMain) return aMain ? -1 : 1
    return a.localeCompare(b)
  })
  for (const path of paths) {
    const relativePath = path.slice(path.indexOf(marker) + marker.length)
    files[skillFolder + '/' + relativePath] = strToU8(skillFiles[path])
  }
  return zipSync(files, {
    level: 6,
    mtime: new Date(),
    os: 3,
    attrs: 0o100644 << 16
  })
}
