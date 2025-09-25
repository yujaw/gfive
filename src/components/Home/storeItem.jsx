import { BsHeart, BsHeartFill } from 'react-icons/bs'
import formatCurrency from '../../utilities/formatCurrency'
import { Link } from 'react-router-dom'
import useShoppingCart from '../../hooks/useShoppingCart'
import useFavourites from '../../hooks/useFavourites'
import { BASE_URL } from '../../api/axios'

const StoreItem = ({ id, name, price, rating, fav, images }) => {

    const { increaseCartQuantity } = useShoppingCart()
    const { toggleFav } = useFavourites()
    return (
        <div className="product">
            <div
                className="wish"
                style={{ opacity: fav ? 1 : null }}
            >
                <button onClick={() => toggleFav(id)}>
                    {fav ? (
                        <BsHeartFill
                            style={{ fill: fav ? '#F63528' : null }}
                        />
                    ) : (
                        <BsHeart />
                    )}
                </button>
            </div>
            <Link to={`/products/${id}`} className="image">
                <img src={`${BASE_URL}${images[0]}`} alt="Product" />
            </Link>
            <div className="contents">
                <Link to={`/products/${id}`} className="desc">
                    <span>
                        {name}
                    </span>
                </Link>
                <div className="more">
                    {/* <Rating
                        className="ratings"
                        defaultValue={parseInt(rating)}
                        precision={0.5}
                        icon={<FaStar className='icon selected' />}
                        emptyIcon={<FaStar className='icon unselected' />}
                        readOnly
                    /> */}
                    <span className="price">{formatCurrency(price)}</span>
                    <button className="buy" onClick={() => increaseCartQuantity(id, price)}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    )
}

export default StoreItem
