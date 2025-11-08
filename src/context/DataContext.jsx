import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext(null);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

// Mock initial data
const initialDonations = [
  {
    id: '1',
    donorId: 'donor1',
    donorName: 'Green Valley Restaurant',
    foodType: 'Prepared Meals',
    quantity: '50 servings',
    description: 'Fresh pasta and salad',
    expiryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'available',
    location: 'Downtown, City Center',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    pickupTime: 'Evening (6-8 PM)'
  },
  {
    id: '2',
    donorId: 'donor2',
    donorName: 'Fresh Mart Supermarket',
    foodType: 'Packaged Food',
    quantity: '100 items',
    description: 'Canned goods and dry foods',
    expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'claimed',
    location: 'North District',
    claimedBy: 'org1',
    claimedByName: 'Hope Foundation',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    pickupTime: 'Morning (9-11 AM)'
  }
];

const initialRequests = [
  {
    id: '1',
    orgId: 'org1',
    orgName: 'Hope Foundation',
    foodType: 'Any',
    quantity: '100 servings',
    urgency: 'high',
    description: 'Need food for community kitchen',
    status: 'pending',
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
  }
];

const initialUsers = [
  {
    id: 'donor1',
    email: 'greenvalley@restaurant.com',
    role: 'donor',
    name: 'Green Valley Restaurant',
    status: 'active',
    joinedDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'org1',
    email: 'hope@foundation.org',
    role: 'recipient',
    name: 'Hope Foundation',
    status: 'active',
    joinedDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const DataProvider = ({ children }) => {
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);
  const [users, setUsers] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Load data from localStorage or use initial data
    const storedDonations = localStorage.getItem('foodwize_donations');
    const storedRequests = localStorage.getItem('foodwize_requests');
    const storedUsers = localStorage.getItem('foodwize_users');
    
    setDonations(storedDonations ? JSON.parse(storedDonations) : initialDonations);
    setRequests(storedRequests ? JSON.parse(storedRequests) : initialRequests);
    setUsers(storedUsers ? JSON.parse(storedUsers) : initialUsers);
  }, []);

  useEffect(() => {
    // Save to localStorage whenever data changes
    localStorage.setItem('foodwize_donations', JSON.stringify(donations));
  }, [donations]);

  useEffect(() => {
    localStorage.setItem('foodwize_requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('foodwize_users', JSON.stringify(users));
  }, [users]);

  const addDonation = (donation) => {
    const newDonation = {
      ...donation,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    setDonations([newDonation, ...donations]);
    addNotification({
      type: 'donation_created',
      message: `New donation: ${donation.foodType}`,
      donationId: newDonation.id
    });
    return newDonation;
  };

  const updateDonation = (id, updates) => {
    setDonations(donations.map(d => d.id === id ? { ...d, ...updates } : d));
  };

  const deleteDonation = (id) => {
    setDonations(donations.filter(d => d.id !== id));
  };

  const addRequest = (request) => {
    const newRequest = {
      ...request,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    setRequests([newRequest, ...requests]);
    addNotification({
      type: 'request_created',
      message: `New request from ${request.orgName}`,
      requestId: newRequest.id
    });
    return newRequest;
  };

  const updateRequest = (id, updates) => {
    setRequests(requests.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const claimDonation = (donationId, orgId, orgName) => {
    updateDonation(donationId, {
      status: 'claimed',
      claimedBy: orgId,
      claimedByName: orgName,
      claimedAt: new Date().toISOString()
    });
    addNotification({
      type: 'donation_claimed',
      message: `Donation claimed by ${orgName}`,
      donationId
    });
  };

  const completeDonation = (donationId) => {
    updateDonation(donationId, {
      status: 'completed',
      completedAt: new Date().toISOString()
    });
  };

  const addNotification = (notification) => {
    const newNotification = {
      ...notification,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      read: false
    };
    setNotifications([newNotification, ...notifications]);
  };

  const markNotificationRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const addUser = (user) => {
    const newUser = {
      ...user,
      id: user.id || Math.random().toString(36).substr(2, 9),
      joinedDate: new Date().toISOString(),
      status: 'active'
    };
    setUsers([...users, newUser]);
    return newUser;
  };

  const updateUser = (id, updates) => {
    setUsers(users.map(u => u.id === id ? { ...u, ...updates } : u));
  };

  const value = {
    donations,
    requests,
    users,
    notifications,
    addDonation,
    updateDonation,
    deleteDonation,
    addRequest,
    updateRequest,
    claimDonation,
    completeDonation,
    addNotification,
    markNotificationRead,
    addUser,
    updateUser
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
