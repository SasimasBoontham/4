# Group Chat App 💬

A React Native group chat application with likes, note, and notes features. Built with Expo for iOS/Android deployment.

## Features ✨

- **Authentication**: Email/password login (mock auth)
- **Group Management**: Create and join invite-only groups
- **Group Chat**: Real-time messaging within groups
- **Message Likes**: Like messages to save them
- **Note View**: See liked messages grouped by date
- **Notes View**: View all liked messages as notes
- **Invite System**: Group creators can invite members to their groups

## Project Structure 📁

```
├── App.js                          # Main app with navigation and context
├── package.json                    # Dependencies
├── babel.config.js                # Babel configuration
├── src/
│   ├── data/
│   │   └── mock.js                # Mock users and groups
│   └── screens/
│       ├── LoginScreen.js          # Login screen
│       ├── HomeScreen.js           # Groups list & create/join
│       ├── GroupChatScreen.js      # Chat with like feature
│       ├── CreateGroupScreen.js    # Create group form
│       ├── CalendarScreen.js       # Liked messages by date
│       └── NotesScreen.js          # All liked messages
└── README.md                       # This file
```

## Setup & Installation 🚀

### Prerequisites

- Node.js 16+ (https://nodejs.org/)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (for macOS): Xcode command line tools

### Steps

1. **Navigate to the project folder:**
   ```bash
   cd /Users/sasimas/Documents/4
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

3. **Start the Expo development server:**
   ```bash
   npm start
   ```
   or
   ```bash
   expo start
   ```

4. **Run on iOS Simulator (macOS):**
   - Press `i` in the terminal after `npm start`
   - The Expo app will open in the iOS simulator
   - Alternatively, run: `npm run ios`

5. **Run on Android Emulator:**
   ```bash
   npm run android
   ```

6. **Run on Web (for testing):**
   ```bash
   npm run web
   ```

## Login Credentials 🔐

The app uses mock authentication. Try any of these:

- **Email**: `siri@example.com` | **Password**: `password`
- **Email**: `john@example.com` | **Password**: `password`
- **Email**: `jane@example.com` | **Password**: `password`
- **Email**: `mike@example.com` | **Password**: `password`
- **Email**: `sarah@example.com` | **Password**: `password`

## How to Use 📱

### 1. Login
- Enter email and password on the login screen
- Click "Login" to proceed

### 2. Groups
- **Create Group**: Click "+ Create Group" on the home screen
- **Join Group**: Available groups appear below your groups
- **Groups are invite-only**: Only the creator can add new members

### 3. Chat
- Select a group to view messages
- Type and send messages
- Long-press a message for options
- Click the ❤️ icon to like a message
- Liked messages are saved to Note & Notes

### 4. Note
- View liked messages grouped by date
- Newest dates appear first
- Each message shows sender name and group

### 5. Notes
- View all liked messages in a list format
- Sorted by date (newest first)
- Shows full timestamp and group information

## Technologies Used 🛠️

- **React Native** - Mobile app framework
- **Expo** - Quick development and deployment
- **React Navigation** - Navigation between screens
- **React Context API** - State management

## Mock Data 📊

The app comes with:
- 5 mock users
- 3 pre-created groups with members
- Sample messages in each group
- All stored in `src/data/mock.js`

## Notes 📝

- This is a prototype with **mock data** (no real database)
- State is reset on app restart
- All liked messages are stored in app memory only
- Created for demo/testing purposes

## Troubleshooting 🔧

### Issue: Dependencies not installing
```bash
# Clear npm cache and try again
npm cache clean --force
npm install
```

### Issue: iOS Simulator not launching
```bash
# Make sure Xcode command line tools are installed
xcode-select --install

# Then try
npm run ios
```

### Issue: Port 8081 already in use
```bash
# Kill the process using the port
lsof -i :8081
kill -9 <PID>

# Then restart
npm start
```

## Future Enhancements 🚀

- Real database integration (Firebase/MongoDB)
- User authentication with backend
- Push notifications
- Message persistence
- User profiles and avatars
- Real-time synchronization
- Message search and filtering
- Group settings and permissions

## License

MIT - Feel free to use this as a starting point for your own project!

---

**Created**: February 2026  
**Framework**: React Native + Expo
