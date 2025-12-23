const STORAGE_KEY = 'trackRoutineDB';

export const database = {
  init() {
    if (!localStorage.getItem(STORAGE_KEY)) {
      const initialData = {
        users: [
          {
            id: 1,
            email: 'admin@test.com',
            password: 'admin123',
            name: 'Admin User',
            role: 'admin',
            createdAt: new Date().toISOString()
          },
          {
            id: 2,
            email: 'user@test.com',
            password: 'user123',
            name: 'Regular User',
            role: 'user',
            groupId: 1,
            groupCode: 'GRP001',
            createdAt: new Date().toISOString()
          }
        ],
        groups: [
          {
            id: 1,
            name: 'Sunshine Apartments',
            code: 'GRP001',
            adminId: 1,
            members: [1, 2],
            createdAt: new Date().toISOString()
          }
        ],
        tasks: [
          {
            id: 1,
            groupId: 1,
            title: 'Take out trash',
            description: 'Take all trash bags to the dumpster',
            frequency: 'daily',
            assignedTo: 2,
            completed: false,
            dueDate: '2024-12-22',
            createdAt: new Date().toISOString()
          }
        ],
        bills: [
          {
            id: 1,
            groupId: 1,
            title: 'December Rent',
            description: 'Monthly rent payment',
            amount: 1200,
            splitAmount: 600,
            dueDate: '2024-12-25',
            paidBy: [1],
            status: 'partial',
            createdAt: new Date().toISOString()
          }
        ],
        payments: [],
        notifications: []
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
    }
  },

  getAll() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  },

  saveAll(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },

  getUsers() {
    return this.getAll().users;
  },

  addUser(user) {
    const data = this.getAll();
    const newUser = {
      id: Date.now(),
      ...user,
      createdAt: new Date().toISOString()
    };
    data.users.push(newUser);
    this.saveAll(data);
    return newUser;
  },

  findUserByEmail(email) {
    const data = this.getAll();
    return data.users.find(user => user.email === email);
  },

  updateUser(id, updates) {
    const data = this.getAll();
    const index = data.users.findIndex(user => user.id === id);
    if (index !== -1) {
      data.users[index] = { ...data.users[index], ...updates };
      this.saveAll(data);
      return data.users[index];
    }
    return null;
  },

  getGroups() {
    return this.getAll().groups;
  },

  createGroup(group) {
    const data = this.getAll();
    const code = 'GRP' + String(1000 + data.groups.length).slice(1);
    const newGroup = {
      id: Date.now(),
      code,
      members: [group.adminId],
      ...group,
      createdAt: new Date().toISOString()
    };
    data.groups.push(newGroup);
    this.saveAll(data);
    return newGroup;
  },

  joinGroup(code, userId) {
    const data = this.getAll();
    const group = data.groups.find(g => g.code === code);
    if (group && !group.members.includes(userId)) {
      group.members.push(userId);
      this.saveAll(data);
      
      const user = data.users.find(u => u.id === userId);
      if (user) {
        user.groupId = group.id;
        user.groupCode = code;
      }
      this.saveAll(data);
      return group;
    }
    return null;
  },

  getTasksByGroup(groupId) {
    const data = this.getAll();
    return data.tasks.filter(task => task.groupId === groupId);
  },

  getTasksByUser(userId) {
    const data = this.getAll();
    return data.tasks.filter(task => task.assignedTo === userId);
  },

  createTask(task) {
    const data = this.getAll();
    const newTask = {
      id: Date.now(),
      completed: false,
      ...task,
      createdAt: new Date().toISOString()
    };
    data.tasks.push(newTask);
    this.saveAll(data);
    
    if (task.assignedTo) {
      const user = data.users.find(u => u.id === task.assignedTo);
      data.notifications.push({
        id: Date.now(),
        userId: task.assignedTo,
        type: 'task',
        title: 'New Task Assigned',
        message: `"${task.title}" has been assigned to you`,
        read: false,
        createdAt: new Date().toISOString()
      });
      this.saveAll(data);
    }
    
    return newTask;
  },

  updateTask(id, updates) {
    const data = this.getAll();
    const index = data.tasks.findIndex(task => task.id === id);
    if (index !== -1) {
      data.tasks[index] = { ...data.tasks[index], ...updates };
      this.saveAll(data);
      return data.tasks[index];
    }
    return null;
  },

  getBillsByGroup(groupId) {
    const data = this.getAll();
    return data.bills.filter(bill => bill.groupId === groupId);
  },

  createBill(bill) {
    const data = this.getAll();
    const group = data.groups.find(g => g.id === bill.groupId);
    const splitAmount = bill.amount / (group?.members.length || 1);
    
    const newBill = {
      id: Date.now(),
      splitAmount: parseFloat(splitAmount.toFixed(2)),
      paidBy: [],
      status: 'pending',
      ...bill,
      createdAt: new Date().toISOString()
    };
    
    data.bills.push(newBill);
    this.saveAll(data);
    
    group?.members.forEach(memberId => {
      data.notifications.push({
        id: Date.now() + memberId,
        userId: memberId,
        type: 'bill',
        title: 'New Bill Added',
        message: `"${bill.title}" - $${splitAmount.toFixed(2)} each`,
        read: false,
        createdAt: new Date().toISOString()
      });
    });
    
    this.saveAll(data);
    return newBill;
  },

  markBillAsPaid(billId, userId) {
    const data = this.getAll();
    const bill = data.bills.find(b => b.id === billId);
    if (bill && !bill.paidBy.includes(userId)) {
      bill.paidBy.push(userId);
      
      const group = data.groups.find(g => g.id === bill.groupId);
      if (group && bill.paidBy.length === group.members.length) {
        bill.status = 'paid';
      } else if (bill.paidBy.length > 0) {
        bill.status = 'partial';
      }
      
      data.payments.push({
        id: Date.now(),
        billId,
        userId,
        amount: bill.splitAmount,
        date: new Date().toISOString().split('T')[0],
        status: 'completed'
      });
      
      this.saveAll(data);
      return bill;
    }
    return null;
  },

  getUserNotifications(userId) {
    const data = this.getAll();
    return data.notifications.filter(notification => notification.userId === userId);
  },

  markNotificationAsRead(notificationId) {
    const data = this.getAll();
    const notification = data.notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      this.saveAll(data);
    }
  }
};