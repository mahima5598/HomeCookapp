import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { DishArt } from '../DishArt';
import { recipes, type Diet } from '../domain';
import { Chip, Heading, Page, styles } from '../ui';

export default function Recipes() {
  const [diet, setDiet] = useState<Diet | 'All'>('All');
  return <Page><Heading eyebrow="THE HEARTH RECIPE BOOK" title="A little dinner inspiration." caption="Choose a recipe, then find a cook who knows it best." />
    <View style={styles.wrap}>{(['All', 'Vegetarian', 'Non-vegetarian'] as const).map(item => <Chip key={item} label={item === 'All' ? 'All recipes' : item} selected={diet === item} onPress={() => setDiet(item)} />)}</View>
    {recipes.filter(recipe => diet === 'All' || recipe.diet === diet).map(recipe => <Pressable accessibilityRole="button" key={recipe.id} onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })} style={styles.card}>
      <View style={[styles.row, { flexWrap: 'wrap' }]}><DishArt kind={recipe.art} size={110} /><View style={{ flex: 1, minWidth: 160, gap: 8 }}><Text style={styles.eyebrow}>{recipe.cuisine.toUpperCase()} / {recipe.diet.toUpperCase()}</Text><Text style={styles.section}>{recipe.name}</Text><Text style={styles.small}>{recipe.minutes} min recipe →</Text></View></View>
    </Pressable>)}
    <Text style={styles.small}>Have a recipe of your own? Select any cook and choose “My own recipe” while booking.</Text>
  </Page>;
}
