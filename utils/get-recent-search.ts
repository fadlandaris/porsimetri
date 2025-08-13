import { db } from '@/lib/firebaseConfig'
import { collection, getDocs, query, where } from 'firebase/firestore'

export const getRecentFoodIds = async (userId: string) => {
  const favRef = collection(db, 'recent_search')
  const q = query(favRef, where('userId', '==', userId))
  const snapshot = await getDocs(q)
  return snapshot.docs.map(doc => doc.data().foodId)
}
