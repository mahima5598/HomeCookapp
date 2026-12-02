import { useState } from 'react';
import { Switch, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useStore } from '../AppContext';
import { canTransition, currency, dateLabel, demoCookId, type BookingStatus } from '../domain';
import { Button, Heading, Page, styles } from '../ui';

export default function CookSpace() {
  const { data, setData } = useStore();
  const [confirm, setConfirm] = useState('');
  const bookings = data.bookings.filter(item => item.cookId === demoCookId && (item.status === 'Requested' || item.status === 'Accepted'));
  const change = (id: string, status: BookingStatus) => {
    setData(current => ({ ...current, bookings: current.bookings.map(item => item.id === id && canTransition(item.status, status) ? { ...item, status } : item) }));
    setConfirm('');
  };
  return <Page><Heading eyebrow="COOK WITH HEARTH" title="Hello, Chef Priya." caption="This is Priya's sample cook account, not a real signed-in account. Create a booking for Priya, then respond to it here." />
    <View style={styles.card}><Text style={styles.section}>Priya Sharma</Text><Text style={styles.small}>Verified demo profile / Rs. 450 per hour</Text><View style={[styles.row, { justifyContent: 'space-between' }]}><View style={{ flex: 1 }}><Text style={styles.label}>Accepting requests</Text><Text style={styles.small}>Pausing hides Priya from discovery.</Text></View><Switch accessibilityLabel="Accepting requests" value={data.cookAvailable} onValueChange={cookAvailable => setData(current => ({ ...current, cookAvailable }))} /></View></View>
    <Text style={styles.section}>Your cooking requests</Text>
    {!bookings.length && <View style={styles.card}><Text style={styles.body}>No active requests. Book Priya in Discover to try the cook-side flow.</Text></View>}
    {bookings.map(booking => <View style={styles.card} key={booking.id}><Text style={styles.status}>{booking.status}</Text><Text style={styles.section}>{booking.dish}</Text><Text style={styles.body}>{dateLabel(booking.date)} at {booking.time} / {booking.guests} guests</Text><Text style={styles.body}>{booking.address}</Text><Text style={styles.small}>Recipe: {booking.instructions || 'Follow the selected app recipe.'}</Text><Text style={styles.small}>Allergies: {booking.allergies || 'Not specified'}</Text><Text style={styles.small}>{booking.ingredients === 'Cook' ? 'Cook brings ingredients' : 'Customer provides ingredients'} / {currency(booking.total)} demo estimate</Text>
      <View style={styles.wrap}><Button label={booking.status === 'Requested' ? 'Accept request' : 'Mark completed'} onPress={() => change(booking.id, booking.status === 'Requested' ? 'Accepted' : 'Completed')} /><Button label={booking.status === 'Requested' ? 'Decline' : 'Cancel visit'} secondary onPress={() => setConfirm(booking.id)} /></View>
      {confirm === booking.id && <View style={styles.wrap}><Text style={styles.label}>Cancel this request?</Text><Button label="Confirm" onPress={() => change(booking.id, 'Cancelled')} /><Button label="Keep" secondary onPress={() => setConfirm('')} /></View>}
    </View>)}
    <View style={styles.card}><Text style={styles.section}>Want to cook with Hearth?</Text><Text style={styles.body}>Try the cook registration flow. Applications stay pending and are not published or verified.</Text><Button label="Try cook registration" onPress={() => router.push('/apply')} /></View>
    {data.application && <View style={styles.card}><Text style={styles.status}>Pending review / demo only</Text><Text style={styles.label}>{data.application.name}</Text><Text style={styles.small}>{data.application.cuisines.join(', ')} / {data.application.diets.join(', ')}</Text><Text style={styles.small}>Saved locally; no application or documents have been sent.</Text></View>}
  </Page>;
}
