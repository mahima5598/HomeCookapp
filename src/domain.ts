export type Diet = 'Vegetarian' | 'Non-vegetarian';
export type Cuisine = 'North Indian' | 'South Indian' | 'Italian' | 'Thai' | 'Bengali' | 'Mediterranean';
export type BookingStatus = 'Requested' | 'Accepted' | 'Completed' | 'Cancelled';

export interface Cook {
  id: string;
  name: string;
  initials: string;
  color: string;
  cuisines: Cuisine[];
  diets: Diet[];
  rating: number;
  reviews: number;
  distance: number;
  hourlyRate: number;
  experience: number;
  bio: string;
  specialty: string;
  verified: boolean;
}

export interface Recipe {
  id: string;
  name: string;
  cuisine: Cuisine;
  diet: Diet;
  minutes: number;
  description: string;
  ingredients: string[];
  steps: string[];
  art: 'curry' | 'salad' | 'pasta';
}

export interface Booking {
  id: string;
  cookId: string;
  dish: string;
  instructions: string;
  recipeId?: string;
  diet: Diet;
  date: string;
  time: string;
  guests: number;
  address: string;
  allergies: string;
  ingredients: 'Customer' | 'Cook';
  total: number;
  status: BookingStatus;
}

export interface CookApplication {
  name: string;
  experience: string;
  cuisines: Cuisine[];
  diets: Diet[];
  bio: string;
  status: 'Pending review';
}

export interface AppData {
  bookings: Booking[];
  cookAvailable: boolean;
  application: CookApplication | null;
}

export interface Filters {
  query: string;
  diet: Diet | 'All';
  cuisine: Cuisine | 'All';
  sort: 'Recommended' | 'Nearest' | 'Price';
}

export const cuisines: Cuisine[] = ['North Indian', 'South Indian', 'Italian', 'Thai', 'Bengali', 'Mediterranean'];
export const times = ['09:00', '12:00', '16:00', '19:00'];
export const initialData: AppData = { bookings: [], cookAvailable: true, application: null };
export const demoCookId = 'priya';
export const currency = (amount: number) => `Rs. ${amount.toLocaleString('en-IN')}`;

export const cooks: Cook[] = [
  {
    id: 'priya', name: 'Priya Sharma', initials: 'PS', color: '#E8DCCB',
    cuisines: ['North Indian', 'South Indian'], diets: ['Vegetarian'],
    rating: 4.9, reviews: 128, distance: 1.2, hourlyRate: 450, experience: 8,
    bio: 'Comfort food, just like home. I bring eight years of family cooking to your kitchen, with a special love for seasonal vegetables and slow-cooked dals.',
    specialty: 'A little taste of home', verified: true,
  },
  {
    id: 'arjun', name: 'Arjun Nair', initials: 'AN', color: '#D6E4DB',
    cuisines: ['South Indian', 'Thai'], diets: ['Vegetarian', 'Non-vegetarian'],
    rating: 4.8, reviews: 96, distance: 2.4, hourlyRate: 550, experience: 6,
    bio: 'From Kerala-style curries to fragrant Thai bowls, I make fresh, generous meals and leave your kitchen as tidy as I found it.',
    specialty: 'Coastal flavours, fresh daily', verified: true,
  },
  {
    id: 'sofia', name: 'Sofia Fernandes', initials: 'SF', color: '#F1DCCF',
    cuisines: ['Italian', 'Mediterranean'], diets: ['Vegetarian', 'Non-vegetarian'],
    rating: 4.9, reviews: 84, distance: 3.1, hourlyRate: 650, experience: 10,
    bio: 'Handmade pasta, colourful salads, and the joy of a shared table. My cooking celebrates simple ingredients and Mediterranean traditions.',
    specialty: 'Made slowly. Shared happily.', verified: true,
  },
  {
    id: 'ananya', name: 'Ananya Sen', initials: 'AS', color: '#E5DEEC',
    cuisines: ['Bengali', 'North Indian'], diets: ['Vegetarian', 'Non-vegetarian'],
    rating: 4.7, reviews: 62, distance: 1.8, hourlyRate: 500, experience: 5,
    bio: 'Traditional Bengali recipes and everyday North Indian favourites, thoughtfully adapted to your taste and the ingredients in your pantry.',
    specialty: 'Tradition in every spoonful', verified: true,
  },
];

export const recipes: Recipe[] = [
  {
    id: 'palak', name: 'Palak paneer & jeera rice', cuisine: 'North Indian', diet: 'Vegetarian',
    minutes: 45, description: 'Soft paneer in a silky spinach sauce, with fragrant cumin rice.',
    ingredients: ['Paneer', 'Spinach', 'Basmati rice', 'Cumin', 'Onion', 'Tomato', 'Ginger', 'Garlic'],
    steps: ['Blanch spinach and blend into a smooth puree.', 'Saute onion, ginger, garlic, and tomato with spices.', 'Fold in spinach and paneer; simmer gently.', 'Cook basmati rice with toasted cumin and serve.'],
    art: 'curry',
  },
  {
    id: 'pasta', name: 'Garden pesto pasta', cuisine: 'Italian', diet: 'Vegetarian',
    minutes: 35, description: 'Basil pesto, cherry tomatoes, and a generous handful of greens.',
    ingredients: ['Pasta', 'Basil', 'Pine nuts', 'Parmesan', 'Cherry tomatoes', 'Olive oil'],
    steps: ['Blend basil, pine nuts, parmesan, and olive oil.', 'Boil pasta until al dente; reserve some pasta water.', 'Toss pasta with pesto, tomatoes, and a splash of pasta water.'],
    art: 'pasta',
  },
  {
    id: 'thai', name: 'Thai coconut chicken', cuisine: 'Thai', diet: 'Non-vegetarian',
    minutes: 50, description: 'A warming coconut curry with tender chicken and fresh vegetables.',
    ingredients: ['Chicken', 'Coconut milk', 'Thai curry paste', 'Bell pepper', 'Basil', 'Jasmine rice'],
    steps: ['Saute curry paste until fragrant.', 'Add chicken and cook through with coconut milk and vegetables.', 'Check chicken is fully cooked; finish with basil and serve with rice.'],
    art: 'curry',
  },
  {
    id: 'bowl', name: 'Mediterranean harvest bowl', cuisine: 'Mediterranean', diet: 'Vegetarian',
    minutes: 30, description: 'Roasted chickpeas, crunchy vegetables, and a lemon-tahini dressing.',
    ingredients: ['Chickpeas', 'Cucumber', 'Tomato', 'Quinoa', 'Tahini', 'Lemon'],
    steps: ['Cook quinoa and roast chickpeas until golden.', 'Chop cucumber and tomato.', 'Whisk tahini with lemon and water, then assemble the bowls.'],
    art: 'salad',
  },
];

export function filterCooks(filters: Filters, available = true): Cook[] {
  const query = filters.query.trim().toLowerCase();
  return cooks.filter(cook =>
    cook.verified && (cook.id !== demoCookId || available) &&
    (filters.diet === 'All' || cook.diets.includes(filters.diet)) &&
    (filters.cuisine === 'All' || cook.cuisines.includes(filters.cuisine)) &&
    `${cook.name} ${cook.cuisines.join(' ')} ${cook.specialty}`.toLowerCase().includes(query)
  ).sort((a, b) => filters.sort === 'Nearest' ? a.distance - b.distance :
    filters.sort === 'Price' ? a.hourlyRate - b.hourlyRate : b.rating - a.rating || b.reviews - a.reviews);
}

export function localDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function upcomingDates(now = new Date()): string[] {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + index);
    return localDate(date);
  });
}

export function dateLabel(date: string): string {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
}

export function supportsRecipe(cook: Cook, recipe: Recipe): boolean {
  return cook.cuisines.includes(recipe.cuisine) && cook.diets.includes(recipe.diet);
}

export function bookingTotal(cook: Cook, ingredients: Booking['ingredients']): number {
  return cook.hourlyRate * 2 + (ingredients === 'Cook' ? 350 : 0);
}

export function isSlotTaken(bookings: Booking[], cookId: string, date: string, time: string): boolean {
  return bookings.some(booking => booking.cookId === cookId && booking.date === date &&
    booking.time === time && booking.status !== 'Cancelled');
}

export function validateBooking(
  booking: Omit<Booking, 'id' | 'total' | 'status'>,
  cook: Cook,
  bookings: Booking[],
  available: boolean,
  now = new Date(),
): string | null {
  if (!cook.verified || (cook.id === demoCookId && !available)) return 'This cook is not currently accepting bookings.';
  if (!cook.diets.includes(booking.diet)) return 'Choose a dietary preference this cook supports.';
  if (!booking.dish.trim()) return 'Tell your cook what you would like to eat.';
  if (!booking.recipeId && booking.instructions.trim().length < 10) return 'Add your recipe or cooking instructions (at least 10 characters).';
  if (booking.recipeId) {
    const recipe = recipes.find(item => item.id === booking.recipeId);
    if (!recipe || !supportsRecipe(cook, recipe) || recipe.diet !== booking.diet) return 'Choose a compatible recipe for this cook.';
  }
  if (!Number.isInteger(booking.guests) || booking.guests < 1 || booking.guests > 12) return 'Bookings support 1 to 12 guests.';
  if (booking.address.trim().length < 10) return 'Enter a complete home address (at least 10 characters).';
  if (!upcomingDates(now).includes(booking.date) || !times.includes(booking.time)) return 'Choose an available date and time in the next 7 days.';
  if (new Date(`${booking.date}T${booking.time}:00`).getTime() <= now.getTime()) return 'That time has passed. Please choose a later slot.';
  if (isSlotTaken(bookings, cook.id, booking.date, booking.time)) return 'This slot has just been booked. Please choose another time.';
  return null;
}

export function canTransition(from: BookingStatus, to: BookingStatus): boolean {
  return (from === 'Requested' && (to === 'Accepted' || to === 'Cancelled')) ||
    (from === 'Accepted' && (to === 'Completed' || to === 'Cancelled'));
}

const isString = (value: unknown): value is string => typeof value === 'string';
const isDiet = (value: unknown): value is Diet => value === 'Vegetarian' || value === 'Non-vegetarian';
const isCuisine = (value: unknown): value is Cuisine => cuisines.some(cuisine => cuisine === value);
const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

export function isAppData(value: unknown): value is AppData {
  if (!isRecord(value) || typeof value.cookAvailable !== 'boolean' || !Array.isArray(value.bookings)) return false;
  const validBookings = value.bookings.every(item =>
    isRecord(item) && ['id', 'cookId', 'dish', 'instructions', 'date', 'time', 'address', 'allergies'].every(key => isString(item[key])) &&
    cooks.some(cook => cook.id === item.cookId) && isDiet(item.diet) &&
    (item.recipeId === undefined || recipes.some(recipe => recipe.id === item.recipeId)) &&
    typeof item.guests === 'number' && Number.isInteger(item.guests) && item.guests >= 1 && item.guests <= 12 &&
    typeof item.total === 'number' && Number.isFinite(item.total) && item.total >= 0 &&
    (item.ingredients === 'Customer' || item.ingredients === 'Cook') &&
    ['Requested', 'Accepted', 'Completed', 'Cancelled'].includes(String(item.status)) &&
    /^\d{4}-\d{2}-\d{2}$/.test(String(item.date)) && times.includes(String(item.time))
  );
  const application = value.application;
  return validBookings && (application === null || (
    isRecord(application) && isString(application.name) && isString(application.experience) &&
    isString(application.bio) && application.status === 'Pending review' &&
    Array.isArray(application.cuisines) && application.cuisines.length > 0 && application.cuisines.every(isCuisine) &&
    Array.isArray(application.diets) && application.diets.length > 0 && application.diets.every(isDiet)
  ));
}
