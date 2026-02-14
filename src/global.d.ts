// Temporary global declarations to satisfy the editor when @types/react is not installed.
// These allow JSX intrinsic elements and the new JSX runtime to be used without
// TypeScript complaining about missing declarations. For a proper fix, install
// `@types/react` and `@types/react-dom` and remove or narrow these declarations.

declare namespace JSX {
  // Allow any intrinsic element (div, span, etc.) to be used in TSX files.
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}

// Provide a minimal stub for the automatic JSX runtime module used by React 17+.
declare module 'react/jsx-runtime' {
  export function jsx(type: any, props?: any, key?: any): any;
  export function jsxs(type: any, props?: any, key?: any): any;
  export function jsxDEV(type: any, props?: any, key?: any): any;
}

// If the project doesn't have @types/react, this stub prevents "Could not find a
// declaration file for module 'react'" diagnostics. Installing the proper types
// is still recommended.
declare module 'react' {
  // Minimal type stubs for common React types used in the project.
  export type ChangeEvent<T = any> = any;
  export type FormEvent<T = any> = any;

  // Minimal useState signature to keep editor happy. You can expand these
  // stubs if you rely on more specific behavior.
  export function useState<S = any>(initialState?: S | (() => S)):
    [S, (value: S | ((prev: S) => S)) => void];

  // Allow default import (e.g. `import React from 'react'`) and named imports.
  const React: any;
  export default React;
}
