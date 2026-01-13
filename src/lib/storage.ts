export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  matricNumber: string;
  department: string;
  level: string;
  role: 'voter' | 'admin';
  hasVoted: boolean;
}

export interface Vote {
  oderId: string;
  candidateId: string;
  position: string;
  timestamp: number;
}

const USERS_KEY = 'sug_users';
const VOTES_KEY = 'sug_votes';
const CURRENT_USER_KEY = 'sug_current_user';

// Initialize with default admin user
const initializeStorage = () => {
  const users = getUsers();
  if (users.length === 0) {
    const adminUser: User = {
      id: 'admin-001',
      email: 'admin@university.edu',
      password: 'admin123',
      name: 'Electoral Committee',
      matricNumber: 'ADMIN/001',
      department: 'Administration',
      level: 'Staff',
      role: 'admin',
      hasVoted: false,
    };
    saveUsers([adminUser]);
  }
};

// Users
export const getUsers = (): User[] => {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveUsers = (users: User[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const findUserByEmail = (email: string): User | undefined => {
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
};

export const findUserByMatric = (matricNumber: string): User | undefined => {
  return getUsers().find(u => u.matricNumber.toLowerCase() === matricNumber.toLowerCase());
};

export const registerUser = (userData: Omit<User, 'id' | 'role' | 'hasVoted'>): User | { error: string } => {
  if (findUserByEmail(userData.email)) {
    return { error: 'Email already registered' };
  }
  if (findUserByMatric(userData.matricNumber)) {
    return { error: 'Matric number already registered' };
  }
  
  const newUser: User = {
    ...userData,
    id: `user-${Date.now()}`,
    role: 'voter',
    hasVoted: false,
  };
  
  const users = getUsers();
  users.push(newUser);
  saveUsers(users);
  return newUser;
};

export const authenticateUser = (email: string, password: string): User | { error: string } => {
  const user = findUserByEmail(email);
  if (!user) {
    return { error: 'User not found' };
  }
  if (user.password !== password) {
    return { error: 'Invalid password' };
  }
  return user;
};

// Current user session
export const getCurrentUser = (): User | null => {
  const data = localStorage.getItem(CURRENT_USER_KEY);
  if (!data) return null;
  const userId = JSON.parse(data);
  return getUsers().find(u => u.id === userId) || null;
};

export const setCurrentUser = (userId: string) => {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userId));
};

export const clearCurrentUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

// Votes
export const getVotes = (): Vote[] => {
  const data = localStorage.getItem(VOTES_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveVotes = (votes: Vote[]) => {
  localStorage.setItem(VOTES_KEY, JSON.stringify(votes));
};

export const submitVotes = (userId: string, selections: { candidateId: string; position: string }[]): boolean => {
  const users = getUsers();
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex === -1) return false;
  if (users[userIndex].hasVoted) return false;
  
  const newVotes: Vote[] = selections.map(s => ({
    oderId: userId,
    candidateId: s.candidateId,
    position: s.position,
    timestamp: Date.now(),
  }));
  
  const existingVotes = getVotes();
  saveVotes([...existingVotes, ...newVotes]);
  
  users[userIndex].hasVoted = true;
  saveUsers(users);
  
  return true;
};

export const getVotesByPosition = (positionId: string): Record<string, number> => {
  const votes = getVotes().filter(v => v.position === positionId);
  const counts: Record<string, number> = {};
  votes.forEach(v => {
    counts[v.candidateId] = (counts[v.candidateId] || 0) + 1;
  });
  return counts;
};

export const getTotalVotes = (): number => {
  const votes = getVotes();
  const uniqueVoters = new Set(votes.map(v => v.oderId));
  return uniqueVoters.size;
};

export const hasUserVoted = (userId: string): boolean => {
  const user = getUsers().find(u => u.id === userId);
  return user?.hasVoted || false;
};

// Initialize on load
initializeStorage();
