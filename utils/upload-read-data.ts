// utils/uploadRealData.ts
import { addDoc, collection } from 'firebase/firestore'
import { db } from '@/lib/firebaseConfig'
import { foodData } from '@/data'

/**
 * Mendapatkan tanggal sekarang dalam format 'YYYY-MM-DD' di zona waktu Asia/Jakarta.
 */
const getCurrentDateJakarta = (): string => {
  const now = new Date()
  const utc = now.getTime() + now.getTimezoneOffset() * 60000
  const jakartaOffset = 7 * 60 * 60000 // GMT+7 dalam ms
  const jakartaTime = new Date(utc + jakartaOffset)
  return jakartaTime.toISOString().split('T')[0] // hasil: '2025-07-30'
}

/**
 * Upload data makanan asli ke koleksi 'foods' di Firestore,
 * menggunakan ID otomatis dan tanggal lokal Jakarta.
 */
export const uploadRealFoodData = async () => {
  try {
    const collectionRef = collection(db, 'foods')
    const currentDate = getCurrentDateJakarta()

    for (const item of foodData) {
      const { title, descriptions, foodCategory, imageUrl} = item

      await addDoc(collectionRef, {
        title,
        descriptions,
        foodCategory,
        date: currentDate,
        imageUrl,
      })
    }

    console.log('✅ Real food data uploaded successfully with Jakarta date & auto-generated IDs.')
  } catch (error) {
    console.error('❌ Upload failed:', error)
  }
}
