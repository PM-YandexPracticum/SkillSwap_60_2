import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './components/app/App'
import { store } from '@/store'
import { restoreSession } from '@/store/slices/authSlice/authSlice'
import { setRequests } from '@/store/slices/requestsSlice'
import { setNotifications } from '@/store/slices/notificationsSlice'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found. Make sure <div id="root"> exists in index.html')
}
// Восстанавливаем сессию
store.dispatch(restoreSession())
// После восстановления сессии — подтягиваем заявки и уведомления из localStorage
const userId = store.getState().auth.session?.id
if (userId) {
  const savedRequests = localStorage.getItem(`${LOCAL_STORAGE_KEYS.REQUESTS}_${userId}`)
  if (savedRequests) {
    store.dispatch(setRequests(JSON.parse(savedRequests)))
  }

  const savedNotifications = localStorage.getItem(
    `${LOCAL_STORAGE_KEYS.NOTIFICATIONS}_${userId}`
  )
  if (savedNotifications) {
    store.dispatch(setNotifications(JSON.parse(savedNotifications)))
  }
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
