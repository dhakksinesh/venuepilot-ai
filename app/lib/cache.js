const cacheStore = new Map();

export const cache = {
  set(key, value, ttlSeconds) {
    const expiresAt = Date.now() + ttlSeconds * 1000;
    cacheStore.set(key, { value, expiresAt });
  },
  get(key) {
    if (!cacheStore.has(key)) return null;
    const { value, expiresAt } = cacheStore.get(key);
    if (Date.now() > expiresAt) {
      cacheStore.delete(key);
      return null;
    }
    return value;
  },
  delete(key) {
    cacheStore.delete(key);
  },
  clear() {
    cacheStore.clear();
  }
};
