/// <reference types="vite/client" />

declare module 'monaco-editor/esm/*' {
  const value: any
  export default value
  export * from 'monaco-editor'
}
