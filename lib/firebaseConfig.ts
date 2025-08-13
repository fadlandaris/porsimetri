// lib/firebaseConfig.ts
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyCdXDhWDD3ovunXohBWig2T22zygDTYPKw",
  authDomain: "porsi-metri.firebaseapp.com",
  projectId: "porsi-metri",
  storageBucket: "porsi-metri.appspot.com", // ✅ ini harus .app**spot**.com
  messagingSenderId: "307921256898",
  appId: "1:307921256898:web:b3ea4428a0c85e0e01965b"
}

// Inisialisasi Firebase App
const app = initializeApp(firebaseConfig)

// Ekspor Firestore & Storage
export const db = getFirestore(app)
export const storage = getStorage(app)
