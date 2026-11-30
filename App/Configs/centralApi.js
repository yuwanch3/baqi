import { AsyncStorage, NativeModules } from 'react-native';

const API_URL = 'https://baqi-api-pwa.jannahku.com/v1';
const CENTRAL_SESSION_MARKER = 'central_session_present';
const SecureStorage = NativeModules.CentralSecureStorage;
let volatileSession = null;
let refreshPromise = null;

export class CentralApiError extends Error {
  constructor(status, code, message, details = {}) {
    super(message || code || 'Central API request failed');
    this.name = 'CentralApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

const parseJson = text => {
  if (!text || !text.trim()) return null;
  try {
    return JSON.parse(text);
  } catch (error) {
    return null;
  }
};

const execute = async (path, options = {}, accessToken = '') => {
  const headers = { Accept: 'application/json', ...(options.headers || {}) };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  let body;
  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(options.body);
  }
  const response = await fetch(`${API_URL}${path}`, {
    method: options.method || 'GET',
    headers,
    body,
  });
  const payload = parseJson(await response.text());
  if (!response.ok) {
    const error = payload && payload.error ? payload.error : {};
    throw new CentralApiError(response.status, error.code || `HTTP_${response.status}`, error.message || `HTTP ${response.status}`, error.details || {});
  }
  return payload;
};

export const saveCentralSession = async session => {
  volatileSession = session;
  try {
    if (!SecureStorage || !SecureStorage.setSession) throw new Error('Secure storage is unavailable');
    await SecureStorage.setSession(JSON.stringify(session));
    await AsyncStorage.setItem(CENTRAL_SESSION_MARKER, '1');
  } catch (error) {
    // Keep the authenticated session in memory, but never persist plaintext.
    await AsyncStorage.removeItem(CENTRAL_SESSION_MARKER);
  }
};

export const hasCentralSession = async () => (
  volatileSession !== null || (await AsyncStorage.getItem(CENTRAL_SESSION_MARKER)) === '1'
);

export const readCentralSession = async () => {
  if (volatileSession) return volatileSession;
  try {
    if (!SecureStorage || !SecureStorage.getSession) return null;
    const raw = await SecureStorage.getSession();
    if (!raw) return null;
    volatileSession = JSON.parse(raw);
    return volatileSession;
  } catch (error) {
    if (SecureStorage && SecureStorage.clearSession) {
      await SecureStorage.clearSession().catch(() => null);
    }
    await AsyncStorage.removeItem(CENTRAL_SESSION_MARKER);
    return null;
  }
};

export const clearCentralSession = async () => {
  volatileSession = null;
  try {
    if (SecureStorage && SecureStorage.clearSession) await SecureStorage.clearSession();
  } finally {
    await AsyncStorage.removeItem(CENTRAL_SESSION_MARKER);
  }
};

const refreshSession = async session => {
  if (!refreshPromise) {
    refreshPromise = execute('/mobile/auth/refresh', {
      method: 'POST',
      body: {
        refresh_token: session.refresh_token,
        csrf_token: session.csrf_token,
      },
    }).then(async next => {
      await saveCentralSession(next);
      return next;
    }).finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
};

export const centralRequest = async (path, options = {}) => {
  let session = await readCentralSession();
  if (!session || !session.access_token) throw new CentralApiError(401, 'AUTH_REQUIRED', 'Authentication required');
  try {
    return await execute(path, options, session.access_token);
  } catch (error) {
    if (!(error instanceof CentralApiError) || error.status !== 401 || options.retry === false) throw error;
    try {
      session = await refreshSession(session);
    } catch (refreshError) {
      await clearCentralSession();
      throw refreshError;
    }
    return execute(path, { ...options, retry: false }, session.access_token);
  }
};

export const centralPublicRequest = (path, options = {}) => execute(path, options);

export const profileToLegacy = profile => ({
  id: profile.id,
  name: profile.name || 'Guest',
  email: profile.email || '',
  phone: profile.phone || '',
  username: profile.username || '',
  picture: profile.avatar_url || '',
  created: profile.created_at || '',
  updated: profile.updated_at || '',
});

export const cacheCentralProfile = async profile => {
  const legacy = profileToLegacy(profile);
  await AsyncStorage.multiSet([
    ['users', JSON.stringify([legacy])],
    ['uid', legacy.id],
  ]);
  return legacy;
};

export const loadCentralProfile = async () => {
  const result = await centralRequest('/me');
  return cacheCentralProfile(result.profile);
};

const completeLogin = async (path, body, loginType) => {
  const session = await centralPublicRequest(path, { method: 'POST', body });
  await saveCentralSession(session);
  await AsyncStorage.setItem('login', loginType);
  const profile = await loadCentralProfile();
  return { session, profile };
};

export const centralAuth = {
  register: input => centralPublicRequest('/mobile/auth/register', { method: 'POST', body: input }),
  loginPassword: (identifier, password, locale = 'id') => completeLogin('/mobile/auth/password', {
    identifier,
    password,
    locale,
    claim_guest: false,
  }, 'normal'),
  loginGoogle: (idToken, locale = 'id') => completeLogin('/mobile/auth/google', {
    id_token: idToken,
    locale,
    claim_guest: false,
  }, 'google'),
  loginGuest: (locale = 'id') => completeLogin('/mobile/auth/guest', { locale }, 'guest'),
  forgotPassword: identifier => centralPublicRequest('/mobile/auth/password/forgot', { method: 'POST', body: { identifier } }),
  resetPassword: (resetId, code, newPassword) => centralPublicRequest('/mobile/auth/password/reset', {
    method: 'POST',
    body: { reset_id: resetId, code, new_password: newPassword },
  }),
  changePassword: async (currentPassword, newPassword) => {
    const result = await centralRequest('/auth/password/change', {
      method: 'POST',
      body: { current_password: currentPassword, new_password: newPassword },
    });
    await clearCentralSession();
    await AsyncStorage.multiRemove(['users', 'uid', 'login']);
    return result;
  },
  deleteAccount: async password => {
    const result = await centralRequest('/account', { method: 'DELETE', body: { password } });
    await clearCentralSession();
    await AsyncStorage.multiRemove(['users', 'uid', 'login']);
    return result;
  },
  logout: async () => {
    try {
      await centralRequest('/mobile/auth/logout', { method: 'POST', body: {} });
    } finally {
      await clearCentralSession();
      await AsyncStorage.multiRemove(['users', 'uid', 'login']);
    }
  },
};

export const centralProfile = {
  get: loadCentralProfile,
  update: async input => {
    const result = await centralRequest('/me', { method: 'PUT', body: input });
    return cacheCentralProfile(result.profile);
  },
};

export const newCentralIdempotencyKey = () => {
  const random = Math.random().toString(36).slice(2);
  return `native-${Date.now().toString(36)}-${random}-${Math.random().toString(36).slice(2)}`;
};

export const centralProgress = {
  overview: (locale = 'id') => centralRequest(`/progress?locale=${encodeURIComponent(locale)}`),
  ranking: category => centralRequest(`/ranking?category=${encodeURIComponent(category || 'all')}`),
  submitLegacyAttempt: ({ legacyContentId, excerpt, correct, wrong, locale = 'id', idempotencyKey }) => centralRequest('/mobile/legacy-attempts', {
    method: 'POST',
    headers: { 'Idempotency-Key': idempotencyKey || newCentralIdempotencyKey() },
    body: {
      legacy_content_id: legacyContentId,
      excerpt: excerpt || '',
      correct,
      wrong,
      locale,
    },
  }),
  examState: (legacyContentId, excerpt = '') => centralRequest(`/mobile/legacy-exam-state?legacy_content_id=${encodeURIComponent(legacyContentId)}&excerpt=${encodeURIComponent(excerpt)}`),
  saveExamState: ({ legacyContentId, excerpt = '', total, current, correct, wrong }) => centralRequest('/mobile/legacy-exam-state', {
    method: 'PUT',
    body: { legacy_content_id: legacyContentId, excerpt, total, current, correct, wrong },
  }),
  deleteExamState: (legacyContentId, excerpt = '') => centralRequest('/mobile/legacy-exam-state', {
    method: 'DELETE',
    body: { legacy_content_id: legacyContentId, excerpt },
  }),
};

export const centralGroups = {
  list: (scope = 'all', query = '') => centralRequest(`/groups?scope=${encodeURIComponent(scope)}&query=${encodeURIComponent(query)}`),
  detail: id => centralRequest(`/groups/${encodeURIComponent(id)}`),
  create: body => centralRequest('/groups', { method: 'POST', body }),
  join: (id, password) => centralRequest(`/groups/${encodeURIComponent(id)}/join`, { method: 'POST', body: { password } }),
  leave: (id, newOwnerId = null) => centralRequest(`/groups/${encodeURIComponent(id)}/leave`, { method: 'POST', body: { new_owner_id: newOwnerId } }),
  users: (id, query) => centralRequest(`/groups/${encodeURIComponent(id)}/users?query=${encodeURIComponent(query)}`),
  addMembers: (id, members) => centralRequest(`/groups/${encodeURIComponent(id)}/members`, { method: 'POST', body: { members } }),
  updateName: (id, title) => centralRequest(`/groups/${encodeURIComponent(id)}/name`, { method: 'PUT', body: { title } }),
  updatePassword: (id, password) => centralRequest(`/groups/${encodeURIComponent(id)}/password`, { method: 'PUT', body: { password } }),
  removeMembers: (id, members) => centralRequest(`/groups/${encodeURIComponent(id)}/members`, { method: 'DELETE', body: { members } }),
};
