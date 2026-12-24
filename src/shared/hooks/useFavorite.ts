import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectIsAuthenticated } from '@/store/slices/authSlice/authSlice'
import { toggleFavorite } from '@/store/slices/favoritesSlice/favoritesSlice'
import { selectIsFavorite, selectLikesCount } from '@/store/slices/favoritesSlice/selectors'

export interface UseFavoriteResult {
  isLiked: boolean
  likeCount: number
  handleToggle: () => void
}

export function useFavorite(targetUserId: string): UseFavoriteResult {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const currentUserId = useAppSelector((state) => state.auth.session?.id)
  const isLiked = useAppSelector((state) =>
    currentUserId ? selectIsFavorite(state, currentUserId, targetUserId) : false,
  )
  const likeCount = useAppSelector((state) => selectLikesCount(state, targetUserId))

  const handleToggle = useCallback(() => {
    if (!isAuthenticated || !currentUserId) {
      navigate('/register', { state: { from: location } })
      return
    }

    dispatch(toggleFavorite({ userId: currentUserId, targetUserId }))
  }, [currentUserId, dispatch, isAuthenticated, location, navigate, targetUserId])

  return { isLiked, likeCount, handleToggle }
}
