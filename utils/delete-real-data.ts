// utils/deleteAllFoodsData.ts
import { collection, deleteDoc, getDocs, doc as firestoreDoc } from 'firebase/firestore'
import { db } from '@/lib/firebaseConfig'

export const deleteAllFoodsData = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'foods'))

    for (const d of querySnapshot.docs) {
      await deleteDoc(firestoreDoc(db, 'foods', d.id))
    }

    console.log(`✅ Deleted ${querySnapshot.docs.length} documents from 'foods' collection.`)
  } catch (error) {
    console.error('❌ Failed to delete data:', error)
  }
}
