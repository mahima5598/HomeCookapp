import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { usePathname, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BookOpen, CalendarDays, ChefHat, Search } from 'lucide-react-native';

export const colors = { ink: '#253F34', green: '#345A43', paper: '#F8F5EE', muted: '#667367', line: '#DFE4D9', orange: '#BD5A3D' };

export function Page({ children }: { children: ReactNode }) {
  const path = usePathname();
  const tabs = [
    { label: 'Discover', path: '/', icon: Search },
    { label: 'Recipes', path: '/recipes', icon: BookOpen },
    { label: 'Bookings', path: '/bookings', icon: CalendarDays },
    { label: 'Cook space', path: '/cook', icon: ChefHat },
  ] as const;
  return <SafeAreaView style={styles.safe}>
    <View style={styles.demo}><Text style={styles.demoText}>DEMO ONLY  ·  NO REAL BOOKINGS OR PAYMENTS</Text></View>
    <View style={styles.header}><Text style={styles.logo}>hearth<Text style={{ color: colors.orange }}>.</Text></Text><Text style={styles.location}>SAMPLE LOCATION{'\n'}Indiranagar, Bengaluru</Text></View>
    <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">{children}</ScrollView>
    <View style={styles.nav}>{tabs.map(tab => {
      const active = path === tab.path;
      return <Pressable key={tab.path} accessibilityRole="tab" accessibilityState={{ selected: active }} onPress={() => router.replace(tab.path)} style={[styles.navItem, active && styles.navActive]}>
        <tab.icon color={active ? colors.green : colors.muted} size={20} /><Text style={[styles.navText, active && { color: colors.green, fontWeight: '700' }]}>{tab.label}</Text>
      </Pressable>;
    })}</View>
  </SafeAreaView>;
}

export function Button({ label, onPress, secondary = false, disabled = false }: { label: string; onPress: () => void; secondary?: boolean; disabled?: boolean }) {
  return <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={[styles.button, secondary && styles.buttonSecondary, disabled && { opacity: 0.4 }]}><Text style={[styles.buttonText, secondary && { color: colors.green }]}>{label}</Text></Pressable>;
}
export function Chip({ label, selected, onPress, disabled = false }: { label: string; selected: boolean; onPress: () => void; disabled?: boolean }) {
  return <Pressable accessibilityRole="button" accessibilityState={{ selected, disabled }} disabled={disabled} onPress={onPress} style={[styles.chip, selected && styles.chipSelected, disabled && { opacity: 0.4 }]}><Text style={[styles.chipText, selected && { color: 'white' }]}>{label}</Text></Pressable>;
}
export function Field({ label, value, onChangeText, placeholder, multiline = false, numeric = false }: { label: string; value: string; onChangeText: (value: string) => void; placeholder?: string; multiline?: boolean; numeric?: boolean }) {
  return <View style={{ gap: 7 }}><Text style={styles.label}>{label}</Text><TextInput accessibilityLabel={label} value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#8A958A" multiline={multiline} keyboardType={numeric ? 'numeric' : 'default'} style={[styles.input, multiline && { minHeight: 90, textAlignVertical: 'top' }]} /></View>;
}
export function Heading({ eyebrow, title, caption }: { eyebrow: string; title: string; caption?: string }) {
  return <View style={{ gap: 10, marginVertical: 16 }}><Text style={styles.eyebrow}>{eyebrow}</Text><Text style={styles.title}>{title}</Text>{caption && <Text style={styles.body}>{caption}</Text>}</View>;
}
export function Back() { return <Pressable accessibilityRole="button" onPress={() => router.canGoBack() ? router.back() : router.replace('/')}><Text style={styles.link}>← Back</Text></Pressable>; }

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper }, center: { flex: 1, backgroundColor: colors.paper, alignItems: 'center', justifyContent: 'center', gap: 15, padding: 24 },
  demo: { backgroundColor: '#E8EFDF', padding: 8, alignItems: 'center' }, demoText: { color: '#52644F', fontSize: 10, fontWeight: '700', letterSpacing: 0.5, textAlign: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 22, paddingVertical: 14, borderBottomWidth: 1, borderColor: colors.line },
  logo: { fontSize: 30, color: colors.ink, fontWeight: '800', letterSpacing: -1.5 }, location: { color: colors.muted, fontSize: 10, textAlign: 'right', lineHeight: 16 },
  content: { width: '100%', maxWidth: 900, alignSelf: 'center', paddingHorizontal: 22, paddingVertical: 20, gap: 15, paddingBottom: 42 },
  nav: { flexDirection: 'row', backgroundColor: 'white', borderTopWidth: 1, borderColor: colors.line, padding: 8 },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 4, padding: 8, borderRadius: 10 }, navActive: { backgroundColor: '#EDF2E8' }, navText: { fontSize: 10, color: colors.muted },
  title: { color: colors.ink, fontWeight: '700', fontSize: 30, lineHeight: 37, letterSpacing: -1 }, section: { color: colors.ink, fontSize: 21, fontWeight: '700', lineHeight: 28 }, label: { color: colors.ink, fontSize: 14, fontWeight: '700' },
  body: { color: colors.muted, fontSize: 14, lineHeight: 22 }, small: { color: colors.muted, fontSize: 12, lineHeight: 19 }, eyebrow: { color: colors.orange, fontSize: 10, fontWeight: '700', letterSpacing: 1.4 },
  card: { backgroundColor: 'white', borderColor: colors.line, borderWidth: 1, borderRadius: 16, padding: 18, gap: 12 }, row: { flexDirection: 'row', alignItems: 'center', gap: 10 }, wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  button: { backgroundColor: colors.green, borderRadius: 10, paddingHorizontal: 17, paddingVertical: 14, alignItems: 'center', justifyContent: 'center', minHeight: 45 },
  buttonSecondary: { backgroundColor: 'white', borderColor: colors.line, borderWidth: 1 }, buttonText: { color: 'white', fontWeight: '700', fontSize: 13 },
  chip: { borderWidth: 1, borderColor: colors.line, paddingVertical: 9, paddingHorizontal: 13, borderRadius: 25, backgroundColor: 'white' }, chipSelected: { backgroundColor: colors.green, borderColor: colors.green }, chipText: { color: colors.ink, fontSize: 12, fontWeight: '600' },
  input: { backgroundColor: 'white', borderColor: colors.line, borderWidth: 1, borderRadius: 10, minHeight: 48, padding: 13, color: colors.ink, fontSize: 14 },
  avatar: { width: 62, height: 68, borderRadius: 14, alignItems: 'center', justifyContent: 'center' }, avatarText: { color: colors.ink, fontWeight: '700', fontSize: 18 },
  link: { color: colors.green, fontWeight: '700', fontSize: 13 }, error: { color: '#A43D2E', lineHeight: 20 }, warning: { backgroundColor: '#F9E6DF', padding: 14, gap: 8 },
  status: { alignSelf: 'flex-start', color: colors.green, backgroundColor: '#E8EFDF', borderRadius: 6, overflow: 'hidden', padding: 7, fontSize: 11, fontWeight: '700' },
});
