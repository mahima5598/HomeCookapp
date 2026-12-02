import { createContext, useContext, type ReactNode } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useAppData } from './useAppData';
import { Button, styles } from './ui';

type Store = ReturnType<typeof useAppData>;
const Context = createContext<Store | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const store = useAppData();
  if (store.loading) return <View style={styles.center}><ActivityIndicator color="#345A43" /><Text>Loading your demo...</Text></View>;
  if (!store.ready) return <View style={styles.center}><Text style={styles.title}>Could not load saved data</Text><Text style={styles.error}>{store.error}</Text><Button label="Try again" onPress={() => void store.load()} /></View>;
  return <Context.Provider value={store}>
    {store.error ? <View style={styles.warning}><Text accessibilityRole="alert" style={styles.error}>{store.error}</Text><Button label="Retry saving" onPress={store.retrySave} /></View> : null}
    {children}
  </Context.Provider>;
}

export function useStore() {
  const store = useContext(Context);
  if (!store) throw new Error('AppProvider is missing');
  return store;
}
