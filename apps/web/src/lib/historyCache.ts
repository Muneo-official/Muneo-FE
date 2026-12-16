import { type EstimateGenerateRequest, type EstimateGenerateResponse } from '@/api/estimate';
import { type DiagnosisResult } from '@/app/(main)/analysis/_types/analysis.types';

export type CachedHistoryResult =
  | { kind: 'estimate'; input: EstimateGenerateRequest; result: EstimateGenerateResponse }
  | { kind: 'risk'; result: DiagnosisResult };

interface CacheEntry {
  key: string;
  expiresAt: number;
  data: CachedHistoryResult;
}

const DB_NAME = 'muneo-history-cache';
const STORE = 'results';
const MAX_ENTRIES = 20;
const TTL = 24 * 60 * 60 * 1000;

/** 브라우저 저장소를 쓸 수 없어도 조회·저장 기능은 서버를 통해 계속 동작한다. */
const withStore = <T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore, done: (value: T) => void) => void
): Promise<T | undefined> =>
  new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') {
      resolve(undefined);
      return;
    }
    let finished = false;
    let db: IDBDatabase | undefined;
    const finish = (value?: T) => {
      if (finished) {
        return;
      }
      finished = true;
      clearTimeout(timeout);
      db?.close();
      resolve(value);
    };
    const timeout = setTimeout(() => finish(), 1000);
    try {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: 'key' });
      request.onerror = () => finish();
      request.onblocked = () => finish();
      request.onsuccess = () => {
        db = request.result;
        if (finished) {
          db.close();
          return;
        }
        db.onversionchange = () => db?.close();
        try {
          const transaction = db.transaction(STORE, mode);
          transaction.onerror = () => finish();
          transaction.onabort = () => finish();
          let result: T | undefined;
          transaction.oncomplete = () => finish(result);
          run(transaction.objectStore(STORE), (value) => {
            result = value;
          });
        } catch {
          finish();
        }
      };
    } catch {
      finish();
    }
  });

export const readHistoryCache = (userId: number, id: string) =>
  withStore<CachedHistoryResult>('readwrite', (store, done) => {
    const key = `${userId}:${id}`;
    const request = store.get(key);
    request.onsuccess = () => {
      const entry = request.result as CacheEntry | undefined;
      if (!entry) {
        return;
      }
      if (entry.expiresAt <= Date.now()) {
        store.delete(key);
        return;
      }
      done(entry.data);
    };
  });

export const writeHistoryCache = (userId: number, id: string, data: CachedHistoryResult) =>
  withStore('readwrite', (store) => {
    const now = Date.now();
    const entry: CacheEntry = { key: `${userId}:${id}`, expiresAt: now + TTL, data };
    store.put(entry);
    const request = store.getAll();
    request.onsuccess = () => {
      const entries = (request.result as CacheEntry[]).sort((a, b) => b.expiresAt - a.expiresAt);
      entries.forEach((item, index) => {
        if (item.expiresAt <= now || index >= MAX_ENTRIES) {
          store.delete(item.key);
        }
      });
    };
  });

export const clearHistoryCache = () =>
  withStore('readwrite', (store) => {
    store.clear();
  });

export const removeHistoryCache = (userId: number, id: string) =>
  withStore('readwrite', (store) => {
    store.delete(`${userId}:${id}`);
  });
