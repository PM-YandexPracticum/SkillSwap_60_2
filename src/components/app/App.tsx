import { StoreProvider } from './providers/StoreProvider'
import { AppInitializer } from './providers/AppInitializer'
import { AppRouter } from './providers/RouterProvider'
import '@fontsource/jost/500.css'
import '@fontsource/roboto/400.css'

import './styles/global.css'

export function App() {
  return (
    <StoreProvider>
      <AppInitializer>
        <AppRouter />
      </AppInitializer>
    </StoreProvider>
  )
}
