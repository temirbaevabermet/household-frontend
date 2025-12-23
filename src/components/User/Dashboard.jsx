import React, { useState, useEffect } from 'react';
import { database } from '../../services/storage';
import {
  Home, CheckCircle, DollarSign, Bell,
  LogOut, Calendar, Clock, TrendingUp,
  Users, Target
} from 'lucide-react';

const UserDashboard = ({ user, onLogout, notifications, onNotificationRead, updateUser }) => {
  const [group, setGroup] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [bills, setBills] = useState([]);
  const [groupCode, setGroupCode] = useState('');
  const [activeTab, setActiveTab] = useState('tasks');

  useEffect(() => {
    // Загрузить группу пользователя
    if (user.groupId) {
      const groups = database.getGroups();
      const userGroup = groups.find(g => g.id === user.groupId);
      setGroup(userGroup);
      
      if (userGroup) {
        // Загрузить задачи пользователя
        const userTasks = database.getTasksByUser(user.id);
        setTasks(userTasks);
        
        // Загрузить счета группы
        const groupBills = database.getBillsByGroup(userGroup.id);
        setBills(groupBills);
      }
    }
  }, [user]);

  const handleJoinGroup = () => {
    const joinedGroup = database.joinGroup(groupCode, user.id);
    if (joinedGroup) {
      setGroup(joinedGroup);
      updateUser({ groupId: joinedGroup.id, groupCode });
      setGroupCode('');
      
      // Загрузить задачи и счета
      const userTasks = database.getTasksByUser(user.id);
      setTasks(userTasks);
      
      const groupBills = database.getBillsByGroup(joinedGroup.id);
      setBills(groupBills);
    }
  };

  const handleCompleteTask = (taskId) => {
    const updatedTask = database.updateTask(taskId, { completed: true });
    if (updatedTask) {
      setTasks(tasks.map(task => 
        task.id === taskId ? updatedTask : task
      ));
    }
  };

  const handleMarkBillAsPaid = (billId) => {
    const updatedBill = database.markBillAsPaid(billId, user.id);
    if (updatedBill) {
      setBills(bills.map(bill => 
        bill.id === billId ? updatedBill : bill
      ));
    }
  };

  const getStats = () => {
    const completedTasks = tasks.filter(t => t.completed).length;
    const pendingTasks = tasks.filter(t => !t.completed).length;
    const paidBills = bills.filter(b => b.paidBy.includes(user.id)).length;
    
    return {
      completedTasks,
      pendingTasks,
      paidBills,
      totalBills: bills.length,
      taskCompletionRate: tasks.length > 0 ? (completedTasks / tasks.length * 100) : 0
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
                <p className="text-xs text-gray-600">User Dashboard</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </nav>
        
        <div className="max-w-2xl mx-auto px-4 py-12">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-3">Join a Group</h2>
              <p className="text-gray-600 mb-8">
                Enter the group code provided by your group administrator to join and start managing tasks
              </p>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Group Code
                </label>
                <input
                  type="text"
                  value={groupCode}
                  onChange={(e) => setGroupCode(e.target.value.toUpperCase())}
                  className="w-full px-4 py-3 text-center text-lg font-mono border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="GRP001"
                  required
                />
              </div>
              
              <button
                onClick={handleJoinGroup}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Join Group
              </button>
              
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-blue-600" />
                  <div>
                    <h4 className="font-medium text-blue-900">Demo Group Code</h4>
                    <p className="text-sm text-blue-700">
                      Try using: <span className="font-mono font-bold">GRP001</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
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
              <p className="text-xs text-gray-600">User Dashboard • {group.name}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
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
        
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-1 overflow-x-auto">
            {[
              { id: 'tasks', label: 'My Tasks', icon: CheckCircle },
              { id: 'bills', label: 'Bills', icon: DollarSign },
              { id: 'progress', label: 'Progress', icon: TrendingUp },
              { id: 'history', label: 'History', icon: Calendar }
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
        {activeTab === 'tasks' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h2 className="text-xl font-bold text-gray-800 mb-6">My Tasks</h2>
                  
                  {tasks.length === 0 ? (
                    <div className="text-center py-8">
                      <CheckCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-600">No tasks assigned yet</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {tasks.map((task) => (
                        <div
                          key={task.id}
                          className={`p-4 border rounded-lg transition-all ${
                            task.completed
                              ? 'bg-green-50 border-green-200'
                              : 'bg-white border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <button
                                onClick={() => handleCompleteTask(task.id)}
                                className={`mt-1 w-6 h-6 rounded-full border-2 flex-shrink-0 ${
                                  task.completed
                                    ? 'bg-green-500 border-green-500'
                                    : 'border-gray-300 hover:border-green-500'
                                }`}
                              >
                                {task.completed && (
                                  <CheckCircle className="w-full h-full text-white p-0.5" />
                                )}
                              </button>
                              <div>
                                <h3 className={`font-medium ${
                                  task.completed ? 'line-through text-gray-500' : 'text-gray-800'
                                }`}>
                                  {task.title}
                                </h3>
                                {task.description && (
                                  <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                                )}
                                <div className="flex items-center gap-4 mt-2">
                                  <span className="flex items-center gap-1 text-xs text-gray-500">
                                    <Calendar className="w-3 h-3" />
                                    Due: {task.dueDate}
                                  </span>
                                  <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                                    {task.frequency}
                                  </span>
                                </div>
                              </div>
                            </div>
                            
                            {!task.completed && (
                              <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full">
                                Pending
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="font-bold text-gray-800 mb-4">Task Summary</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-600">Completed</span>
                        <span className="text-sm font-medium">
                          {stats.completedTasks}/{tasks.length}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${stats.taskCompletionRate}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Pending Tasks</span>
                        <span className="text-xl font-bold text-yellow-600">
                          {stats.pendingTasks}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        {stats.pendingTasks > 0
                          ? `You have ${stats.pendingTasks} task(s) to complete`
                          : 'All tasks completed!'}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="font-bold text-gray-800 mb-4">Upcoming Deadlines</h3>
                  <div className="space-y-3">
                    {tasks
                      .filter(task => !task.completed)
                      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
                      .slice(0, 3)
                      .map((task) => (
                        <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium text-sm">{task.title}</p>
                            <p className="text-xs text-gray-600 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              Due {task.dueDate}
                            </p>
                          </div>
                          <button
                            onClick={() => handleCompleteTask(task.id)}
                            className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                          >
                            Mark Done
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'bills' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h2 className="text-xl font-bold text-gray-800 mb-6">My Bills</h2>
              
              {bills.length === 0 ? (
                <div className="text-center py-8">
                  <DollarSign className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">No bills in your group yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {bills.map((bill) => {
                    const isPaid = bill.paidBy.includes(user.id);
                    return (
                      <div
                        key={bill.id}
                        className={`p-4 border rounded-lg ${
                          isPaid
                            ? 'bg-green-50 border-green-200'
                            : 'bg-white border-gray-200'
                        }`}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-bold text-gray-800">{bill.title}</h3>
                            {bill.description && (
                              <p className="text-sm text-gray-600 mt-1">{bill.description}</p>
                            )}
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            isPaid
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {isPaid ? 'Paid' : 'Pending'}
                          </span>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-sm text-gray-600">Your Share</p>
                              <p className="text-2xl font-bold text-gray-800">
                                ${bill.splitAmount.toFixed(2)}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-gray-600">Total Amount</p>
                              <p className="text-lg font-medium text-gray-800">
                                ${bill.amount.toFixed(2)}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between pt-3 border-t">
                            <div className="text-sm">
                              <p className="text-gray-600">
                                Due: <span className="font-medium">{bill.dueDate}</span>
                              </p>
                              <p className="text-gray-600">
                                Paid by: {bill.paidBy.length}/{group.members.length} members
                              </p>
                            </div>
                            
                            {!isPaid && (
                              <button
                                onClick={() => handleMarkBillAsPaid(bill.id)}
                                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity"
                              >
                                Mark as Paid
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="font-bold text-gray-800 mb-4">Payment Summary</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-600">Bills Paid</span>
                      <span className="font-bold">
                        {stats.paidBills}/{stats.totalBills}
                      </span>
                    </div>
                    <div className="w-full bg-blue-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                        style={{
                          width: stats.totalBills > 0
                            ? `${(stats.paidBills / stats.totalBills) * 100}%`
                            : '0%'
                        }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="text-gray-600">Total Paid</span>
                      <span className="font-bold text-green-600">
                        ${(stats.paidBills * (bills[0]?.splitAmount || 0)).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="text-gray-600">Pending Amount</span>
                      <span className="font-bold text-yellow-600">
                        ${((stats.totalBills - stats.paidBills) * (bills[0]?.splitAmount || 0)).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="font-bold text-gray-800 mb-4">Group Members</h3>
                <div className="space-y-3">
                  {group.members.map((memberId) => {
                    const member = database.getUsers().find(u => u.id === memberId);
                    if (!member) return null;
                    
                    const paidBills = bills.filter(b => b.paidBy.includes(memberId)).length;
                    return (
                      <div key={memberId} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                            {member.name.charAt(0)}
                          </div>
                          <span className="text-sm">
                            {member.name} {memberId === user.id && '(You)'}
                          </span>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-600">
                            Bills Paid: {paidBills}/{bills.length}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'progress' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Monthly Progress</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-gray-700 mb-3">Tasks Completion</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-600">December</span>
                        <span className="text-sm font-medium">
                          {stats.completedTasks}/{tasks.length} tasks
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-green-600 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${stats.taskCompletionRate}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-700 mb-3">Payment Status</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-600">December</span>
                        <span className="text-sm font-medium">
                          {stats.paidBills}/{stats.totalBills} bills
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                          style={{
                            width: stats.totalBills > 0
                              ? `${(stats.paidBills / stats.totalBills) * 100}%`
                              : '0%'
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Achievements</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl border border-green-200">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mb-3">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-green-800">Task Master</h4>
                  <p className="text-xs text-green-700 mt-1">
                    Complete {stats.completedTasks} tasks this month
                  </p>
                </div>
                
                <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl border border-blue-200">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center mb-3">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-blue-800">On-time Payer</h4>
                  <p className="text-xs text-blue-700 mt-1">
                    Paid {stats.paidBills} bills on time
                  </p>
                </div>
                
                <div className="p-4 bg-gradient-to-br from-purple-50 to-violet-100 rounded-xl border border-purple-200">
                  <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center mb-3">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-purple-800">Team Player</h4>
                  <p className="text-xs text-purple-700 mt-1">
                    Active member for 30+ days
                  </p>
                </div>
                
                <div className="p-4 bg-gradient-to-br from-yellow-50 to-amber-100 rounded-xl border border-yellow-200">
                  <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center mb-3">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-yellow-800">Goal Setter</h4>
                  <p className="text-xs text-yellow-700 mt-1">
                    Maintain 80%+ completion rate
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'history' && (
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Activity History</h2>
            
            <div className="space-y-4">
              <div className="border-b pb-4">
                <h3 className="font-medium text-gray-700 mb-3">Completed Tasks</h3>
                {tasks.filter(t => t.completed).length === 0 ? (
                  <p className="text-gray-500 text-sm">No completed tasks yet</p>
                ) : (
                  <div className="space-y-2">
                    {tasks
                      .filter(t => t.completed)
                      .map((task) => (
                        <div key={task.id} className="flex items-center justify-between p-3 bg-green-50 rounded">
                          <div className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <span className="font-medium">{task.title}</span>
                          </div>
                          <span className="text-sm text-gray-600">{task.dueDate}</span>
                        </div>
                      ))}
                  </div>
                )}
              </div>
              
              <div>
                <h3 className="font-medium text-gray-700 mb-3">Paid Bills</h3>
                {bills.filter(b => b.paidBy.includes(user.id)).length === 0 ? (
                  <p className="text-gray-500 text-sm">No bills paid yet</p>
                ) : (
                  <div className="space-y-2">
                    {bills
                      .filter(b => b.paidBy.includes(user.id))
                      .map((bill) => (
                        <div key={bill.id} className="flex items-center justify-between p-3 bg-blue-50 rounded">
                          <div className="flex items-center gap-3">
                            <DollarSign className="w-5 h-5 text-blue-600" />
                            <div>
                              <span className="font-medium">{bill.title}</span>
                              <p className="text-xs text-gray-600">${bill.splitAmount.toFixed(2)}</p>
                            </div>
                          </div>
                          <span className="text-sm text-gray-600">{bill.dueDate}</span>
                        </div>
                      ))}
                  </div>
                )}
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

export default UserDashboard;