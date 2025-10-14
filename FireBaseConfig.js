import {initializeApp} from 'firebase/app';
import {initializeAuth, getReactNativePersistence} from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import {getDatabase} from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyDrUdE_5ugnzJS2nc4oU5FstLfcZ3ToQWo',
  projectId: 'chat-app-d1fd9',
  databaseURL: 'https://chat-app-d1fd9-default-rtdb.firebaseio.com',
};

const app = initializeApp(firebaseConfig);
const realtimeDb = getDatabase(app);

const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

export {auth, realtimeDb};
