declare module 'virtual:slide-folders' {
  export interface SlideFolderFile {
    name: string
    /** Path relative to the public dir, e.g. "engcom-slides/1.0 Intro.pdf". */
    path: string
    ext: string
    size: number
  }

  export interface SlideFolder {
    /** Subject id: folder name without the "-slides" suffix. */
    id: string
    folder: string
    files: SlideFolderFile[]
  }

  const folders: SlideFolder[]
  export default folders
}
