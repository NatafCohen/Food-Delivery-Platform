import Constants from 'expo-constants';

const debuggerHost = Constants.expoConfig?.hostUri || '';
const ipAddress = debuggerHost.split(':').shift();

const BACKEND_PORT = process.env.EXPO_PUBLIC_API_PORT || '5000'; 

export const API_URL = ipAddress 
    ? `http://${ipAddress}:${BACKEND_PORT}` 
    : `http://localhost:${BACKEND_PORT}`;

console.log('📱 Mobile API Connected to:', API_URL);