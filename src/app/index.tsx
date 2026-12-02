import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Search, ShieldCheck, Star } from 'lucide-react-native';
import { DishArt } from '../DishArt';
import { cuisines, currency, filterCooks, recipes, type Filters } from '../domain';
import { useStore } from '../AppContext';
import { Button, Chip, colors, Heading, Page, styles } from '../ui';

export default function Discover() {
  const { recipe: recipeId } = useLocalSearchParams<{ recipe?: string }>();
  const recipe = recipes.find(item => item.id === recipeId);
  const [filters, setFilters] = useState<Filters>({ query: '', diet: recipe?.diet ?? 'All', cuisine: recipe?.cuisine ?? 'All', sort: 'Recommended' });
  const { data } = useStore();
  const found = filterCooks(filters, data.cookAvailable);
  return <Page>
    <View style={{ backgroundColor: '#E9EFDF', borderRadius: 20, padding: 22, gap: 10 }}>
      <Text style={styles.eyebrow}>GOOD FOOD. YOUR KITCHEN.</Text>
      <Text style={styles.title}>A home-cooked meal, without the cooking.</Text>
      <Text style={styles.body}>Find your kind of cook. Share a favourite recipe. Enjoy something wonderful.</Text>
      <View style={{ alignItems: 'center' }}><DishArt size={170} /></View>
      <Text style={styles.small}>✓ Sample verified profiles  ·  Made around you</Text>
    </View>
    <View style={[styles.row, styles.input]}><Search size={20} color={colors.muted} /><TextInput accessibilityLabel="Search cooks or cuisines" placeholder="Search cooks or cuisines" placeholderTextColor="#8A958A" value={filters.query} onChangeText={query => setFilters({ ...filters, query })} style={{ flex: 1, color: colors.ink, padding: 0 }} /></View>
    <Text style={styles.label}>Dietary preference</Text><View style={styles.wrap}>{(['All', 'Vegetarian', 'Non-vegetarian'] as const).map(diet => <Chip key={diet} label={diet === 'All' ? 'All preferences' : diet} selected={filters.diet === diet} onPress={() => setFilters({ ...filters, diet })} />)}</View>
    <Text style={styles.label}>Cuisine</Text><View style={styles.wrap}>{(['All', ...cuisines] as const).map(cuisine => <Chip key={cuisine} label={cuisine === 'All' ? 'All cuisines' : cuisine} selected={filters.cuisine === cuisine} onPress={() => setFilters({ ...filters, cuisine })} />)}</View>
    {recipe && <Text style={styles.small}>Finding cooks for {recipe.name}. Choose a matching cook to use this recipe.</Text>}
    <Heading eyebrow="MEET YOUR HOME COOKS" title="Good food starts here." caption={`${found.length} sample cooks match your preferences`} />
    <View style={styles.wrap}>{(['Recommended', 'Nearest', 'Price'] as const).map(sort => <Chip key={sort} label={sort === 'Price' ? 'Lowest price' : sort} selected={filters.sort === sort} onPress={() => setFilters({ ...filters, sort })} />)}</View>
    {found.map(cook => <Pressable accessibilityRole="button" accessibilityLabel={`View ${cook.name}`} key={cook.id} onPress={() => router.push({ pathname: '/cook-profile/[id]', params: { id: cook.id, ...(recipe ? { recipe: recipe.id } : {}) } })} style={styles.card}>
      <View style={styles.row}><View style={[styles.avatar, { backgroundColor: cook.color }]}><Text style={styles.avatarText}>{cook.initials}</Text></View><View style={{ flex: 1, gap: 5 }}><View style={styles.row}><Text style={styles.section}>{cook.name}</Text><ShieldCheck size={18} color={colors.green} /></View><Text style={styles.small}>{cook.experience} years&apos; experience</Text><View style={styles.row}><Star size={14} color="#B27B25" /><Text style={styles.small}>{cook.rating} ({cook.reviews} sample ratings)  ·  {cook.distance} km*</Text></View></View></View>
      <Text style={styles.body}>{cook.specialty}</Text><Text style={styles.small}>{cook.cuisines.join('  ·  ')} / {cook.diets.length === 1 ? 'Vegetarian only' : 'Veg & non-veg'}</Text>
      <View style={[styles.row, { justifyContent: 'space-between' }]}><Text style={styles.label}>{currency(cook.hourlyRate)} / hour</Text><Text style={styles.link}>Meet your cook →</Text></View>
    </Pressable>)}
    {found.length === 0 && <View style={styles.card}><Text style={styles.body}>No sample cooks match. Try different filters.</Text><Button label="Reset filters" onPress={() => setFilters({ query: '', diet: 'All', cuisine: 'All', sort: 'Recommended' })} /></View>}
    <Text style={styles.small}>* Profiles, distances, ratings, and verification badges are illustrative. No location or identity checks are performed.</Text>
    <Button label="Explore our recipes" secondary onPress={() => router.push('/recipes')} />
  </Page>;
}
