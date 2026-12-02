import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useRef, useState } from 'react';
import { initialData, isAppData, type AppData } from './domain';

const STORAGE_KEY = 'hearth.prototype.v1';

export function useAppData() {
  const [data, setData] = useState<AppData>(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const ready = useRef(false);
  const saveQueue = useRef(Promise.resolve());

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        const parsed: unknown = JSON.parse(saved);
        if (!isAppData(parsed)) throw new Error('Unrecognized saved prototype data.');
        setData(parsed);
      }
      ready.current = true;
    } catch (cause) {
      setError(`Could not load your saved prototype: ${cause instanceof Error ? cause.message : 'Storage is unavailable.'}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  useEffect(() => {
    if (!ready.current || loading) return;
    saveQueue.current = saveQueue.current.then(async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        setError('');
      } catch (cause) {
        setError(`Changes are only in memory. Could not save: ${cause instanceof Error ? cause.message : 'Storage is unavailable.'}`);
      }
    });
  }, [data, loading]);

  const retrySave = () => setData(current => ({ ...current }));
  return { data, setData, loading, error, load, retrySave, ready: ready.current };
}
