# HomeCookapp

Hearth is an in-progress Expo / React Native prototype for booking home cooks on Android and iPhone.

## Current status

Explore sample cooks, cuisine and dietary filters, profiles and recipes. Create a demo booking using an app recipe or your own instructions, then manage it from Bookings. In Cook space, try accepting a request for the sample cook Priya or filling in a cook application.

All profiles, verification flags, ratings, distances, and prices are sample data. There are no real accounts, cook verification, payments, or server-backed bookings. Requests, cook availability, and sample applications are stored locally on the device and can be lost when storage is cleared. Do not enter real personal information; local data is not encrypted by the app.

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

Requests for cooks other than Priya remain pending unless cancelled; only Priya has a demo cook-side account. Applications are saved as pending and cannot self-verify or be published.

Before a real launch, add authenticated server-backed accounts, admin verification, atomic scheduling, service areas, real ratings, food-safety and allergen safeguards, payments, notifications, and privacy/security review.