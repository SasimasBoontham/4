import React, { useContext } from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import GroupChatScreen from './src/screens/GroupChatScreen';
import CreateGroupScreen from './src/screens/CreateGroupScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import NotesScreen from './src/screens/NotesScreen';
import { AppContextProvider, AppContext } from './src/context/AppContext';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const ChatStack = createNativeStackNavigator();
const NoteStack = createNativeStackNavigator();

function ChatStackScreen() {
  return (
    <ChatStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#008B8B' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <ChatStack.Screen name="HomeTab" component={HomeScreen} options={{ title: 'Groups' }} />
      <ChatStack.Screen name="GroupChat" component={GroupChatScreen} />
      <ChatStack.Screen name="CreateGroup" component={CreateGroupScreen} options={{ title: 'Create Group' }} />
    </ChatStack.Navigator>
  );
}

function NoteStackScreen() {
  return (
    <NoteStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#008B8B' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <NoteStack.Screen name="NoteTab" component={CalendarScreen} options={{ title: 'Note' }} />
      <NoteStack.Screen name="NotesTab" component={NotesScreen} options={{ title: 'Notes' }} />
    </NoteStack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: '#f5f5f5' },
        tabBarActiveTintColor: '#008B8B',
        tabBarInactiveTintColor: '#999',
      }}
    >
      <Tab.Screen
        name="Chat"
        component={ChatStackScreen}
        options={{
          tabBarLabel: 'Chat',
        }}
      />
      <Tab.Screen
        name="Note"
        component={NoteStackScreen}
        options={{
          tabBarLabel: 'Note',
        }}
      />

      <Tab.Screen
        name="Calendar"
        component={CalendarScreen}
        options={{
          tabBarLabel: 'Calendar',
        }}
      />
    </Tab.Navigator>
  );
}

function RootNavigator() {
  const { user } = useContext(AppContext);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <Stack.Screen name="MainApp" component={MainTabs} />
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AppContextProvider>
      <RootNavigator />
    </AppContextProvider>
  );
}
