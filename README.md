# HomeCookapp

Hearth is an in-progress Expo / React Native prototype for booking home cooks on Android and iPhone.

## Current status

The project includes sample cooks and recipes, vegetarian/non-vegetarian and cuisine filtering, booking validation, local storage helpers, and focused domain tests. The visual interface is not implemented yet: running the app currently displays the Expo starter screen.

All profiles, verification flags, ratings, distances, and prices are sample data. There are no real accounts, cook verification, payments, or server-backed bookings. The storage helper is not yet connected to the interface.

## Run in VS Code

Install Node.js 22.18+ and open this repository's folder in VS Code. In the terminal:

```sh
npm ci
npm run web
```

For a phone preview, run `npm start` and scan the QR code using an Expo Go client compatible with Expo SDK 58. Your phone must be able to reach the development machine.

## Checks

```sh
npm test
npm run typecheck
```

Next implementation work is the customer discovery and booking interface, recipe screens, and cook-side application and request management.