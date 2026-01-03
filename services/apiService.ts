// This file simulates a backend API service.
// In a real application, these functions would make network requests
// to a secure backend (e.g., Firebase Cloud Functions).

import { User, Meal } from '../types';
import { MOCK_USERS, MEAL_CONFIG, MOCK_TRANSACTIONS, setMockUsers, addMockTransaction, setMealConfig } from '../constants';

// --- Auth ---
export const loginAdmin = async (email: string, pass: string): Promise<{ success: boolean; user?: User; error?: string }> => {
  // Simulate network delay
  await new Promise(res => setTimeout(res, 500));

  const admin = MOCK_USERS.find(u => u.role === 'admin' && u.email === email);
  // Check against stored password
  if (admin && admin.password === pass) {
    return { success: true, user: admin };
  }
  return { success: false, error: 'Invalid admin credentials.' };
};

export const loginDiner = async (name: string, pass: string): Promise<{ success: boolean; user?: User; error?: string }> => {
    await new Promise(res => setTimeout(res, 600));

    const diner = MOCK_USERS.find(u => u.role === 'diner' && u.name.toLowerCase() === name.toLowerCase());

    if (!diner) {
        return { success: false, error: 'No diner found with this name.' };
    }

    // In a real app, you would compare hashed passwords.
    if (diner.password === pass) {
        return { success: true, user: diner };
    }

    return { success: false, error: 'Incorrect password.' };
}

export const updateAdminCredentials = async (
  adminId: string,
  updates: {
    email: string;
    currentPassword?: string;
    newPassword?: string;
  }
): Promise<{ success: boolean; user?: User; error?: string }> => {
  await new Promise(res => setTimeout(res, 500));

  const adminIndex = MOCK_USERS.findIndex(u => u.uid === adminId && u.role === 'admin');
  if (adminIndex === -1) {
    return { success: false, error: "Admin user not found." };
  }

  const admin = MOCK_USERS[adminIndex];
  
  // If email or password is being changed, current password must be correct
  if (updates.email !== admin.email || updates.newPassword) {
    if (!updates.currentPassword || updates.currentPassword !== admin.password) {
      return { success: false, error: "Incorrect current password." };
    }
  }

  const updatedUsers = [...MOCK_USERS];
  const updatedAdmin = { ...updatedUsers[adminIndex] };

  updatedAdmin.email = updates.email;

  if (updates.newPassword) {
    updatedAdmin.password = updates.newPassword;
  }
  
  updatedUsers[adminIndex] = updatedAdmin;
  setMockUsers(updatedUsers);

  return { success: true, user: updatedAdmin };
};


// --- User Management (Admin) ---
export const getUsers = async (): Promise<User[]> => {
  await new Promise(res => setTimeout(res, 300));
  return MOCK_USERS.filter(u => u.role === 'diner');
};

export const addUser = async (
  name: string,
  phone: string,
  initialBalance: number,
  mealsPerDay: number,
  password?: string,
  photoDataUrl?: string
): Promise<{ success: boolean; user?: User; error?: string }> => {
  await new Promise(res => setTimeout(res, 500));

  if (!name.trim()) {
    return { success: false, error: 'Name is required.' };
  }
  if (!phone.trim()) {
    return { success: false, error: 'Phone number is required.' };
  }
  if (MOCK_USERS.some(u => u.role === 'diner' && u.name.toLowerCase() === name.toLowerCase())) {
      return { success: false, error: 'A user with this name already exists.'}
  }

  const newUser: User = {
    uid: `diner_${Date.now()}`,
    role: 'diner',
    name,
    phone,
    balance: initialBalance,
    mealsPerDay,
    password, // Store the password
    photoUrl: photoDataUrl || `https://i.pravatar.cc/150?u=${phone}`, // Use phone for consistent avatar
    attendance: [],
    createdAt: new Date().toISOString(),
  };

  const updatedUsers = [newUser, ...MOCK_USERS];
  setMockUsers(updatedUsers);


  if (initialBalance > 0) {
    addMockTransaction({
      id: `txn_${Date.now()}`,
      userId: newUser.uid,
      type: 'refill',
      amount: initialBalance,
      date: new Date().toISOString(),
    });
  }

  return { success: true, user: newUser };
};

export const updateUser = async (
  userId: string,
  updates: {
    name: string;
    phone: string;
    mealsPerDay: number;
    password?: string;
    photoDataUrl?: string;
  }
): Promise<{ success: boolean; user?: User; error?: string }> => {
  await new Promise(res => setTimeout(res, 500));

  const userIndex = MOCK_USERS.findIndex(u => u.uid === userId);
  if (userIndex === -1) {
    return { success: false, error: 'User not found.' };
  }

  // Check if the new name is already taken by another user
  if (MOCK_USERS.some(u => u.name.toLowerCase() === updates.name.toLowerCase() && u.uid !== userId)) {
    return { success: false, error: 'Another user with this name already exists.' };
  }

  const updatedUsers = [...MOCK_USERS];
  const updatedUser = { ...updatedUsers[userIndex] };

  updatedUser.name = updates.name;
  updatedUser.phone = updates.phone;
  updatedUser.mealsPerDay = updates.mealsPerDay;
  
  // Only update password if a new one is provided
  if (updates.password && updates.password.length > 0) {
    updatedUser.password = updates.password;
  }
  
  if (updates.photoDataUrl) {
    updatedUser.photoUrl = updates.photoDataUrl;
  }

  updatedUsers[userIndex] = updatedUser;
  setMockUsers(updatedUsers);

  return { success: true, user: updatedUser };
};

export const deleteUser = async (userId: string): Promise<{ success: boolean }> => {
    await new Promise(res => setTimeout(res, 500));
    const updatedUsers = MOCK_USERS.filter(u => u.uid !== userId);
    setMockUsers(updatedUsers);
    return { success: true };
};

export const refillBalance = async (userId: string, amount: number): Promise<{ success: boolean; user?: User }> => {
  await new Promise(res => setTimeout(res, 500));
  
  const userIndex = MOCK_USERS.findIndex(u => u.uid === userId);
  if (userIndex === -1) return { success: false };

  const updatedUsers = [...MOCK_USERS];
  updatedUsers[userIndex].balance += amount;
  setMockUsers(updatedUsers);

  addMockTransaction({
    id: `txn_${Date.now()}`,
    userId,
    type: 'refill',
    amount,
    date: new Date().toISOString(),
  });

  return { success: true, user: updatedUsers[userIndex] };
};


// --- Diner Flow ---
export const markAttendance = async (userId: string): Promise<{ success: boolean; message: string; user?: User; }> => {
    await new Promise(res => setTimeout(res, 700));

    const userIndex = MOCK_USERS.findIndex(u => u.uid === userId);
    if (userIndex === -1) {
        return { success: false, message: "User not found." };
    }

    const user = MOCK_USERS[userIndex];
    
    const today = new Date().toISOString().split('T')[0];
    const todaysAttendance = user.attendance.filter(a => a.startsWith(today)).length;
    
    if (todaysAttendance >= user.mealsPerDay) {
        return { success: false, message: "Attendance already marked for all meals today!" };
    }

    const mealCost = MEAL_CONFIG.dailyCost;
    if (user.balance < mealCost) {
        return { success: false, message: "Insufficient balance. Please ask the admin to refill." };
    }

    const updatedUsers = [...MOCK_USERS];
    const updatedUser = { ...updatedUsers[userIndex] };
    updatedUser.balance -= mealCost;
    
    const mealType = todaysAttendance === 0 ? 'Lunch' : 'Dinner';
    updatedUser.attendance.push(`${today}-${mealType}`);
    
    updatedUsers[userIndex] = updatedUser;
    setMockUsers(updatedUsers);

    addMockTransaction({
        id: `txn_${Date.now()}`,
        userId,
        type: 'deduct',
        amount: mealCost,
        date: new Date().toISOString(),
        mealType: mealType,
    });
    
    return { success: true, message: "Attendance Marked!", user: updatedUser };
}


// --- Data Fetching for Dashboards ---
export const getDinerTransactions = async (userId: string) => {
    await new Promise(res => setTimeout(res, 400));
    return MOCK_TRANSACTIONS.filter(t => t.userId === userId).slice(0, 7); // Last 7
}

export const getAllTransactions = async () => {
    await new Promise(res => setTimeout(res, 400));
    const usersMap = new Map(MOCK_USERS.map(user => [user.uid, user]));
    return MOCK_TRANSACTIONS.map(tx => ({
        ...tx,
        userName: usersMap.get(tx.userId)?.name || 'Unknown User',
        userPhoto: usersMap.get(tx.userId)?.photoUrl || '',
    })).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

// --- Meal Management (Admin) ---
export const getMealConfig = async (): Promise<Meal> => {
  await new Promise(res => setTimeout(res, 200));
  return MEAL_CONFIG;
};

export const updateMealConfig = async (
  dailyCost: number,
  lunchCost: number,
  dinnerCost: number,
  description: string
): Promise<{ success: boolean; config?: Meal }> => {
  await new Promise(res => setTimeout(res, 500));
  const updatedConfig: Meal = {
    dailyCost,
    lunchCost,
    dinnerCost,
    description,
    updatedAt: new Date().toISOString(),
  };
  setMealConfig(updatedConfig);
  return { success: true, config: updatedConfig };
};