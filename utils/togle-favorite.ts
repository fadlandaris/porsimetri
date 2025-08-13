import { db } from '@/lib/firebaseConfig'
import { collection, addDoc, deleteDoc, getDocs, query, where } from 'firebase/firestore'

export const toggleFavorite = async (userId: string, foodId: string) => {
  const favRef = collection(db, 'favorites')
  const q = query(favRef, where('userId', '==', userId), where('foodId', '==', foodId))
  const snapshot = await getDocs(q)

  if (!snapshot.empty) {
    await deleteDoc(snapshot.docs[0].ref)
    return false
  } else {
    await addDoc(favRef, {
      userId,
      foodId,
      createdAt: new Date(),
    })
    return true
  }
}
