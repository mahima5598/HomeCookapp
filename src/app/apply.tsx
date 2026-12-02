import { useState } from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { useStore } from '../AppContext';
import { cuisines, type Cuisine, type Diet } from '../domain';
import { Back, Button, Chip, Field, Heading, Page, styles } from '../ui';

export default function Apply() {
  const { data, setData } = useStore();
  const [name, setName] = useState(data.application?.name ?? '');
  const [experience, setExperience] = useState(data.application?.experience ?? '');
  const [bio, setBio] = useState(data.application?.bio ?? '');
  const [selected, setSelected] = useState<Cuisine[]>(data.application?.cuisines ?? []);
  const [diets, setDiets] = useState<Diet[]>(data.application?.diets ?? ['Vegetarian']);
  const [error, setError] = useState('');
  const submit = () => {
    if (name.trim().length < 2) { setError('Enter a sample name of at least 2 characters.'); return; }
    if (!/^\d{1,2}$/.test(experience) || Number(experience) > 60) { setError('Enter years of experience from 0 to 60.'); return; }
    if (!selected.length || !diets.length) { setError('Choose at least one cuisine and dietary preference.'); return; }
    if (bio.trim().length < 20) { setError('Tell us about your cooking in at least 20 characters.'); return; }
    setData(current => ({ ...current, application: { name: name.trim(), experience, bio: bio.trim(), cuisines: selected, diets, status: 'Pending review' } }));
    router.replace('/cook');
  };
  return <Page><Back /><Heading eyebrow="BECOME A HEARTH COOK" title="Your cooking. Someone's joy." caption="Try a sample application. In a real service, an admin would review your identity, food-safety credentials and experience before approval." />
    <Field label="Cook name (sample only)" value={name} onChangeText={setName} placeholder="e.g. Sam the home cook" />
    <Field label="Years of cooking experience" value={experience} onChangeText={setExperience} numeric placeholder="e.g. 3" />
    <Text style={styles.label}>Cuisine expertise</Text><View style={styles.wrap}>{cuisines.map(item => <Chip key={item} label={item} selected={selected.includes(item)} onPress={() => setSelected(current => current.includes(item) ? current.filter(value => value !== item) : [...current, item])} />)}</View>
    <Text style={styles.label}>Meals you cook</Text><View style={styles.wrap}>{(['Vegetarian', 'Non-vegetarian'] as const).map(item => <Chip key={item} label={item} selected={diets.includes(item)} onPress={() => setDiets(current => current.includes(item) ? current.filter(value => value !== item) : [...current, item])} />)}</View>
    <Field label="Your cooking story" value={bio} onChangeText={setBio} multiline placeholder="Your signature dishes and experience..." />
    <Text style={styles.small}>Demo applications stay pending. No documents are collected, and no verification takes place. Do not enter real personal information.</Text>
    {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}<Button label="Save demo application" onPress={submit} />
  </Page>;
}
