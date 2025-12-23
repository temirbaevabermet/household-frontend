import React, { useState } from 'react';
import { database } from '../../services/storage';
import { Users, Copy, Check } from 'lucide-react';

const GroupManagement = ({ user, onGroupCreated }) => {
  const [groupName, setGroupName] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCreateGroup = () => {
    if (!groupName.trim()) return;
    
    const newGroup = database.createGroup({
      name: groupName,
      adminId: user.id
    });
    
    if (newGroup) {
      onGroupCreated(newGroup);
      setGroupName('');
    }
  };

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6">
          <Users className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-3">Create Your Group</h2>
        <p className="text-gray-600">
          Start managing tasks and bills for your shared living space
        </p>
      </div>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Group Name
          </label>
          <input
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., Sunshine Apartments, Dorm 304"
            required
          />
          <p className="text-xs text-gray-500 mt-2">
            This will be visible to all group members
          </p>
        </div>
        
        <button
          onClick={handleCreateGroup}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          Create Group
        </button>
        
        <div className="p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-blue-900">How it works</h4>
              <p className="text-xs text-blue-700">
                After creating a group, you'll get a unique code to share with your roommates
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupManagement;