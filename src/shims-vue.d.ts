/* eslint-disable */
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

declare module 'vue-router' {
  export function createRouter(options: any): any
  export function createWebHistory(base?: string): any
  export interface RouteRecordRaw {
    path: string
    name?: string
    component?: any
    children?: RouteRecordRaw[]
  }
}
