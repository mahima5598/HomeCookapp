import { Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { DishArt } from '../../DishArt';
import { recipes } from '../../domain';
import { Back, Button, Heading, Page, styles } from '../../ui';

export default function RecipeDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const recipe = recipes.find(item => item.id === id);
  if (!recipe) return <Page><Back /><Text style={styles.error}>Recipe not found.</Text></Page>;
  return <Page><Back /><View style={{ alignItems: 'center', backgroundColor: '#E8EFDF', borderRadius: 18 }}><DishArt kind={recipe.art} size={190} /></View>
    <Heading eyebrow={`${recipe.cuisine.toUpperCase()} / ${recipe.diet.toUpperCase()}`} title={recipe.name} caption={recipe.description} />
    <Text style={styles.body}>{recipe.minutes} minute recipe / visits are 2 hours</Text>
    <Text style={styles.section}>Ingredients</Text><View style={styles.wrap}>{recipe.ingredients.map(item => <Text style={styles.status} key={item}>{item}</Text>)}</View>
    <Text style={styles.section}>How it comes together</Text>{recipe.steps.map((step, index) => <Text key={step} style={styles.body}>{index + 1}. {step}</Text>)}
    <Text style={styles.small}>Recipes may contain allergens. Share allergies and confirm ingredients and cross-contact precautions before a real meal.</Text>
    <Button label="Find a cook for this recipe" onPress={() => router.push({ pathname: '/', params: { recipe: recipe.id } })} />
  </Page>;
}
