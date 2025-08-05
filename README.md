# Hudson Recreational Center App

A React Native mobile application for managing recreational center facilities, reservations, and user check-ins.

## Features

- **User Authentication**: Login and registration system with JWT tokens
- **Facility Reservations**: Book basketball courts, tennis courts, gym equipment, and pool
- **Interactive UI**: Modern, responsive design with smooth animations
- **User Profile**: Check-in history, barcode display, and fitness tracking
- **Real-time Updates**: Live reservation status and facility availability
- **Social Login**: Google, Facebook, and Apple sign-in options

## Screenshots

- **Home Screen**: Beautiful login interface with social login options
- **Explore Screen**: Facility categories, date/time picker, and reservation system
- **Search Screen**: 360° gym view with interactive equipment
- **User Profile**: Check-in history, barcode, and fitness stats

## Tech Stack

### Frontend
- React Native 0.79.5
- Expo Router 5.1.3
- Redux Toolkit for state management
- React Native Elements UI library
- TypeScript for type safety

### Backend
- Node.js with Express
- JWT for authentication
- bcrypt for password hashing
- CORS enabled for cross-origin requests

## Installation

### Prerequisites
- Node.js (v16 or higher)
- Expo CLI
- iOS Simulator or Android Emulator (optional)

### Frontend Setup

1. Navigate to the project directory:
```bash
cd rec1
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm start
# or
yarn start
```

4. Run on your preferred platform:
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

### Backend Setup

1. Install server dependencies:
```bash
# Copy server package.json
cp server-package.json package.json

# Install dependencies
npm install
```

2. Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000`

## Usage

### Authentication
1. Open the app and enter your email and password
2. Click "LOGIN" to authenticate
3. For new users, click "Sign Up" to create an account
4. Use social login options for quick access

### Making Reservations
1. Navigate to the "Explore" tab
2. Select a facility category (Basketball, Tennis, Gym, Pool)
3. Choose a date from the calendar
4. Select a time slot
5. Click "Make a reservation" to confirm

### User Profile
1. Go to the "User" tab to view your profile
2. Tap the barcode to show/hide your membership code
3. View your check-in history and fitness stats
4. Use the "Check In Today" button to log your visit

## API Endpoints

### Authentication
- `POST /register` - User registration
- `POST /login` - User login

### Reservations
- `POST /reservations` - Create new reservation
- `GET /reservations/:userId` - Get user reservations

### Facilities
- `GET /facilities` - Get available facilities

## Project Structure

```
rec1/
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── index.tsx      # Home/Login screen
│   │   ├── explore.tsx    # Facility reservations
│   │   ├── search.tsx     # Gym equipment view
│   │   └── user.tsx       # User profile
│   └── _layout.tsx        # Root layout
├── components/            # Reusable components
│   ├── Login.tsx         # Login modal
│   ├── WelcomeBack.tsx   # Welcome screen
│   └── ...
├── redux/                # State management
│   ├── slices/           # Redux slices
│   └── store.tsx         # Redux store
├── assets/               # Images and fonts
├── server.js             # Backend server
└── package.json          # Dependencies
```

## Customization

### Styling
- Colors are defined in `constants/Colors.ts`
- Component styles are in individual StyleSheet objects
- Theme can be customized in the ThemeProvider

### Adding New Features
1. Create new screens in `app/` directory
2. Add Redux actions in `redux/slices/`
3. Update navigation in `app/(tabs)/_layout.tsx`
4. Add API endpoints in `server.js`

## Troubleshooting

### Common Issues

1. **Metro bundler issues**: Clear cache with `npx expo start --clear`
2. **Dependencies not found**: Run `npm install` or `yarn install`
3. **Server connection errors**: Ensure backend is running on port 3000
4. **iOS build issues**: Use `npx expo run:ios` for native builds

### Development Tips

- Use Expo Go app for quick testing on physical devices
- Enable hot reload for faster development
- Check Expo logs for detailed error messages
- Use React Native Debugger for debugging

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository or contact the development team.
