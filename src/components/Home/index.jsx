import { Fragment, useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, A11y, Mousewheel } from 'swiper/modules'
import useFavourites from '../../hooks/useFavourites'
import { Link, useNavigate } from 'react-router-dom'
import Loader from '../Loader'
import useFilter from '../../hooks/useFilter'

import StoreItem from './storeItem'
import axios, { BASE_URL } from '../../api/axios'

import 'swiper/css/pagination'
import 'swiper/css'

const productSwiper = (product, favItems) => {
    return (
        <Swiper
            className='swiper-wrapper'
            breakpoints={{
                100: {
                    slidesPerView: 2,
                    slidesPerGroup: 1,
                    spaceBetween: 20,
                    centeredSlides: true
                }, 768: {
                    slidesPerView: 4,
                    slidesPerGroup: 4,
                    spaceBetween: 40
                }
            }}
            modules={[Pagination, A11y, Mousewheel]}
            // mousewheel={true}
            direction='horizontal'
            speed={400}
            loop={false}
            slidesPerView={4}
            slidesPerGroup={4}
            spaceBetween={40}

            mousewheel={{
                forceToAxis: true,
                releaseOnEdges: true, // Optional: improves UX at scroll boundaries
                sensitivity: 0.25, // Optional: adjust sensitivity
            }}
            freeMode={false}
            watchSlidesProgress={true}
            watchSlidesVisibility={true}
            forceToAxis={true}

            pagination={
                {
                    el: '.swiper-pagination-two',
                    type: 'bullets',
                    clickable: 'true',
                    dynamicBullets: 'true',
                    dynamicMainBullets: 3,
                }
            }
        >
            {
                product.map(item => (
                    <SwiperSlide className='swiper-slide' key={item.id}>
                        {
                            favItems.find(items => items === item.id) ?
                                <StoreItem {...item} fav={true} /> :
                                <StoreItem {...item} />
                        }
                    </SwiperSlide>
                ))
            }
        </Swiper>
    )
}


const Home = () => {

    const [product, setProduct] = useState([])
    const [ad, setAd] = useState({})
    const [isLoading, setIsLoading] = useState(true)

    const { toggleCategory, clearCategory } = useFilter()

    useEffect(() => {
        const fetchData = async () => {
            try {
                await axios
                    .get('/api/products?sort=createdAt&order=desc')
                    .then((res) => {
                        setProduct(res.data.products)
                        setAd(res.data.products[Math.floor(Math.random() * 5)])
                    })
            } catch (err) {
                console.log(err)
            } finally {
                setIsLoading(false)
            }
        }
        fetchData()
    }, [])

    const { favItems } = useFavourites()

    const navigate = useNavigate();

    return (
        isLoading ? (
            <Loader />
        ) : (
            <Fragment>
                <div className='offers'>
                    <div className='back'>
                        <div className="filter">
                            <span>
                                G-Five
                            </span>
                        </div>
                    </div>
                </div>
                <div className='features'>
                    <Link
                        to={'/products'}
                        onClick={() => {
                            clearCategory()
                            toggleCategory('Phones')
                        }}
                        className='category'
                    >
                        <div className='img_container'>
                            <img src='./images/mobile-screen-button-solid.svg' alt='Category' />
                        </div>
                        <div className='desc'><span>Phones</span></div>
                    </Link>
                    <Link
                        to={'/products'}
                        onClick={() => {
                            clearCategory()
                            toggleCategory('Laptops')
                        }}
                        className='category'
                    >
                        <div className='img_container'>
                            <img src='./images/laptop-solid.svg' alt='Category' />
                        </div>
                        <div className='desc'><span>Laptops</span></div>
                    </Link>
                    <Link
                        to={'/products'}
                        onClick={() => {
                            clearCategory()
                            toggleCategory('Accessories')
                        }}
                        className='category'
                    >
                        <div className='img_container'>
                            <img src='./images/headphones-simple-solid.svg' alt='Category' />
                        </div>
                        <div className='desc'><span>Accessories</span></div>
                    </Link>
                    <Link
                        to={'/products'}
                        onClick={() => {
                            clearCategory()
                            toggleCategory('Desktops')
                        }}
                        className='category'
                    >
                        <div className='img_container'>
                            <img src='./images/computer-solid.svg' alt='Category' />
                        </div>
                        <div className='desc'><span>Desktops</span></div>
                    </Link>
                </div>
                {
                    product?.length > 0 && (
                        <div className='store_banner'>
                            <div className='store'>
                                <div className='title'>Featured Products</div>
                                <div className='product_swiper product-swiper-one'>
                                    {
                                        productSwiper(product.filter(item => item.featured), favItems)
                                    }
                                    <div className='swiper-pagination swiper-pagination-one'></div>
                                </div>
                            </div>
                        </div>
                    )
                }
                {
                    ad?.name && (
                        <div className='ad_container'>
                            <div className='ad'>
                                <div className='left'>
                                    <div className='title'>{ad.name}</div>
                                    <div className='desc'>
                                        <span>
                                            {ad.description}
                                        </span>
                                    </div>
                                    <button className='btn' onClick={() => navigate(`/products/${ad.id}`)}>View</button>
                                </div>
                                <div className='right'>
                                    <img src={`${BASE_URL}${ad.images[0]}`} alt='ad' />
                                </div>
                            </div>
                        </div>
                    )
                }
                {
                    product?.length > 0 && (
                        <div className='store_banner'>
                            <div className='store'>
                                <span className='title'>Best Selling Products</span>
                                <div className='product_swiper product-swiper-two'>
                                    {
                                        productSwiper(product, favItems)
                                    }
                                    <div className='swiper-pagination swiper-pagination-two' />
                                </div>
                            </div>
                        </div>
                    )
                }
            </Fragment>
        )
    )
}

export default Home