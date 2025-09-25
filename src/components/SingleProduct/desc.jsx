import { Fragment, useEffect, useState, useRef } from 'react'
import axios from '../../api/axios'
import useAuth from '../../hooks/useAuth'
import AddReview from './add'
import Review from './review'

const Description = ({ id, description }) => {
    const [isSelected, setSelected] = useState('')
    const [reviews, setReviews] = useState([])
    const [viewReview, setViewReview] = useState(false)
    const { auth } = useAuth()

    const descNavRef = useRef(null)
    const [highlightStyle, setHighlightStyle] = useState({ left: 0, width: 0 })

    useEffect(() => {
        setSelected('description')
    }, [])

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get(`/api/products/reviews/${id}`)
                setReviews(res.data)
            } catch (err) {
                console.log(err)
            }
        }

        fetchData()
    }, [id, viewReview])

    useEffect(() => {
        const active = descNavRef.current?.querySelector('.item.selected')
        if (active) {
            setHighlightStyle({
                left: active.offsetLeft,
                width: active.offsetWidth
            })
        }
    }, [isSelected])

    return (
        <Fragment>
            <div className="description-wrapper">
                <div className="description">
                    <div className="desc-nav" ref={descNavRef}>
                        <div className="sliding-highlight" style={highlightStyle}></div>
                        <button onClick={() => setSelected('description')} className={`item ${isSelected === 'description' ? 'selected' : ''}`}>
                            <span>Description</span>
                        </button>
                        <button onClick={() => setSelected('specification')} className={`item ${isSelected === 'specification' ? 'selected' : ''}`}>
                            <span>Specification</span>
                        </button>
                        <button onClick={() => setSelected('reviews')} className={`item ${isSelected === 'reviews' ? 'selected' : ''}`}>
                            <span>Reviews</span>
                        </button>
                    </div>
                    {
                        isSelected === 'specification'
                            ? (
                                <div className="spec-container">
                                    <div className="content">
                                        <div className="item">
                                            6.1-inch Super Retina XDR display
                                        </div>
                                        <div className="item">
                                            A14 Bionic chip processor
                                        </div>
                                        <div className="item">
                                            5G mmWave and sub-6GHz
                                        </div>
                                        <div className="item">
                                            Ceramic Shield protection with four times better drop performance
                                        </div>
                                        <div className="item">
                                            OLED Super Retina XDR
                                        </div>
                                        <div className="item">
                                            Dual camera (12MP) with an f2.4 ultra wide and  f1.6 wide, Night Mode available on all cameras and night time lapse
                                        </div>
                                        <div className="item">
                                            Wireless charging
                                        </div>
                                        <div className="item">
                                            6.1-inch Super Retina XDR display
                                        </div>
                                    </div>
                                </div>
                            ) : null
                    }
                    {
                        isSelected === 'description'
                            ? (
                                <div className="desc-container">
                                    <div className="content">
                                        {/* Brand new factory-sealed Apple M2 MacBook Air 2022 13.6" Retina Display with LED Backlight, Second-generation Apple M2 Chip, Octa-core (8-core) CPU, 10-core GPU, 16-core Neural Engine, 8GB unified Memory, 512GB SSD Storage, Stereo speakers, FacTime HD Camera, Backlit Keyboard, Up to 18 hours of battery life, 0.63-inch, 1.29KG Weight, Comes with 1-year warranty */}
                                        {description || "No description available for this product."}
                                    </div>
                                </div>
                            ) : null
                    }
                    {
                        isSelected === 'reviews'
                            ? (
                                <div className="review-container">
                                    {
                                        viewReview
                                            ? (
                                                <Fragment>
                                                    <div className="review-overlay" onClick={() => setViewReview(false)} />
                                                    <AddReview id={id} updateSetView={setViewReview} />
                                                </Fragment>
                                            ) : null
                                    }
                                    <div className="content">
                                        {
                                            auth?.accessToken ?
                                                (
                                                    <div className="utils">
                                                        <button className="add_btn" onClick={() => setViewReview(true)}>
                                                            <span>
                                                                Add Review
                                                            </span>
                                                        </button>
                                                    </div>
                                                ) : null
                                        }
                                        <div className="rating-container">
                                            {
                                                reviews.length > 0
                                                    ? (
                                                        reviews.map(item => (
                                                            <Review {...item} />
                                                        )
                                                        )) : (
                                                        <Fragment>
                                                            <h1>No Reviews Found</h1>
                                                        </Fragment>
                                                    )
                                            }
                                        </div>
                                    </div>
                                </div>
                            ) : null
                    }
                </div>
            </div>
        </Fragment>
    )
}

export default Description