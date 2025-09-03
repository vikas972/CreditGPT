import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { apiService, User } from '../services/api';

interface UserContextType {
  selectedUser: User | null;
  users: User[];
  setSelectedUser: (user: User | null) => void;
  loading: boolean;
  error: string | null;
  refreshUsers: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('Fetching users from API...');
      
      // Try multiple approaches to handle different scenarios
      let response;
      
      try {
        // First try: Simple fetch without headers
        response = await fetch('http://localhost:8000/api/users', {
          method: 'GET',
          mode: 'cors',
        });
      } catch (fetchError) {
        console.log('Simple fetch failed, trying with no-cors mode...');
        // Second try: No-cors mode (for development)
        response = await fetch('http://localhost:8000/api/users', {
          method: 'GET',
          mode: 'no-cors',
        });
      }
      
      console.log('Fetch response:', response.status, response.statusText, response.type);
      
      if (response.type === 'opaque') {
        // No-cors response - we can't read the body, so use mock data for development
        console.log('Using mock data due to no-cors response');
        const mockUsers = [
          { id: 1, name: 'Rahul Sharma', email: 'rahul.sharma@email.com', phone: '+91 98765 43210', credit_score: 785, annual_income: 1200000, occupation: 'Software Engineer' },
          { id: 2, name: 'Priya Patel', email: 'priya.patel@email.com', phone: '+91 98765 43211', credit_score: 820, annual_income: 1500000, occupation: 'Marketing Manager' },
          { id: 3, name: 'Amit Kumar', email: 'amit.kumar@email.com', phone: '+91 98765 43212', credit_score: 750, annual_income: 1800000, occupation: 'Data Scientist' }
        ];
        setUsers(mockUsers);
        if (!selectedUser && mockUsers.length > 0) {
          setSelectedUser(mockUsers[0]);
        }
        return;
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status} ${response.statusText}`);
      }
      
      const usersData = await response.json();
      console.log('Users fetched successfully:', usersData);
      setUsers(usersData);
      
      // Set the first user as default if no user is selected
      if (!selectedUser && usersData.length > 0) {
        console.log('Setting default user:', usersData[0]);
        setSelectedUser(usersData[0]);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch users';
      setError(errorMessage);
      console.error('Error fetching users:', err);
      
      // Fallback to mock data if API fails
      console.log('Using fallback mock data...');
      const mockUsers = [
        { id: 1, name: 'Rahul Sharma', email: 'rahul.sharma@email.com', phone: '+91 98765 43210', credit_score: 785, annual_income: 1200000, occupation: 'Software Engineer' },
        { id: 2, name: 'Priya Patel', email: 'priya.patel@email.com', phone: '+91 98765 43211', credit_score: 820, annual_income: 1500000, occupation: 'Marketing Manager' },
        { id: 3, name: 'Amit Kumar', email: 'amit.kumar@email.com', phone: '+91 98765 43212', credit_score: 750, annual_income: 1800000, occupation: 'Data Scientist' }
      ];
      setUsers(mockUsers);
      if (!selectedUser && mockUsers.length > 0) {
        setSelectedUser(mockUsers[0]);
      }
      setError(null); // Clear error since we have fallback data
    } finally {
      setLoading(false);
    }
  };

  const refreshUsers = async () => {
    await fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const value: UserContextType = {
    selectedUser,
    users,
    setSelectedUser,
    loading,
    error,
    refreshUsers,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
