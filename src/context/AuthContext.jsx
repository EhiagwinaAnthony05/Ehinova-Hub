import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const USERS_KEY = 'ehinova-hub-users';
const SESSION_KEY = 'ehinova-hub-session';

function readJSON(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.error(`Unable to read ${key} from localStorage.`, error);
    return fallback;
  }
} 

async function hashPassword(password) {
  if (!window.crypto?.subtle) return `demo-${password}`;

  const encoded = new TextEncoder().encode(password);
  const digest = await window.crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

function publicUser(user) {
  if (!user) return null;
  const { passwordHash, ...safeUser } = user;
  return safeUser;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJSON(SESSION_KEY, null));

  const register = useCallback(async ({ name, email, password }) => {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || !cleanEmail || !password) {
      throw new Error('Please complete every required field.');
    }

    if (password.length < 8) {
      throw new Error('Your password must contain at least 8 characters.');
    }

    const accounts = readJSON(USERS_KEY, []);
    if (accounts.some((account) => account.email === cleanEmail)) {
      throw new Error('An account already exists with this email address.');
    }

    const newAccount = {
      id: window.crypto?.randomUUID?.() || `user-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      role: 'customer',
      passwordHash: await hashPassword(password),
      createdAt: new Date().toISOString(),
    };

    const nextAccounts = [...accounts, newAccount];
    const sessionUser = publicUser(newAccount);

    window.localStorage.setItem(USERS_KEY, JSON.stringify(nextAccounts));
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
    setUser(sessionUser);

    return sessionUser;
  }, []);

  const login = useCallback(async ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const accounts = readJSON(USERS_KEY, []);
    const account = accounts.find((item) => item.email === cleanEmail);

    if (!account) {
      throw new Error('No Ehinova Hub account was found with that email.');
    }

    const passwordHash = await hashPassword(password);
    if (account.passwordHash !== passwordHash) {
      throw new Error('The password you entered is incorrect.');
    }

    const sessionUser = publicUser(account);
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
    setUser(sessionUser);

    return sessionUser;
  }, []);

  const logout = useCallback(() => {
    window.localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

  const value = useMemo(() => ({
    user,
    isAuthenticated: Boolean(user),
    register,
    login,
    logout,
  }), [user, register, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider.');
  return context;
}
