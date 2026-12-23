import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectCurrentUser } from '@/store/slices/authSlice/authSlice'
import { toggleFavorite } from '@/store/slices/favoritesSlice/favoritesSlice'
import {
  selectIsFavorite,
  selectLikesCount,
} from '@/store/slices/favoritesSlice/selectors'

export interface UseFavoriteResult {
  /** Сколько пользователей лайкнули карточку */
  likeCount: number
  /** Лайкнул ли карточку текущий пользователь */
  isLiked: boolean
  /** Можно ли менять лайк (для гостя — нельзя) */
  canToggle: boolean
  /** Переключить лайк текущего пользователя */
  toggle: () => void
  /** Установить конкретное значение лайка (из onLikeChange карточки) */
  setLiked: (nextIsLiked: boolean) => void
}

/**
 * TODO(#135): временная заготовка под хук useFavorite.
 * Когда появится полноценный хук (по ТЗ — src/shared/hooks/), заменить этот файл
 * или переключить импорт в CatalogPage. API совместим с текущей страницей:
 * CatalogCard использует likeCount / isLiked / canToggle / setLiked,
 * а редирект гостя на /login делает сам через canToggle.
 */
export function useFavorite(targetUserId: string): UseFavoriteResult {
  const dispatch = useAppDispatch()

  const currentUserId = useAppSelector(
    (state) => selectCurrentUser(state)?.id ?? null,
  )
  const likeCount = useAppSelector((state) =>
    selectLikesCount(state, targetUserId),
  )
  const isLiked = useAppSelector((state) =>
    currentUserId ? selectIsFavorite(state, currentUserId, targetUserId) : false,
  )

  const setLiked = useCallback(
    (nextIsLiked: boolean) => {
      if (!currentUserId) return
      if (nextIsLiked === isLiked) return
      dispatch(toggleFavorite({ userId: currentUserId, targetUserId }))
    },
    [currentUserId, dispatch, isLiked, targetUserId],
  )

  const toggle = useCallback(() => setLiked(!isLiked), [isLiked, setLiked])

  return {
    likeCount,
    isLiked,
    canToggle: currentUserId !== null,
    toggle,
    setLiked,
  }
}
