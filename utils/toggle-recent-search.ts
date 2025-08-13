import { db } from '@/lib/firebaseConfig'
import { collection, addDoc, getDocs, query, where, updateDoc } from 'firebase/firestore'

export const toggleRecent = async (userId: string, foodId: string) => {
  try {
    const recentRef = collection(db, 'recent_search')
    const q = query(recentRef, where('userId', '==', userId), where('foodId', '==', foodId))
    const snapshot = await getDocs(q)

    if (!snapshot.empty) {
      // ✅ Kalau sudah ada, update waktu createdAt
      const docRef = snapshot.docs[0].ref
      await updateDoc(docRef, { createdAt: new Date() })
      return 'updated'
    } else {
      // ✅ Kalau belum ada, tambahkan baru
      await addDoc(recentRef, {
        userId,
        foodId,
        createdAt: new Date(),
      })
      return 'added'
    }
  } catch (error) {
    console.error('❌ Gagal menambah/memperbarui recent search:', error)
  }
}
