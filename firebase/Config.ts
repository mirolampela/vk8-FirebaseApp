import { initializeApp } from 'firebase/app'
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyCfRR8BfrEKWLTVP7BESPNWVm9cQaRduIc",
  authDomain: "shoppinglist-fcf68.firebaseapp.com",
  projectId: "shoppinglist-fcf68",
  storageBucket: "shoppinglist-fcf68.firebasestorage.app",
  messagingSenderId: "213183337724",
  appId: "1:213183337724:web:e8eaf7bbb0f3c0be407379",
  databaseURL: "https://shoppinglist-fcf68-default-rtdb.europe-west1.firebasedatabase.app/"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database }