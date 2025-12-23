import React, { useState, useEffect } from 'react';
import { database } from './services/storage';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import AdminDashboard from './components/Admin/Dashboard';
import UserDashboard from './components/User/Dashboard';
import './styles/theme.css';

function App() {
  const [view, setView] = useState('login');
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    database.init();
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      setView(parsedUser.role === 'admin' ? 'admin' : 'user');
      
      // Загрузить уведомления
      const userNotifications = database.getUserNotifications(parsedUser.id);
      setNotifications(userNotifications.filter(n => !n.read));
    }
  }, []);

  const handleLogin = (email, password) => {
    const foundUser = database.findUserByEmail(email);
    if (foundUser && foundUser.password === password) {
      setUser(foundUser);
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
      
      // Загрузить уведомления
      const userNotifications = database.getUserNotifications(foundUser.id);
      setNotifications(userNotifications.filter(n => !n.read));
      
      setView(foundUser.role === 'admin' ? 'admin' : 'user');
      return true;
    }
    return false;
  };

  const handleRegister = (name, email, password) => {
    const existingUser = database.findUserByEmail(email);
    if (existingUser) {
      return false;
    }
    
    const newUser = database.addUser({
      name,
      email,
      password,
      role: 'user'
    });
    
    setUser(newUser);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    setView('user');
    return true;
  };

  const handleLogout = () => {
    setUser(null);
    setNotifications([]);
    localStorage.removeItem('currentUser');
    setView('login');
  };

  const updateUser = (updates) => {
    const updatedUser = database.updateUser(user.id, updates);
    if (updatedUser) {
      setUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    }
  };

  const markNotificationAsRead = (notificationId) => {
    database.markNotificationAsRead(notificationId);
    setNotifications(notifications.filter(n => n.id !== notificationId));
  };

  if (view === 'login') {
    return <Login onLogin={handleLogin} onSwitchToRegister={() => setView('register')} />;
  }

  if (view === 'register') {
    return <Register onRegister={handleRegister} onSwitchToLogin={() => setView('login')} />;
  }

  if (view === 'admin' && user?.role === 'admin') {
    return (
      <AdminDashboard
        user={user}
        onLogout={handleLogout}
        notifications={notifications}
        onNotificationRead={markNotificationAsRead}
        updateUser={updateUser}
      />
    );
  }

  if (view === 'user' && user?.role === 'user') {
    return (
      <UserDashboard
        user={user}
        onLogout={handleLogout}
        notifications={notifications}
        onNotificationRead={markNotificationAsRead}
        updateUser={updateUser}
      />
    );
  }

  return null;
}

export default App;