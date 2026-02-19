import React, { useContext, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SectionList,
} from 'react-native';
import { AppContext } from '../context/AppContext';
import { mockUsers } from '../data/mock';

export default function CalendarScreen({ navigation }) {
  const { groups, likedMessages } = useContext(AppContext);

  // Group liked messages by date
  const groupedByDate = useMemo(() => {
    const grouped = {};
    likedMessages.forEach(msg => {
      const dateKey = new Date(msg.timestamp).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });

      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }
      grouped[dateKey].push(msg);
    });

    // Convert to array and sort by date (newest first)
    return Object.entries(grouped)
      .sort((a, b) => new Date(b[0]) - new Date(a[0]))
      .map(([date, messages]) => ({
        title: date,
        data: messages,
      }));
  }, [likedMessages]);

  const renderMessage = ({ item }) => {
    const sender = mockUsers.find(u => u.id === item.userId);
    const group = groups.find(g => g.id === item.groupId);

    return (
      <TouchableOpacity
        style={styles.messageCard}
        onPress={() =>
          navigation.navigate('NotesTab', { messageId: item.id })
        }
      >
        <View style={styles.messageHeader}>
          <Text style={styles.senderName}>{sender?.name || 'Unknown'}</Text>
          <Text style={styles.groupName}>{group?.name || 'Group'}</Text>
        </View>
        <Text style={styles.messageText}>{item.text}</Text>
        <Text style={styles.timestamp}>
          {new Date(item.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.dateHeader}>
      <Text style={styles.dateTitle}>📅 {title}</Text>
    </View>
  );

  if (likedMessages.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>❤️</Text>
        <Text style={styles.emptyTitle}>No Liked Messages Yet</Text>
        <Text style={styles.emptyText}>
          Like messages in chat to see them here in note view
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <SectionList
        sections={groupedByDate}
        keyExtractor={(item, index) => item.id + index}
        renderItem={renderMessage}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  listContent: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  dateHeader: {
    marginTop: 20,
    marginBottom: 12,
  },
  dateTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#008B8B',
  },
  messageCard: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FF69B4',
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  senderName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  groupName: {
    fontSize: 12,
    color: '#008B8B',
    backgroundColor: '#e8f4f4',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  messageText: {
    fontSize: 15,
    color: '#333',
    marginBottom: 6,
    lineHeight: 20,
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});
