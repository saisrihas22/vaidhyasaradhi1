// lib/firebase.js
// Mock Firebase implementation for prototyping without credentials.
// To use real Firebase, import from 'firebase/app' and 'firebase/auth' and provide real config.

const mockUser = {
  uid: "mock-user-id-123",
  email: "7386028633@phone.local",
  phoneNumber: "7386028633"
};

export const signInWithPhoneAndPasswordMock = async (phone, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (phone === "7386028633" && password === "123456") {
        resolve({ user: mockUser });
      } else {
        reject(new Error("Invalid phone number or password. Please use 7386028633 / 123456."));
      }
    }, 1000);
  });
};

export const logoutMock = async () => {
  return new Promise(resolve => setTimeout(resolve, 500));
};
