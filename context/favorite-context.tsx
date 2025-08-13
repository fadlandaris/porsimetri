import React, { createContext, useContext, useEffect, useState } from 'react'
import { getFavoriteFoodIds } from '@/utils/get-favorite-food'
import { useUser } from '@clerk/clerk-expo'

type FavoriteContextType = {
  favoriteIds: string[]
  setFavoriteIds: React.Dispatch<React.SetStateAction<string[]>>
}

const FavoriteContext = createContext<FavoriteContextType>({
  favoriteIds: [],
  setFavoriteIds: () => {},
})

export const FavoriteProvider = ({ children }: { children: React.ReactNode }) => {
  const { user } = useUser()
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])

  useEffect(() => {
    const fetchFavorites = async () => {
      if (user?.id) {
        const ids = await getFavoriteFoodIds(user.id)
        setFavoriteIds(ids)
      }
    }
    fetchFavorites()
  }, [user?.id])

  return (
    <FavoriteContext.Provider value={{ favoriteIds, setFavoriteIds }}>
      {children}
    </FavoriteContext.Provider>
  )
}

export const useFavorite = () => useContext(FavoriteContext)
