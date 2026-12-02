import { Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { cooks, currency, recipes, supportsRecipe } from '../../domain';
import { Back, Button, Heading, Page, styles } from '../../ui';

export default function CookProfile() {
  const { id, recipe: recipeId } = useLocalSearchParams<{ id: string; recipe?: string }>();
  const cook = cooks.find(item => item.id === id);
  const recipe = recipes.find(item => item.id === recipeId);
  if (!cook) return <Page><Back /><Text style={styles.error}>Cook not found.</Text></Page>;
  return <Page><Back /><View style={[styles.avatar, { backgroundColor: cook.color, width: 90, height: 95 }]}><Text style={styles.avatarText}>{cook.initials}</Text></View>
    <Heading eyebrow="VERIFIED SAMPLE PROFILE" title={cook.name} caption={cook.specialty} />
    <View style={styles.card}><Text style={styles.label}>★ {cook.rating} / 5  ·  {cook.reviews} sample ratings</Text><Text style={styles.body}>{cook.experience} years of experience  ·  {cook.distance} km sample distance</Text></View>
    <Text style={styles.section}>A little about my kitchen</Text><Text style={styles.body}>{cook.bio}</Text>
    <Text style={styles.label}>Cuisine expertise</Text><Text style={styles.body}>{cook.cuisines.join('  ·  ')}</Text>
    <Text style={styles.label}>Dietary preferences</Text><Text style={styles.body}>{cook.diets.join(' and ')}{cook.diets.length === 1 ? ' only' : ''}</Text>
    <Text style={styles.small}>Verification and ratings are fictional. No identity, background, or food-safety checks have been performed.</Text>
    <Text style={styles.section}>{currency(cook.hourlyRate)} / hour</Text><Text style={styles.small}>Sample price for a 2-hour visit: {currency(cook.hourlyRate * 2)}</Text>
    <Button label="Plan a meal with this cook" onPress={() => router.push({ pathname: '/book/[id]', params: { id: cook.id, ...(recipe && supportsRecipe(cook, recipe) ? { recipe: recipe.id } : {}) } })} />
  </Page>;
}
