import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useUser } from '../contexts/UserContext';
import { User } from '../services/api';

interface UserSelectorProps {
  className?: string;
}

const UserSelector: React.FC<UserSelectorProps> = ({ className }) => {
  const { selectedUser, users, setSelectedUser, loading, error } = useUser();
  
  console.log('UserSelector - selectedUser:', selectedUser);
  console.log('UserSelector - users:', users);
  console.log('UserSelector - loading:', loading);
  console.log('UserSelector - error:', error);

  const handleUserChange = (userId: string) => {
    const user = users.find(u => u.id.toString() === userId);
    if (user) {
      setSelectedUser(user);
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getCreditScoreColor = (score: number) => {
    if (score >= 800) return 'bg-green-100 text-green-800';
    if (score >= 750) return 'bg-blue-100 text-blue-800';
    if (score >= 700) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  if (loading) {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse"></div>
        <div className="w-32 h-4 bg-gray-200 rounded animate-pulse"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        <div className="text-red-500 text-sm">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <Avatar className="w-8 h-8">
        <AvatarFallback className="text-xs font-medium">
          {selectedUser ? getInitials(selectedUser.name) : 'U'}
        </AvatarFallback>
      </Avatar>
      
      <Select
        value={selectedUser?.id.toString() || ''}
        onValueChange={handleUserChange}
      >
        <SelectTrigger className="w-64">
          <SelectValue placeholder="Select a user">
            {selectedUser && (
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center space-x-2">
                  <span className="font-medium">{selectedUser.name}</span>
                  <Badge 
                    variant="secondary" 
                    className={`text-xs ${getCreditScoreColor(selectedUser.credit_score)}`}
                  >
                    {selectedUser.credit_score}
                  </Badge>
                </div>
              </div>
            )}
          </SelectValue>
        </SelectTrigger>
        
        <SelectContent>
          {users.map((user) => (
            <SelectItem key={user.id} value={user.id.toString()}>
              <div className="flex items-center justify-between w-full py-1">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-6 h-6">
                    <AvatarFallback className="text-xs">
                      {getInitials(user.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-medium text-sm">{user.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {user.occupation}
                    </span>
                  </div>
                </div>
                <Badge 
                  variant="secondary" 
                  className={`text-xs ${getCreditScoreColor(user.credit_score)}`}
                >
                  {user.credit_score}
                </Badge>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default UserSelector;
