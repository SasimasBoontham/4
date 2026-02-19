import React, { createContext, useState, useCallback } from 'react';
import { mockUsers, mockGroups } from '../data/mock';

// Create App Context
export const AppContext = createContext();

export function AppContextProvider({ children }) {
  const [user, setUser] = useState(null);
  const [groups, setGroups] = useState(mockGroups);
  const [likedMessages, setLikedMessages] = useState([]);

  const handleLogin = useCallback((email, password) => {
    // Mock authentication
    const foundUser = mockUsers.find(u => u.email === email);
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    return false;
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
  }, []);

  const handleCreateGroup = useCallback((groupName, userId) => {
    const newGroup = {
      id: Date.now().toString(),
      name: groupName,
      createdBy: userId,
      members: [userId],
      messages: [],
    };
    setGroups(prev => [...prev, newGroup]);
    return newGroup;
  }, []);

  const handleJoinGroup = useCallback((groupId, userId) => {
    setGroups(prev =>
      prev.map(g =>
        g.id === groupId && !g.members.includes(userId)
          ? { ...g, members: [...g.members, userId] }
          : g
      )
    );
  }, []);

  const handleAddMessage = useCallback((groupId, message, userId) => {
    const newMessage = {
      id: Date.now().toString(),
      text: message,
      userId,
      timestamp: new Date(),
      liked: false,
    };
    setGroups(prev =>
      prev.map(g =>
        g.id === groupId
          ? { ...g, messages: [...g.messages, newMessage] }
          : g
      )
    );
    return newMessage;
  }, []);

  const handleLikeMessage = useCallback((messageId, groupId) => {
    setGroups(prev =>
      prev.map(g =>
        g.id === groupId
          ? {
              ...g,
              messages: g.messages.map(m =>
                m.id === messageId ? { ...m, liked: !m.liked } : m
              ),
            }
          : g
      )
    );

    // Add to liked messages
    setGroups(currentGroups => {
      const group = currentGroups.find(g => g.id === groupId);
      const message = group?.messages.find(m => m.id === messageId);
      if (message) {
        setLikedMessages(prev => {
          const isAlreadyLiked = prev.find(m => m.id === messageId);
          if (isAlreadyLiked) {
            return prev.filter(m => m.id !== messageId);
          } else {
            return [...prev, { ...message, groupId }];
          }
        });
      }
      return currentGroups;
    });
  }, []);

  const handleInviteMember = useCallback((groupId, newUserId) => {
    setGroups(prev =>
      prev.map(g =>
        g.id === groupId && !g.members.includes(newUserId)
          ? { ...g, members: [...g.members, newUserId] }
          : g
      )
    );
  }, []);

  const contextValue = {
    user,
    groups,
    likedMessages,
    handleLogin,
    handleLogout,
    handleCreateGroup,
    handleJoinGroup,
    handleAddMessage,
    handleLikeMessage,
    handleInviteMember,
  };

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}
