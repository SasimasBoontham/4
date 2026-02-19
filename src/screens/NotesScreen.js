import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { AppContext } from '../context/AppContext';
import { mockUsers } from '../data/mock';

export default function NotesScreen() {
  const { groups, likedMessages } = useContext(AppContext);

  // Sort liked messages by timestamp (newest first)
  const sortedMessages = [...likedMessages].sort(
    (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
  );

  const renderMessage = ({ item }) => {
    const sender = mockUsers.find(u => u.id === item.userId);
    const group = groups.find(g => g.id === item.groupId);

    return (
      <View style={styles.noteCard}>
        <View style={styles.noteHeader}>
          <View>
            <Text style={styles.senderName}>{sender?.name || 'Unknown'}</Text>
            <Text style={styles.groupName}>{group?.name || 'Group'}</Text>
          </View>
          <Text style={styles.likeIcon}>❤️</Text>
        </View>

        <Text style={styles.noteText}>{item.text}</Text>

        <View style={styles.noteFooter}>
          <Text style={styles.timestamp}>
            {new Date(item.timestamp).toLocaleString()}
          </Text>
        </View>
      </View>
    );
  };

  if (likedMessages.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>📝</Text>
        <Text style={styles.emptyTitle}>No Notes Yet</Text>
        <Text style={styles.emptyText}>
          Your liked messages will appear here as notes
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📝 All Liked Messages</Text>
        <Text style={styles.headerSubtitle}>
          {likedMessages.length} liked message{likedMessages.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <FlatList
        data={sortedMessages}
        renderItem={renderMessage}
        keyExtractor={(item, index) => item.id + index}
        contentContainerStyle={styles.listContent}
        scrollEnabled={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  header: {
    backgroundColor: '#008B8B',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  listContent: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  noteCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF69B4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  senderName: {
    fontSize: 15,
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
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  likeIcon: {
    fontSize: 20,
  },
  noteText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 12,
    lineHeight: 24,
  },
  noteFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingTop: 8,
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
