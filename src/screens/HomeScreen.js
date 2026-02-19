import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { AppContext } from '../context/AppContext';
import { mockUsers } from '../data/mock';

export default function HomeScreen({ navigation }) {
  const { user, groups, handleCreateGroup, handleJoinGroup } = useContext(AppContext);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [selectedInvite, setSelectedInvite] = useState('');

  const userGroups = groups.filter(g => g.members.includes(user?.id));
  const availableGroups = groups.filter(g => !g.members.includes(user?.id));

  const handleCreatePress = () => {
    if (!groupName.trim()) {
      Alert.alert('Error', 'Please enter a group name');
      return;
    }
    handleCreateGroup(groupName, user.id);
    setGroupName('');
    setShowCreateModal(false);
    Alert.alert('Success', `Group "${groupName}" created!`);
  };

  const handleJoinPress = (groupId) => {
    handleJoinGroup(groupId, user.id);
    Alert.alert('Success', 'You joined the group!');
    setShowJoinModal(false);
  };

  const renderGroupItem = ({ item }) => (
    <TouchableOpacity
      style={styles.groupCard}
      onPress={() =>
        navigation.navigate('GroupChat', { groupId: item.id, groupName: item.name })
      }
    >
      <View>
        <Text style={styles.groupName}>{item.name}</Text>
        <Text style={styles.groupInfo}>
          {item.members.length} member{item.members.length !== 1 ? 's' : ''} •{' '}
          {item.messages.length} message{item.messages.length !== 1 ? 's' : ''}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderAvailableGroup = ({ item }) => (
    <View style={styles.availableCard}>
      <View>
        <Text style={styles.groupName}>{item.name}</Text>
        <Text style={styles.groupInfo}>{item.members.length} members</Text>
      </View>
      <TouchableOpacity
        style={styles.joinButton}
        onPress={() => handleJoinPress(item.id)}
      >
        <Text style={styles.joinButtonText}>Join</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.createButton}
        onPress={() => setShowCreateModal(true)}
      >
        <Text style={styles.createButtonText}>+ Create Group</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Your Groups</Text>
      {userGroups.length > 0 ? (
        <FlatList
          data={userGroups}
          renderItem={renderGroupItem}
          keyExtractor={item => item.id}
          scrollEnabled={false}
        />
      ) : (
        <Text style={styles.emptyText}>No groups yet. Create one!</Text>
      )}

      {availableGroups.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>Available Groups</Text>
          <FlatList
            data={availableGroups}
            renderItem={renderAvailableGroup}
            keyExtractor={item => item.id}
            scrollEnabled={false}
          />
        </>
      )}

      {/* Create Group Modal */}
      <Modal visible={showCreateModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Create New Group</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Group name"
              value={groupName}
              onChangeText={setGroupName}
            />
            <TouchableOpacity style={styles.modalButton} onPress={handleCreatePress}>
              <Text style={styles.modalButtonText}>Create</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalCancelButton}
              onPress={() => {
                setShowCreateModal(false);
                setGroupName('');
              }}
            >
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  createButton: {
    backgroundColor: '#008B8B',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  createButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    marginTop: 16,
    color: '#333',
  },
  groupCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#008B8B',
  },
  groupName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  groupInfo: {
    fontSize: 14,
    color: '#666',
  },
  availableCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  joinButton: {
    backgroundColor: '#008B8B',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  joinButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  emptyText: {
    color: '#999',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 30,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    fontSize: 16,
  },
  modalButton: {
    backgroundColor: '#008B8B',
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalCancelButton: {
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  modalCancelText: {
    color: '#666',
    fontSize: 16,
    textAlign: 'center',
  },
});
