import type { ComponentType } from 'react'
import { AtlasApp } from './atlas/AtlasApp'
import { FieldApp } from './field/FieldApp'
import { StudioApp } from './studio/StudioApp'

export type SubApp = {
  id: string
  path: string
  title: string
  blurb: string
  accent: string
  Component: ComponentType
}

/** Register new subapps here — route + hub card follow automatically. */
export const subApps: SubApp[] = [
  {
    id: 'atlas',
    path: '/atlas',
    title: 'Atlas',
    blurb: 'Mapa y rutas de exploración.',
    accent: '#e8a54b',
    Component: AtlasApp,
  },
  {
    id: 'studio',
    path: '/studio',
    title: 'Studio',
    blurb: 'Espacio de composición y ensayo.',
    accent: '#7ec8c3',
    Component: StudioApp,
  },
  {
    id: 'field',
    path: '/field',
    title: 'Field',
    blurb: 'Notas y capturas en terreno.',
    accent: '#d96b5f',
    Component: FieldApp,
  },
]
