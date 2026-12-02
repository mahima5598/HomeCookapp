import assert from 'node:assert/strict';
import test from 'node:test';
import {
  bookingTotal, canTransition, cooks, filterCooks, initialData, isAppData,
  localDate, supportsRecipe, recipes, upcomingDates, validateBooking,
  type Booking, type Filters,
} from './domain.ts';

const filters: Filters = { query: '', diet: 'All', cuisine: 'All', sort: 'Recommended' };
const now = new Date(2026, 10, 19, 10);
const request: Omit<Booking, 'id' | 'total' | 'status'> = {
  cookId: 'priya', dish: recipes[0].name, recipeId: 'palak', instructions: '',
  diet: 'Vegetarian', date: localDate(now), time: '12:00', guests: 2,
  address: '12 Sample Street, Bengaluru', allergies: '', ingredients: 'Customer',
};

test('discovery combines cuisine, diet, text, availability, and sorting', () => {
  assert.deepEqual(filterCooks({ ...filters, cuisine: 'South Indian', diet: 'Non-vegetarian' }).map(c => c.id), ['arjun']);
  assert.deepEqual(filterCooks({ ...filters, query: '  ITALIAN ' }).map(c => c.id), ['sofia']);
  assert.equal(filterCooks({ ...filters, sort: 'Nearest' })[0].id, 'priya');
  assert.equal(filterCooks({ ...filters, sort: 'Price' }, false)[0].id, 'ananya');
  assert.equal(filterCooks({ ...filters, cuisine: 'Bengali', diet: 'Vegetarian', query: 'sofia' }).length, 0);
});

test('bookings validate compatibility, instructions, address, and group size', () => {
  assert.equal(validateBooking(request, cooks[0], [], true, now), null);
  assert.match(validateBooking({ ...request, diet: 'Non-vegetarian' }, cooks[0], [], true, now)!, /dietary/);
  assert.match(validateBooking({ ...request, recipeId: 'pasta' }, cooks[0], [], true, now)!, /compatible/);
  assert.match(validateBooking({ ...request, recipeId: undefined }, cooks[0], [], true, now)!, /instructions/);
  assert.equal(validateBooking({ ...request, recipeId: undefined, instructions: 'Please make a mild lentil curry.' }, cooks[0], [], true, now), null);
  assert.match(validateBooking({ ...request, guests: 13 }, cooks[0], [], true, now)!, /1 to 12/);
  assert.match(validateBooking({ ...request, address: '' }, cooks[0], [], true, now)!, /address/);
  assert.match(validateBooking(request, cooks[0], [], false, now)!, /not currently/);
});

test('past slots and occupied slots are rejected but cancellation frees a slot', () => {
  const existing: Booking = { ...request, id: 'one', total: 900, status: 'Requested' };
  assert.match(validateBooking({ ...request, time: '09:00' }, cooks[0], [], true, now)!, /passed/);
  assert.match(validateBooking({ ...request, date: '2026-11-30' }, cooks[0], [], true, now)!, /next 7 days/);
  for (const status of ['Requested', 'Accepted', 'Completed'] as const) {
    assert.match(validateBooking(request, cooks[0], [{ ...existing, status }], true, now)!, /booked/);
  }
  assert.equal(validateBooking(request, cooks[0], [{ ...existing, status: 'Cancelled' }], true, now), null);
});

test('local dates cross month boundaries and quotes use the displayed fixed two-hour visit', () => {
  assert.deepEqual(upcomingDates(new Date(2026, 11, 30)).slice(0, 4), ['2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02']);
  assert.equal(bookingTotal(cooks[0], 'Customer'), 900);
  assert.equal(bookingTotal(cooks[0], 'Cook'), 1250);
  assert.equal(supportsRecipe(cooks[0], recipes[1]), false);
});

test('only valid request lifecycle transitions are permitted', () => {
  assert.equal(canTransition('Requested', 'Accepted'), true);
  assert.equal(canTransition('Accepted', 'Completed'), true);
  assert.equal(canTransition('Requested', 'Cancelled'), true);
  assert.equal(canTransition('Completed', 'Accepted'), false);
  assert.equal(canTransition('Cancelled', 'Accepted'), false);
  assert.equal(canTransition('Requested', 'Completed'), false);
});

test('invalid saved data cannot silently enter the app', () => {
  assert.equal(isAppData(initialData), true);
  assert.equal(isAppData({ ...initialData, bookings: [{ ...request, id: 'one', total: 900, status: 'Requested' }] }), true);
  assert.equal(isAppData({ ...initialData, bookings: [{ id: 'broken' }] }), false);
  assert.equal(isAppData({ ...initialData, application: { status: 'Verified' } }), false);
  assert.equal(isAppData({ ...initialData, application: { name: 'Demo Cook', experience: '3', bio: 'Home cooking', diets: ['Vegetarian'], cuisines: ['Italian'], status: 'Pending review' } }), true);
});
