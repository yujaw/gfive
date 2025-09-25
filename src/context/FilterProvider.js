import { createContext, useState } from "react"
import useLocalStorage from "../hooks/useLocalStorage"

const FilterContext = createContext({
    chip: [],
    sort: {},
    priceFilter: {},
    toggleChip: () => { },
    toggleOrder: () => { },
    clearChip: () => { },
    setSort: () => { },
    setPriceFilter: () => { },
    page: 1,
    setPage: () => { }
})

export const FilterProvider = ({ children }) => {
    const [category, setCategory] = useLocalStorage('Category', [])
    const [chip, setChip] = useLocalStorage('Chips', [])
    const [sort, setSort] = useLocalStorage('Sort', {
        name: 'Product Name',
        order: 'desc',
    })
    const [priceFilter, setPriceFilter] = useLocalStorage('PriceFilter', { min: 1000, max: 500000 })
    const [page, setPage] = useState('1')

    const toggleChip = (item) => {
        setChip((currItems) =>
            currItems.includes(item)
                ? currItems.filter((i) => i !== item)
                : [...currItems, item]
        )
    }

    const toggleCategory = (item) => {
        setCategory((currItems) =>
            currItems.includes(item)
                ? currItems.filter((i) => i !== item)
                : [...currItems, item]
        )
    }

    const clearCategory = () => {
        setCategory([])
    }

    const clearChip = () => {
        setChip([])
    }

    const toggleOrder = () => {
        setSort(curr => ({
            ...curr,
            order: curr.order === 'asc' ? 'desc' : 'asc'
        }))
    }

    return (
        <FilterContext.Provider value={{
            chip,
            sort,
            priceFilter,
            page,
            setChip,
            setSort,
            setPriceFilter,
            setPage,
            toggleChip,
            toggleOrder,
            clearChip,
            category,
            clearCategory,
            toggleCategory
        }}>
            {children}
        </FilterContext.Provider>
    )
}

export default FilterContext