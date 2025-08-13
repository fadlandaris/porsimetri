import { db } from '@/lib/firebaseConfig'
import { collection, getDocs, query, where, deleteDoc } from 'firebase/firestore'

export const deleteAllRecentByUser = async (userId: string) => {
  try {
    const recentRef = collection(db, 'recent_search')
    const q = query(recentRef, where('userId', '==', userId))
    const snapshot = await getDocs(q)

    for (const docSnap of snapshot.docs) {
      await deleteDoc(docSnap.ref)
    }

    console.log(`✅ Berhasil menghapus ${snapshot.size} recent search milik user ${userId}`)
  } catch (error) {
    console.error('❌ Gagal menghapus recent search:', error)
    throw error
  }
}
