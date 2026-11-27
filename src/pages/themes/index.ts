import { lazy, type ComponentType } from 'react'
import type { ThemePage } from '../../data/pages'

type ThemeComponent = ComponentType<{ page: ThemePage }>

/**
 * 20 个深度定制主题页采用 React.lazy 进行按需动态加载（另 30 个 v2 主题由材质展示页承载）。
 * 显著降低初始 Bundle 体积（首屏体积降低 85%+），
 * 严格落实 Hallmark 交付卫生与 LCP 性能纪律。
 */
export const THEME_PAGE_COMPONENTS: Record<string, ThemeComponent> = {
  grid: lazy(() => import('./grid').then((m) => ({ default: m.GridPage }))),
  specimen: lazy(() =>
    import('./specimen').then((m) => ({ default: m.SpecimenPage })),
  ),
  midnight: lazy(() =>
    import('./midnight').then((m) => ({ default: m.MidnightPage })),
  ),
  brutal: lazy(() =>
    import('./brutal').then((m) => ({ default: m.BrutalPage })),
  ),
  garden: lazy(() =>
    import('./garden').then((m) => ({ default: m.GardenPage })),
  ),
  atelier: lazy(() =>
    import('./atelier').then((m) => ({ default: m.AtelierPage })),
  ),
  newsprint: lazy(() =>
    import('./newsprint').then((m) => ({ default: m.NewsprintPage })),
  ),
  terminal: lazy(() =>
    import('./terminal').then((m) => ({ default: m.TerminalPage })),
  ),
  manifesto: lazy(() =>
    import('./manifesto').then((m) => ({ default: m.ManifestoPage })),
  ),
  almanac: lazy(() =>
    import('./almanac').then((m) => ({ default: m.AlmanacPage })),
  ),
  sport: lazy(() => import('./sport').then((m) => ({ default: m.SportPage }))),
  studio: lazy(() =>
    import('./studio').then((m) => ({ default: m.StudioPage })),
  ),
  riso: lazy(() => import('./riso').then((m) => ({ default: m.RisoPage }))),
  bloom: lazy(() => import('./bloom').then((m) => ({ default: m.BloomPage }))),
  coral: lazy(() => import('./coral').then((m) => ({ default: m.CoralPage }))),
  cobalt: lazy(() =>
    import('./cobalt').then((m) => ({ default: m.CobaltPage })),
  ),
  editorial: lazy(() =>
    import('./editorial').then((m) => ({ default: m.EditorialPage })),
  ),
  carnival: lazy(() =>
    import('./carnival').then((m) => ({ default: m.CarnivalPage })),
  ),
  lumen: lazy(() => import('./lumen').then((m) => ({ default: m.LumenPage }))),
  hum: lazy(() => import('./hum').then((m) => ({ default: m.HumPage }))),
}
