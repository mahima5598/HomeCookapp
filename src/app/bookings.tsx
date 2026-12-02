import { useState } from 'react';
import { Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useStore } from '../AppContext';
import { canTransition, cooks, currency, dateLabel } from '../domain';
import { Button, Chip, Heading, Page, styles } from '../ui';

export default function Bookings() {
  const { created } = useLocalSearchParams<{ created?: string }>();
  const { data, setData } = useStore();
  const [filter, setFilter] = useState<'Active' | 'Past'>('Active');
  const [confirm, setConfirm] = useState('');
  const bookings = data.bookings.filter(item => filter === 'Active' ? item.status === 'Requested' || item.status === 'Accepted' : item.status === 'Completed' || item.status === 'Cancelled');
  const cancel = (id: string) => {
    setData(current => ({ ...current, bookings: current.bookings.map(item => item.id === id && canTransition(item.status, 'Cancelled') ? { ...item, status: 'Cancelled' } : item) }));
    setConfirm('');
  };
  return <Page><Heading eyebrow="YOUR TABLE, TAKEN CARE OF" title="Your bookings." caption="Demo requests are saved on this device only. No cook is contacted and no visit is arranged." />
    {created && <View style={styles.card}><Text accessibilityRole="alert" style={styles.label}>Demo request saved!</Text><Text style={styles.small}>For Priya, open Cook space to accept or decline it. Other sample cooks cannot respond.</Text></View>}
    <View style={styles.wrap}>{(['Active', 'Past'] as const).map(item => <Chip key={item} label={item} selected={filter === item} onPress={() => setFilter(item)} />)}</View>
    {!bookings.length && <View style={styles.card}><Text style={styles.section}>Nothing here just yet.</Text><Text style={styles.body}>Find a cook and try a demo booking.</Text><Button label="Find a home cook" onPress={() => router.replace('/')} /></View>}
    {bookings.map(booking => {
      const cook = cooks.find(item => item.id === booking.cookId)!;
      return <View style={styles.card} key={booking.id}><Text style={styles.status}>{booking.status}</Text><Text style={styles.section}>{booking.dish}</Text><Text style={styles.label}>with {cook.name}</Text>
        <Text style={styles.body}>{dateLabel(booking.date)} at {booking.time} / 2 hours / {booking.guests} guests</Text><Text style={styles.small}>{booking.diet} / {booking.ingredients === 'Cook' ? 'Cook brings ingredients' : 'Customer provides ingredients'}</Text>
        <Text style={styles.body}>{booking.address}</Text><Text style={styles.small}>Recipe notes: {booking.instructions || 'Follow the selected app recipe.'}</Text><Text style={styles.small}>Allergies: {booking.allergies || 'Not specified'}</Text><Text style={styles.label}>{currency(booking.total)} demo estimate</Text>
        {(booking.status === 'Requested' || booking.status === 'Accepted') && (confirm === booking.id ? <View style={styles.wrap}><Button label="Confirm cancellation" onPress={() => cancel(booking.id)} /><Button label="Keep request" secondary onPress={() => setConfirm('')} /></View> : <Button label="Cancel request" secondary onPress={() => setConfirm(booking.id)} />)}
      </View>;
    })}
  </Page>;
}
