type Listener = () => void;

const listeners = new Map<string, Set<Listener>>();
const memoryStore = new Map<string, string>();
const parsedCache = new Map<string, { raw: string | null; value: unknown }>();

function getStorageBackend(): {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem: (key: string) => void;
} {
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    // fallback to memory store
  }
  return {
    getItem: (k) => memoryStore.get(k) ?? null,
    setItem: (k, v) => {
      memoryStore.set(k, v);
    },
    removeItem: (k) => {
      memoryStore.delete(k);
    },
  };
}

export const storage = {
  get<T>(key: string, defaultValue: T): T {
    const backend = getStorageBackend();
    const raw = backend.getItem(key);
    const cached = parsedCache.get(key);
    if (cached && cached.raw === raw) {
      return cached.value as T;
    }
    if (!raw) {
      parsedCache.set(key, { raw: null, value: defaultValue });
      return defaultValue;
    }
    try {
      const parsed = JSON.parse(raw) as T;
      parsedCache.set(key, { raw, value: parsed });
      return parsed;
    } catch {
      parsedCache.set(key, { raw, value: defaultValue });
      return defaultValue;
    }
  },

  set<T>(key: string, value: T): void {
    const backend = getStorageBackend();
    const raw = JSON.stringify(value);
    backend.setItem(key, raw);
    parsedCache.set(key, { raw, value });
    listeners.get(key)?.forEach((fn) => fn());
  },

  subscribe(key: string, listener: Listener): () => void {
    if (!listeners.has(key)) {
      listeners.set(key, new Set());
    }
    listeners.get(key)!.add(listener);
    return () => {
      listeners.get(key)?.delete(listener);
    };
  },
};
