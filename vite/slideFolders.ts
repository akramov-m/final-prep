import fs from 'node:fs'
import path from 'node:path'
import type { Plugin, ViteDevServer } from 'vite'

/**
 * Scans `public/` for folders named `<subject>-slides` and exposes them as the
 * virtual module `virtual:slide-folders`. Drop a new folder into `public/`
 * and the subject appears in the app — no code changes needed.
 */

const VIRTUAL_ID = 'virtual:slide-folders'
const RESOLVED_ID = '\0' + VIRTUAL_ID
const FOLDER_SUFFIX = '-slides'
const ALLOWED_EXT = new Set(['.pdf', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.pptx', '.ppt', '.docx', '.doc'])

export interface SlideFolderFile {
  name: string
  path: string
  ext: string
  size: number
}

export interface SlideFolder {
  id: string
  folder: string
  files: SlideFolderFile[]
}

function leadingNumber(name: string): number {
  const match = /^\s*(\d+(?:\.\d+)?)/.exec(name)
  return match ? Number(match[1]) : Number.POSITIVE_INFINITY
}

function compareNames(a: string, b: string): number {
  const diff = leadingNumber(a) - leadingNumber(b)
  if (diff !== 0 && Number.isFinite(diff)) return diff
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
}

function scan(publicDir: string): SlideFolder[] {
  if (!fs.existsSync(publicDir)) return []

  return fs
    .readdirSync(publicDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name.endsWith(FOLDER_SUFFIX))
    .map((entry) => {
      const dir = path.join(publicDir, entry.name)
      const files = fs
        .readdirSync(dir, { withFileTypes: true })
        .filter((f) => f.isFile() && ALLOWED_EXT.has(path.extname(f.name).toLowerCase()))
        .map((f) => ({
          name: f.name,
          path: `${entry.name}/${f.name}`,
          ext: path.extname(f.name).slice(1).toLowerCase(),
          size: fs.statSync(path.join(dir, f.name)).size,
        }))
        .sort((a, b) => compareNames(a.name, b.name))

      return { id: entry.name.slice(0, -FOLDER_SUFFIX.length), folder: entry.name, files }
    })
    .sort((a, b) => a.id.localeCompare(b.id))
}

export function slideFolders(): Plugin {
  let publicDir = ''

  return {
    name: 'slide-folders',
    configResolved(config) {
      publicDir = config.publicDir
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : undefined
    },
    load(id) {
      if (id !== RESOLVED_ID) return undefined
      return `export default ${JSON.stringify(scan(publicDir))}`
    },
    configureServer(server: ViteDevServer) {
      server.watcher.add(publicDir)

      const onChange = (file: string) => {
        const rel = path.relative(publicDir, file)
        if (rel.startsWith('..') || !rel.split(path.sep)[0]?.endsWith(FOLDER_SUFFIX)) return

        const mod = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }

      for (const event of ['add', 'unlink', 'addDir', 'unlinkDir'] as const) {
        server.watcher.on(event, onChange)
      }
    },
  }
}
