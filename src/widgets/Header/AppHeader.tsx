import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logout, selectCurrentUser } from '@/store/slices/authSlice/authSlice';
import { Header } from './Header';
import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

export function AppHeader() {
  const dispatch = useAppDispatch()
  const user = useAppSelector((state) => selectCurrentUser(state) ?? state.auth.session)

  const [, setSearchParams] = useSearchParams();

  const handleSearch = useCallback(
    (value: string) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set('q', value);
        else next.delete('q');
        return next;
      });
    },
    [setSearchParams],
  );

  return <Header currentUser={user} onLogout={() => dispatch(logout())} onSearch={handleSearch}/>
}
