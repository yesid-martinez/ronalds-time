declare module 'virtual:catalog' {
  export const catalog: {
    updatedAt: string
    watches: readonly import('../types/watch').Watch[]
  }
}
