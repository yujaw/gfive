import { Fragment, useEffect, useState } from 'react'
import StoreItem from '../Home/storeItem'
import useFavourites from '../../hooks/useFavourites'
import Sidenav from './sideNav'
import CardNav from './cardNav'
import useFilter from '../../hooks/useFilter'
import axios from '../../api/axios'
import Loader from '../Loader'
import useSearch from '../../hooks/useSearch'
import { Pagination, styled } from '@mui/material'

const MobileSideNav = () => {
    const { filtermenu } = useFilter()

    return filtermenu ? <Sidenav /> : null
}

const Products = () => {

    const [product, setProduct] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [isProductLoading, setIsProductLoading] = useState()
    const { values } = useSearch()
    const { sort, chip, page, setPage, priceFilter, category, setSort } = useFilter()
    const { favItems } = useFavourites()
    const [total, setTotal] = useState()
    const [brands, setBrands] = useState([])
    const [categories, setCategories] = useState([])

    useEffect(() => {
        setSort(prev => {
            return { ...prev, name: 'Name' }
        })
    }, [])

    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsProductLoading(true)
                await axios
                    .get(`/api/products?query=${values?.keyword}&sort=${sort?.name}&order=${sort?.order}&page=${page}&brand=${chip}&maxPrice=${priceFilter.max}&minPrice=${priceFilter.min}&category=${category}`)
                    .then((res) => {
                        setProduct(res.data.products)
                        setTotal(res.data.totalPages)
                        setCategories(res.data.categories)
                        setBrands(res.data.brands)
                        setIsProductLoading(false)
                        setIsLoading(false)
                    })
            } catch (err) {
                console.log(err)
            }
        }
        fetchData()
    }, [values, sort?.page, sort?.name, sort?.order, chip, page, priceFilter, category])

    useEffect(() => {
        const y = window.scrollY
        window.scrollTo({ top: y, behavior: 'auto' })
    }, [sort?.page])

    const StyledPagination = styled(Pagination)({
        ul: {
            '& .Mui-selected': {
                backgroundColor: '#00ed64',
                borderRadius: '.2rem',
                color: 'black',
                fontWeight: '500',
                border: '1px solid #00684a',
                transition: '.3s ease',
                '&:hover': {
                    backgroundColor: "#00ed64",
                    borderRadius: '2rem'
                }
            }
        }
    })

    return (
        isLoading ? (
            <Loader />
        ) : (
            <Fragment>
                <div className="products_container">
                    {
                        window.innerWidth > 768
                            ? <Sidenav brands={brands} categories={categories} />
                            : <MobileSideNav />
                    }
                    <div className="product_grid_container">
                        <CardNav />
                        {
                            product?.length > 0 ? (
                                <div className="products">
                                    {
                                        product?.map((item, index) => (
                                            <div className='card' key={index}>
                                                {
                                                    isProductLoading
                                                        ? (
                                                            <Fragment>
                                                                <div className="product">
                                                                    <div className="skeleton image"></div>
                                                                    <div className="contents">
                                                                        <div className="skeleton skeleton-text skeleton-gap"></div>
                                                                        <div className="skeleton skeleton-title"></div>
                                                                        <div className="more">
                                                                            <div className="skeleton skeleton-crate"></div>
                                                                            <div className="skeleton skeleton-title"></div>
                                                                            <div className="skeleton skeleton-crate"></div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </Fragment>
                                                        )
                                                        : favItems
                                                            .find(items => items === item.id)
                                                            ? <StoreItem {...item} fav={true} />
                                                            : <StoreItem {...item} />
                                                }
                                            </div>
                                        ))
                                    }
                                </div>
                            ) : (
                                <div className="error_container">
                                    <span>No Results Found</span>
                                </div>
                            )
                        }

                    </div>
                </div>
                <div className="pagination_container">
                    <StyledPagination
                        count={total}
                        defaultPage={parseInt(page)}
                        shape='rounded'
                        size='large'
                        onChange={(event, value) => setPage(value)}
                    />
                </div>
            </Fragment>
        )
    )
}

export default Products