const cacheStore = new Map();

class Cache {
  static set(key, value, ttlMs) {
    if (cacheStore.has(key)) {
      const existing = cacheStore.get(key);
      clearTimeout(existing.timeout);
    }

    const timeout = setTimeout(() => {
      cacheStore.delete(key);
    }, ttlMs);

    cacheStore.set(key, { value, timeout });
  }

  static get(key) {
    const cached = cacheStore.get(key);
    return cached ? cached.value : null;
  }

  static delete(key) {
    const cached = cacheStore.get(key);
    if (cached) {
      clearTimeout(cached.timeout);
      cacheStore.delete(key);
    }
  }
}

module.exports = Cache;
