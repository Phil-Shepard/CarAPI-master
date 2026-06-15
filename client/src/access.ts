import type { CurrentUser } from './app';

const TOKEN_KEY = 'token';

function isAuthenticated(currentUser?: CurrentUser): boolean {
  if (currentUser) {
    return true;
  }

  if (typeof window !== 'undefined') {
    return !!localStorage.getItem(TOKEN_KEY);
  }

  return false;
}

export default function access(initialState: { currentUser?: CurrentUser }) {
  const { currentUser } = initialState ?? {};
  const authenticated = isAuthenticated(currentUser);

  return {
    canAccessCars: authenticated,
  };
}
