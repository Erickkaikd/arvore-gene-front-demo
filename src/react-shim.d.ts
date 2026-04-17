declare namespace JSX {
  interface IntrinsicElements {
    [elementName: string]: any
  }
}

declare module 'react' {
  export const Fragment: any
  export const StrictMode: any
  export function useEffect(effect: (...args: any[]) => any, deps?: any[]): void
  export function useMemo<T>(factory: () => T, deps?: any[]): T
  export function useState<T>(initial: T): [T, (value: T) => void]
  export function useState<T>(initial: () => T): [T, (value: T) => void]
  const React: any
  export default React
}

declare module 'react-dom/client' {
  export function createRoot(container: Element | DocumentFragment): {
    render(node: any): void
    unmount(): void
  }
}

declare module 'react/jsx-runtime' {
  export const Fragment: any
  export function jsx(type: any, props: any, key?: any): any
  export function jsxs(type: any, props: any, key?: any): any
}
