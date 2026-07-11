import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc, 
  query, 
  where,
  updateDoc
} from 'firebase/firestore';
import { storage } from '../utils/storage';

// ----------------------------------------------------
// ⚙️ FIREBASE INITIALIZATION & ENVIRONMENT CHECKS
// ----------------------------------------------------
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || ''
};

const isFirebaseActive = !!firebaseConfig.apiKey;

let app, auth, db, googleProvider;

if (isFirebaseActive) {
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    googleProvider = new GoogleAuthProvider();
  } catch (err) {
    console.error("Firebase initialization failed:", err);
  }
} else {
  console.warn("⚠️ Firebase key is missing in environment variables. Swapping to local storage fallback simulation.");
}

// ----------------------------------------------------
// 🔐 PORTFOLIO-GRADE AUTHENTICATION SERVICE LAYERS
// ----------------------------------------------------
export const firebaseAuthService = {
  isCloudActive() {
    return isFirebaseActive;
  },

  async login(email, password) {
    if (isFirebaseActive && auth) {
      try {
        const credential = await signInWithEmailAndPassword(auth, email, password);
        const userObj = {
          uid: credential.user.uid,
          name: credential.user.displayName || email.split('@')[0],
          email: credential.user.email
        };
        // Persist local session
        storage.setUser(userObj);
        return userObj;
      } catch (err) {
        throw new Error(err.message || "Failed to login via Firebase");
      }
    } else {
      // Local fallback simulator logic
      const registeredUsers = JSON.parse(localStorage.getItem('voyager_mock_users') || '[]');
      const match = registeredUsers.find(u => u.email === email && u.password === password);
      
      if (!match) {
        // Special credential mock checks
        if (email === 'admin@voyager.com' && password === 'admin123') {
          const adminUser = { uid: 'mock-admin-id', name: 'System Administrator', email: 'admin@voyager.com' };
          storage.setUser(adminUser);
          return adminUser;
        }
        throw new Error("Invalid username or password credentials.");
      }
      
      const user = { uid: match.uid, name: match.name, email: match.email };
      storage.setUser(user);
      return user;
    }
  },

  async signup(name, email, password) {
    if (isFirebaseActive && auth) {
      try {
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        const userObj = {
          uid: credential.user.uid,
          name,
          email: credential.user.email
        };
        storage.setUser(userObj);
        return userObj;
      } catch (err) {
        throw new Error(err.message || "Failed to register account via Firebase");
      }
    } else {
      const registeredUsers = JSON.parse(localStorage.getItem('voyager_mock_users') || '[]');
      if (registeredUsers.some(u => u.email === email)) {
        throw new Error("Account with this email already exists.");
      }

      const newUser = { uid: `mock-uid-${Date.now()}`, name, email, password };
      registeredUsers.push(newUser);
      localStorage.setItem('voyager_mock_users', JSON.stringify(registeredUsers));

      const userObj = { uid: newUser.uid, name: newUser.name, email: newUser.email };
      storage.setUser(userObj);
      return userObj;
    }
  },

  async loginWithGoogle() {
    if (isFirebaseActive && auth && googleProvider) {
      try {
        const credential = await signInWithPopup(auth, googleProvider);
        const userObj = {
          uid: credential.user.uid,
          name: credential.user.displayName || "Google Explorer",
          email: credential.user.email
        };
        storage.setUser(userObj);
        return userObj;
      } catch (err) {
        throw new Error(err.message || "Google Authentication popup blocked or failed.");
      }
    } else {
      // Mock Google integration
      const googleUser = {
        uid: 'mock-google-id',
        name: 'Google Explorer (Simulated)',
        email: 'explorer@gmail.com'
      };
      storage.setUser(googleUser);
      return googleUser;
    }
  },

  async logout() {
    if (isFirebaseActive && auth) {
      await signOut(auth);
    }
    storage.setUser(null);
  }
};

// ----------------------------------------------------
// 🗄️ PORTFOLIO-GRADE CLOUD DB (FIRESTORE) SERVICE LAYERS
// ----------------------------------------------------
export const firebaseDbService = {
  // Sync local offline trips to Firestore when user logs in
  async syncOfflineTrips(userId) {
    if (!isFirebaseActive || !db) return;
    const localTrips = storage.getTrips();
    if (localTrips.length === 0) return;

    try {
      const colRef = collection(db, 'trips');
      for (const trip of localTrips) {
        await addDoc(colRef, {
          ...trip,
          userId,
          createdAt: new Date().toISOString()
        });
      }
      // Clear local storage trips that have been synced to keep db clean
      localStorage.removeItem('voyager_saved_trips');
    } catch (e) {
      console.warn("Failed to sync offline trips to firestore", e);
    }
  },

  async getTrips(userId) {
    if (isFirebaseActive && db && userId) {
      try {
        const colRef = collection(db, 'trips');
        const q = query(colRef, where('userId', '==', userId));
        const snapshot = await getDocs(q);
        const list = [];
        snapshot.forEach(docSnap => {
          list.push({
            id: docSnap.id,
            ...docSnap.data()
          });
        });
        return list;
      } catch (err) {
        console.error("Firestore getTrips failed:", err);
        return storage.getTrips();
      }
    } else {
      return storage.getTrips();
    }
  },

  async saveTrip(userId, trip) {
    if (isFirebaseActive && db && userId) {
      try {
        const colRef = collection(db, 'trips');
        const docRef = await addDoc(colRef, {
          userId,
          originId: trip.originId,
          destinationId: trip.destinationId,
          distanceKm: trip.distanceKm,
          createdAt: new Date().toISOString()
        });
        return docRef.id;
      } catch (err) {
        console.error("Firestore saveTrip failed:", err);
        storage.saveTrip(trip);
        return `local-id-${Date.now()}`;
      }
    } else {
      storage.saveTrip(trip);
      return `local-id-${Date.now()}`;
    }
  },

  async deleteTrip(userId, tripId) {
    if (isFirebaseActive && db && userId && !tripId.startsWith('local-id')) {
      try {
        const docRef = doc(db, 'trips', tripId);
        await deleteDoc(docRef);
      } catch (err) {
        console.error("Firestore deleteTrip failed:", err);
        storage.deleteTrip(tripId);
      }
    } else {
      storage.deleteTrip(tripId);
    }
  },

  // Edit / update details of planned itineraries
  async updateTrip(userId, tripId, updatedFields) {
    if (isFirebaseActive && db && userId && !tripId.startsWith('local-id')) {
      try {
        const docRef = doc(db, 'trips', tripId);
        await updateDoc(docRef, updatedFields);
      } catch (err) {
        console.error("Firestore updateTrip failed:", err);
        // local update fallback
        const local = storage.getTrips();
        const index = local.findIndex(t => t.id === tripId);
        if (index !== -1) {
          local[index] = { ...local[index], ...updatedFields };
          localStorage.setItem('voyager_saved_trips', JSON.stringify(local));
        }
      }
    } else {
      const local = storage.getTrips();
      const index = local.findIndex(t => t.id === tripId);
      if (index !== -1) {
        local[index] = { ...local[index], ...updatedFields };
        localStorage.setItem('voyager_saved_trips', JSON.stringify(local));
      }
    }
  }
};
