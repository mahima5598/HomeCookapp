import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useStore } from '../../AppContext';
import { bookingTotal, cooks, currency, dateLabel, isSlotTaken, recipes, supportsRecipe, times, upcomingDates, validateBooking, type Booking, type Diet } from '../../domain';
import { Back, Button, Chip, Field, Heading, Page, styles } from '../../ui';

export default function BookingForm() {
  const { id, recipe: initialRecipe } = useLocalSearchParams<{ id: string; recipe?: string }>();
  const cook = cooks.find(item => item.id === id);
  const { data, setData } = useStore();
  const compatible = cook ? recipes.filter(recipe => supportsRecipe(cook, recipe)) : [];
  const [recipeId, setRecipeId] = useState(compatible.some(recipe => recipe.id === initialRecipe) ? initialRecipe! : compatible[0]?.id ?? '');
  const [mode, setMode] = useState<'App recipe' | 'My own recipe'>(compatible.length ? 'App recipe' : 'My own recipe');
  const [dish, setDish] = useState('');
  const [instructions, setInstructions] = useState('');
  const [diet, setDiet] = useState<Diet>(cook?.diets[0] ?? 'Vegetarian');
  const [date, setDate] = useState(upcomingDates()[1]);
  const [time, setTime] = useState('12:00');
  const [guests, setGuests] = useState(2);
  const [address, setAddress] = useState('');
  const [allergies, setAllergies] = useState('');
  const [ingredients, setIngredients] = useState<Booking['ingredients']>('Customer');
  const [error, setError] = useState('');
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);
  if (!cook) return <Page><Back /><Text style={styles.error}>Cook not found.</Text></Page>;
  const chosen = compatible.find(recipe => recipe.id === recipeId);
  const total = bookingTotal(cook, ingredients);
  const submit = () => {
    const request: Omit<Booking, 'id' | 'total' | 'status'> = {
      cookId: cook.id, recipeId: mode === 'App recipe' ? chosen?.id : undefined,
      dish: mode === 'App recipe' ? chosen?.name ?? '' : dish.trim(),
      instructions: instructions.trim(), diet: mode === 'App recipe' ? chosen?.diet ?? diet : diet,
      date, time, guests, address: address.trim(), allergies: allergies.trim(), ingredients,
    };
    const message = validateBooking(request, cook, data.bookings, data.cookAvailable);
    if (message) { setError(message); return; }
    setData(current => ({ ...current, bookings: [{ ...request, id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, total, status: 'Requested' }, ...current.bookings] }));
    router.replace({ pathname: '/bookings', params: { created: 'yes' } });
  };
  return <Page><Back /><Heading eyebrow="PLAN YOUR MEAL" title={`Cook with ${cook.name.split(' ')[0]}.`} caption="This is a demo request saved on this device. No cook is contacted and no payment is made." />
    <Text style={styles.label}>Choose your recipe</Text><View style={styles.wrap}>{(['App recipe', 'My own recipe'] as const).map(item => <Chip key={item} label={item} selected={mode === item} disabled={item === 'App recipe' && !compatible.length} onPress={() => setMode(item)} />)}</View>
    {mode === 'App recipe' ? <View style={styles.wrap}>{compatible.map(recipe => <Chip key={recipe.id} label={`${recipe.name} (${recipe.diet})`} selected={recipe.id === recipeId} onPress={() => setRecipeId(recipe.id)} />)}</View> : <>
      <Field label="Dish name" value={dish} onChangeText={setDish} placeholder="e.g. Family lentil curry" />
      <Text style={styles.label}>Dietary preference</Text><View style={styles.wrap}>{cook.diets.map(item => <Chip key={item} label={item} selected={diet === item} onPress={() => setDiet(item)} />)}</View>
      <Text style={styles.small}>Choose a dish within this cook&apos;s expertise: {cook.cuisines.join(', ')}.</Text>
    </>}
    <Field label={mode === 'My own recipe' ? 'Recipe ingredients and instructions' : 'Cooking preferences (optional)'} value={instructions} onChangeText={setInstructions} multiline placeholder={mode === 'My own recipe' ? 'List ingredients and cooking steps...' : 'e.g. Mild spice'} />
    <Field label="Allergies or dietary restrictions (optional)" value={allergies} onChangeText={setAllergies} placeholder="Use sample information only" />
    <Text style={styles.label}>Choose a day</Text><View style={styles.wrap}>{upcomingDates().map(day => <Chip key={day} label={dateLabel(day)} selected={date === day} onPress={() => setDate(day)} />)}</View>
    <Text style={styles.label}>Start time / 2-hour visit</Text><View style={styles.wrap}>{times.map(slot => {
      const unavailable = isSlotTaken(data.bookings, cook.id, date, slot) || new Date(`${date}T${slot}:00`).getTime() <= now;
      return <Chip key={slot} label={`${slot}${unavailable ? ' unavailable' : ''}`} selected={time === slot && !unavailable} disabled={unavailable} onPress={() => setTime(slot)} />;
    })}</View>
    <Text style={styles.label}>Guests: {guests}</Text><View style={styles.wrap}><Button label="−" secondary disabled={guests <= 1} onPress={() => setGuests(guests - 1)} /><Button label="+" secondary disabled={guests >= 12} onPress={() => setGuests(guests + 1)} /></View><Text style={styles.small}>1–12 people / same fixed demo price</Text>
    <Field label="Home address (sample only)" value={address} onChangeText={setAddress} multiline placeholder="e.g. 12 Sample Street, Bengaluru" />
    <Text style={styles.label}>Who provides the ingredients?</Text><View style={styles.wrap}><Chip label="I will provide them" selected={ingredients === 'Customer'} onPress={() => setIngredients('Customer')} /><Chip label="Cook brings them (+Rs. 350)" selected={ingredients === 'Cook'} onPress={() => setIngredients('Cook')} /></View>
    <View style={styles.card}><Text style={styles.section}>Demo estimate: {currency(total)}</Text><Text style={styles.body}>2 hours × {currency(cook.hourlyRate)}{ingredients === 'Cook' ? ' + Rs. 350 ingredient allowance' : ''}</Text><Text style={styles.small}>Illustrative price only; no taxes or fees modelled and no payment collected.</Text></View>
    <Text style={styles.small}>Do not enter real personal information. A real cook would need to confirm allergens and cross-contact precautions.</Text>
    {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
    <Button label="Send demo booking request" onPress={submit} />
  </Page>;
}
