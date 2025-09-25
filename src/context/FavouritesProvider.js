import { createContext, useEffect, useState } from "react"

function useLocalStorage(key, initialValue) {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key)
            return item ? JSON.parse(item) : initialValue
        } catch (error) {
            return initialValue
        }
    })

    useEffect(() => {
        window.localStorage.setItem(key, JSON.stringify(storedValue))
    }, [key, storedValue])

    return [storedValue, setStoredValue]
}

const FavouritesContext = createContext({
    favItems: [],
})

export function FavouritesProvider({ children }) {
    const [favItems, setFavItems] = useLocalStorage("favItems", [])

    const toggleFav = (id) => {
        setFavItems(currItems => {
            if (currItems.find((item) => item === id) == null) {
                return [...currItems, id]
            } else {
                return currItems.filter((item) => item !== id)
            }
        })
    }

    return (
        <FavouritesContext.Provider value={{
            toggleFav,
            favItems
        }}>
            {children}
        </FavouritesContext.Provider>
    )
}

export default FavouritesContext