# WebServiceContacts

COMP3074 – Mobile Application Development I
Lab: Consuming an External Web Service with React Native

A React Native (Expo) contact list app that retrieves users from the JSONPlaceholder REST API, shows contact details, and opens the phone dialer from a contact's phone number.

## Features
- Fetches contacts from `GET https://jsonplaceholder.typicode.com/users` (no hard-coded data)
- Contact list rendered with `FlatList`
- Tap a contact to open the Details screen, which requests `GET /users/{id}` using a route parameter
- Displays the complete user record: id, username, email, phone, website, address (including geo) and company
- Tapping the phone number opens the Android dialer via `Linking` and the `tel:` scheme; failures show an alert instead of crashing
- Loading and error states, with a Retry button
- Navigation with React Navigation (native stack)

### Extension tasks implemented
- Search field that filters contacts by name
- Retry button on loading errors
- Reusable loading/error components (`StatusViews.js`)
- Email opens a mail app (`mailto:`)
- Website opens in a browser (`https://`)
- Location opens a map app (`geo:`)

## Project structure
```
WebServiceContacts/
├── App.js
├── index.js
├── app.json
├── package.json
└── src/
    ├── api/usersApi.js
    ├── components/
    │   ├── ContactRow.js
    │   ├── DetailRow.js
    │   └── StatusViews.js
    └── screens/
        ├── ContactListScreen.js
        └── ContactDetailsScreen.js
```

## How to run
Requires Node.js 20.19.4 or newer and an Android emulator (Android Studio, Device Manager).

```
npm install
npx expo install --fix
npx expo start --localhost
```
Start the emulator, then press `a` in the Expo terminal.

## Test results
Tested on the Android Emulator (Pixel 7, API 35) with Expo Go SDK 54.

| Test | Expected result | Result |
| --- | --- | --- |
| Launch | Application starts successfully on Android Emulator | Pass |
| Load contacts | Loading state, followed by JSONPlaceholder users | Pass |
| Contact names | Names are rendered by FlatList | Pass |
| Select contact | Details screen opens for the selected user ID | Pass |
| Complete data | ID, username, email, phone, website, address, geo and company displayed | Pass |
| Back navigation | Native stack Back returns to Contacts | Pass |
| Phone | Tapping phone requests the Android handler for the tel: URL | Pass (request handled without a crash) |
| Network error | Readable error shown rather than an unhandled crash | Pass |

## Key concepts
- `fetch` with async/await retrieves JSON from a REST service
- `useState` / `useEffect` hold remote data and loading/error state
- `FlatList` renders the collection with the API id as a stable key
- React Navigation passes `userId` as a route parameter
- `Linking.openURL('tel:...')` hands the number to the Android dialer

## References
- https://jsonplaceholder.typicode.com/users
- https://reactnative.dev/docs/network
- https://reactnative.dev/docs/linking
- https://reactnavigation.org/docs/getting-started/
