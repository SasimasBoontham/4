import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Alert,
  Modal,
} from 'react-native';
import { AppContext } from '../context/AppContext';
import { mockUsers } from '../data/mock';

const MessageItem = ({ message, currentUserId, onLike, userName, onInvite, groupMembers, allUsers }) => {
  const isCurrentUser = message.userId === currentUserId;
  const [showOptions, setShowOptions] = useState(false);

  return (
    <View style={[styles.messageContainer, isCurrentUser && styles.ownMessage]}>
      <TouchableOpacity
        style={styles.messageContent}
        onLongPress={() => setShowOptions(true)}
      >
        <Text style={styles.senderName}>{userName}</Text>
        <Text style={styles.messageText}>{message.text}</Text>
        <Text style={styles.timestamp}>
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.likeButton, message.liked && styles.likeButtonActive]}
        onPress={() => onLike(message.id)}
      >
        <Text style={styles.likeText}>{message.liked ? '❤️' : '🤍'}</Text>
      </TouchableOpacity>

      {/* Message Options Modal */}
      <Modal visible={showOptions} animationType="fade" transparent>
        <TouchableOpacity
          style={styles.optionsOverlay}
          onPress={() => setShowOptions(false)}
        >
          <View style={styles.optionsMenu}>
            <TouchableOpacity onPress={() => {
              onLike(message.id);
              setShowOptions(false);
            }}>
              <Text style={styles.optionText}>
                {message.liked ? 'Unlike' : 'Like'}
              </Text>
            </TouchableOpacity>
            {isCurrentUser && (
              <>
                <View style={styles.optionDivider} />
                <TouchableOpacity onPress={() => {
                  Alert.alert('Info', 'Delete not implemented');
                  setShowOptions(false);
                }}>
                  <Text style={[styles.optionText, styles.deleteOption]}>Delete</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default function GroupChatScreen({ route, navigation }) {
  const { groupId, groupName } = route.params;
  const { user, groups, handleAddMessage, handleLikeMessage, handleInviteMember } =
    useContext(AppContext);
  const [messageText, setMessageText] = useState('');
  const [showInviteModal, setShowInviteModal] = useState(false);

  const group = groups.find(g => g.id === groupId);

  if (!group) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Group not found</Text>
      </View>
    );
  }

  const groupMembers = group.members;
  const nonMembers = mockUsers.filter(u => !groupMembers.includes(u.id));

  const handleSendMessage = () => {
    if (messageText.trim()) {
      handleAddMessage(groupId, messageText, user.id);
      setMessageText('');
    }
  };

  const handleInvite = (newUserId) => {
    handleInviteMember(groupId, newUserId);
    Alert.alert('Success', 'Member invited!');
  };

  const renderMessage = ({ item }) => {
    const sender = mockUsers.find(u => u.id === item.userId);
    return (
      <MessageItem
        message={item}
        currentUserId={user.id}
        onLike={() => handleLikeMessage(item.id, groupId)}
        userName={sender?.name || 'Unknown'}
        groupMembers={groupMembers}
        allUsers={mockUsers}
      />
    );
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{groupName}</Text>
        {group.createdBy === user.id && (
          <TouchableOpacity
            style={styles.inviteButton}
            onPress={() => setShowInviteModal(true)}
          >
            <Text style={styles.inviteButtonText}>+</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={group.messages}
        renderItem={renderMessage}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.messagesList}
        inverted
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          value={messageText}
          onChangeText={setMessageText}
          multiline
        />
        <TouchableOpacity
          style={[styles.sendButton, !messageText.trim() && styles.sendButtonDisabled]}
          onPress={handleSendMessage}
          disabled={!messageText.trim()}
        >
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>

      {/* Invite Modal */}
      <Modal visible={showInviteModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.inviteModalContent}>
            <Text style={styles.inviteModalTitle}>Invite Members</Text>
            <Text style={styles.inviteModalSubtitle}>
              Select members to invite (creator only)
            </Text>

            <FlatList
              data={nonMembers}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.userCard}
                  onPress={() => {
                    handleInvite(item.id);
                    setShowInviteModal(false);
                  }}
                >
                  <Text style={styles.userName}>{item.name}</Text>
                  <Text style={styles.userEmail}>{item.email}</Text>
                </TouchableOpacity>
              )}
              keyExtractor={item => item.id}
              scrollEnabled={nonMembers.length > 3}
            />

            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setShowInviteModal(false)}
            >
              <Text style={styles.modalCloseText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  header: {
    backgroundColor: '#008B8B',
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  inviteButton: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inviteButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  messagesList: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-end',
  },
  ownMessage: {
    justifyContent: 'flex-end',
  },
  messageContent: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    maxWidth: '75%',
  },
  senderName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#008B8B',
    marginBottom: 4,
  },
  messageText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
  },
  likeButton: {
    marginLeft: 8,
    paddingHorizontal: 8,
  },
  likeButtonActive: {
    opacity: 1,
  },
  likeText: {
    fontSize: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    maxHeight: 100,
  },
  sendButton: {
    marginLeft: 8,
    backgroundColor: '#008B8B',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 20,
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  errorText: {
    fontSize: 16,
    color: '#e74c3c',
    textAlign: 'center',
    marginTop: 20,
  },
  optionsOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionsMenu: {
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    minWidth: 150,
  },
  optionText: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  deleteOption: {
    color: '#e74c3c',
  },
  optionDivider: {
    height: 1,
    backgroundColor: '#e0e0e0',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  inviteModalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
  },
  inviteModalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  inviteModalSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  userCard: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  modalCloseButton: {
    backgroundColor: '#008B8B',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  modalCloseText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
