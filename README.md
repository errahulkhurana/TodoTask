# Todo App - React Native

A feature-rich Todo application built with React Native, Redux Toolkit, and AsyncStorage for persistent data storage.

## Tech Stack

- **React Native** - Mobile framework
- **Redux Toolkit** - State management
- **AsyncStorage** - Local persistence
- **react-native-progress** - Progress visualization
- **react-native-svg** - SVG support for progress bar
- **TypeScript** - Type safety

## Installation

1. Install dependencies:

```bash
npm install
```

2. Install iOS pods (macOS only):

```bash
cd ios && pod install && cd ..
```

## Running the App

### Android

```bash
npm run android
```

### iOS

```bash
npm run ios
```

## Troubleshooting

If you encounter issues:

1. **Clear cache**

```sh
npm start -- --reset-cache
```

2. **Clean build** (Android)

```sh
cd android && ./gradlew clean && cd ..
```

3. **Clean build** (iOS)

```sh
cd ios && xcodebuild clean && cd ..
```

For more help, see [React Native Troubleshooting](https://reactnative.dev/docs/troubleshooting).
