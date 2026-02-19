// Mock Users
export const mockUsers = [
  { id: '1', name: 'Siri', email: 'siri@example.com', password: 'password' },
  { id: '2', name: 'John', email: 'john@example.com', password: 'password' },
  { id: '3', name: 'Jane', email: 'jane@example.com', password: 'password' },
  { id: '4', name: 'Mike', email: 'mike@example.com', password: 'password' },
  { id: '5', name: 'Sarah', email: 'sarah@example.com', password: 'password' },
];

// Mock Groups (invite-only)
export const mockGroups = [
  {
    id: '1',
    name: 'Design Team',
    createdBy: '1',
    members: ['1', '2', '3'],
    messages: [
      {
        id: 'm1',
        text: 'Hey team! How is the project going?',
        userId: '1',
        timestamp: new Date(2026, 1, 12, 9, 30),
        liked: false,
      },
      {
        id: 'm2',
        text: 'Going great! Just finished the mockups',
        userId: '2',
        timestamp: new Date(2026, 1, 12, 10, 15),
        liked: false,
      },
      {
        id: 'm3',
        text: 'Nice! Can we review them in the next meeting?',
        userId: '1',
        timestamp: new Date(2026, 1, 12, 10, 45),
        liked: false,
      },
    ],
  },
  {
    id: '2',
    name: 'Marketing',
    createdBy: '2',
    members: ['2', '4', '5'],
    messages: [
      {
        id: 'm4',
        text: 'New campaign is ready to launch!',
        userId: '2',
        timestamp: new Date(2026, 1, 11, 14, 20),
        liked: false,
      },
      {
        id: 'm5',
        text: 'Great work everyone!',
        userId: '4',
        timestamp: new Date(2026, 1, 11, 15, 0),
        liked: false,
      },
    ],
  },
  {
    id: '3',
    name: 'Dev Team',
    createdBy: '3',
    members: ['3', '1'],
    messages: [
      {
        id: 'm6',
        text: 'Code review is pending',
        userId: '3',
        timestamp: new Date(2026, 1, 10, 11, 30),
        liked: false,
      },
    ],
  },
];
