// Simple in-memory storage for demo purposes
const users = [
  { id: 1, fullName: 'Alice Client', email: 'alice@example.com', passwordHash: '$2a$10$abcdefghijklmnopqrstuv', role: 'CLIENT', hourlyRate: null, location: 'City A', bio: 'Client bio', profilePhoto: null, skills: [], portfolio: [], unavailableDates: [], createdAt: Date.now() },
  { id: 2, fullName: 'Bob Worker', email: 'bob@example.com', passwordHash: '$2a$10$abcdefghijklmnopqrstuv', role: 'WORKER', hourlyRate: 25.0, location: 'City B', bio: 'Worker bio', profilePhoto: null, skills: ['gardening'], portfolio: [], unavailableDates: [], createdAt: Date.now() }
];

const contracts = [
  { id: 1, clientId: 1, workerId: 2, hoursRequested: 4, description: 'Garden maintenance', status: 'ACCEPTED', price: 100.0, createdAt: Date.now() }
];

const favorites = [
  { userId: 1, workerId: 2 }
];

const messages = [
  { id: 1, contractId: 1, userId: 1, text: 'Hi Bob', createdAt: Date.now(), read: false },
  { id: 2, contractId: 1, userId: 2, text: 'Hi Alice', createdAt: Date.now(), read: true }
];

module.exports = { users, contracts, favorites, messages };