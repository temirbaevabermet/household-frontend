import React, { useState, useEffect } from 'react';
import { database } from '../../services/storage';
import { 
  Home, Users, Calendar, DollarSign, CheckCircle, 
  Bell, LogOut, Plus, TrendingUp,
  UserPlus, FileText, ClipboardCheck
} from 'lucide-react';
import GroupManagement from './GroupManagement';
import TaskManager from './TaskManager';
import BillManager from './BillManager';

const AdminDashboard = ({ user, onLogout, notifications, onNotificationRead, updateUser }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [group, setGroup] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [bills, setBills] = useState([]);
  const [groupMembers, setGroupMembers] = useState([]);

  useEffect(() => {
    // Загрузить группу администратора
    const groups = database.getGroups();
    const adminGroup = groups.find(g => g.adminId === user.id);
    setGroup(adminGroup);

    if (adminGroup) {
      // Загрузить задачи группы
      const groupTasks = database.getTasksByGroup(adminGroup.id);
      setTasks(groupTasks);

      // Загрузить счета группы
      const groupBills = database.getBillsByGroup(adminGroup.id);
      setBills(groupBills);

      // Загрузить участников группы
      const allUsers = database.getUsers();
      const members = allUsers.filter(u => adminGroup.members.includes(u.id));
      setGroupMembers(members);
    }
  }, [user.id]);

  const handleCreateTask = (taskData) => {
    if (!group) return;
    
    const newTask = database.createTask({
      ...taskData,
      groupId: group.id
    });
    
    if (newTask) {
      setTasks([...tasks, newTask]);
    }
  };

  const handleCreateBill = (billData) => {
    if (!group) return;
    
    const newBill = database.createBill({
      ...billData,
      groupId: group.id
    });
    
    if (newBill) {
      setBills([...bills, newBill]);
    }
  };

  const handleUpdateTask = (taskId, updates) => {
    const updatedTask = database.updateTask(taskId, updates);
    if (updatedTask) {
      setTasks(tasks.map(task => 
        task.id === taskId ? updatedTask : task
      ));
    }
  };

  const getStats = () => {
    if (!group) return {};
    
    const completedTasks = tasks.filter(t => t.completed).length;
    const pendingTasks = tasks.filter(t => !t.completed).length;
    const paidBills = bills.filter(b => b.status === 'paid').length;
    const pendingBills = bills.filter(b => b.status !== 'paid').length;
    
    return {
      totalMembers: group.members.length,
      completedTasks,
      pendingTasks,
      paidBills,
      pendingBills,
      completionRate: tasks.length > 0 ? (completedTasks / tasks.length * 100) : 0
    };
  };

  const stats = getStats();

  if (!group) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <nav className="bg-white shadow-md border-b">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Home className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Track Routine</h1>
                <p className="text-xs text-gray-600">Admin Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>
          </div>
        </nav>
        
        <div className="max-w-7xl mx-auto px-4 py-8">
          <GroupManagement user={user} onGroupCreated={(newGroup) => setGroup(newGroup)} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <nav className="bg-white shadow-md border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Home className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Track Routine</h1>
              <p className="text-xs text-gray-600">Admin Dashboard • {group.name}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Уведомления */}
            {notifications.length > 0 && (
              <div className="relative">
                <button
                  onClick={() => setActiveTab('notifications')}
                  className="p-2 hover:bg-gray-100 rounded-lg relative"
                >
                  <Bell className="w-6 h-6 text-gray-600" />
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {notifications.length}
                  </span>
                </button>
              </div>
            )}
            
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
        
        {/* Навигационные табы */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-1 overflow-x-auto">
            {[
              { id: 'overview', label: 'Overview', icon: TrendingUp },
              { id: 'tasks', label: 'Tasks', icon: ClipboardCheck },
              { id: 'bills', label: 'Bills', icon: DollarSign },
              { id: 'members', label: 'Members', icon: Users },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Members</p>
                    <p className="text-3xl font-bold text-gray-800">{stats.totalMembers}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Tasks Completed</p>
                    <p className="text-3xl font-bold text-gray-800">
                      {stats.completedTasks}/{tasks.length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${stats.completionRate}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Bills Paid</p>
                    <p className="text-3xl font-bold text-gray-800">
                      {stats.paidBills}/{bills.length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Group Code</p>
                    <p className="text-2xl font-bold text-gray-800 font-mono">{group.code}</p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <Home className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TaskManager
                tasks={tasks}
                members={groupMembers}
                onCreateTask={handleCreateTask}
                onUpdateTask={handleUpdateTask}
              />
              
              <BillManager
                bills={bills}
                members={groupMembers}
                onCreateBill={handleCreateBill}
              />
            </div>
          </div>
        )}
        
        {activeTab === 'tasks' && (
          <TaskManager
            tasks={tasks}
            members={groupMembers}
            onCreateTask={handleCreateTask}
            onUpdateTask={handleUpdateTask}
            expanded
          />
        )}
        
        {activeTab === 'bills' && (
          <BillManager
            bills={bills}
            members={groupMembers}
            onCreateBill={handleCreateBill}
            expanded
          />
        )}
        
        {activeTab === 'members' && (
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Group Members</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <UserPlus className="w-5 h-5" />
                Invite Member
              </button>
            </div>
            
            <div className="space-y-4">
              {groupMembers.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-800">
                        {member.name} {member.id === user.id && '(You)'}
                      </h3>
                      <p className="text-sm text-gray-600">{member.email}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center gap-4">
                      <div className="text-sm">
                        <p className="text-gray-600">
                          Tasks: {tasks.filter(t => t.assignedTo === member.id && t.completed).length}/{tasks.filter(t => t.assignedTo === member.id).length}
                        </p>
                        <p className="text-gray-600">
                          Bills Paid: {bills.filter(b => b.paidBy.includes(member.id)).length}/{bills.length}
                        </p>
                      </div>
                      {member.id === group.adminId && (
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                          Admin
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-blue-600" />
                <div>
                  <h4 className="font-medium text-blue-900">Share Group Code</h4>
                  <p className="text-sm text-blue-700">
                    Share this code with people you want to invite: 
                    <span className="font-mono font-bold ml-2 text-lg">{group.code}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'notifications' && (
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Notifications</h2>
            {notifications.length === 0 ? (
              <p className="text-gray-600 text-center py-8">No new notifications</p>
            ) : (
              <div className="space-y-4">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className="p-4 border border-blue-200 bg-blue-50 rounded-lg"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-blue-900">{notification.title}</h3>
                        <p className="text-sm text-blue-700 mt-1">{notification.message}</p>
                        <p className="text-xs text-blue-600 mt-2">
                          {new Date(notification.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <button
                        onClick={() => onNotificationRead(notification.id)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        Mark as read
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;