import { Fragment, useEffect } from 'react'
import CartProduct from './product'
import useShoppingCart from '../../hooks/useShoppingCart'
import formatCurrency from '../../utilities/formatCurrency'
import { axiosPrivate } from '../../api/axios'
import useAuth from '../../hooks/useAuth'
import useToast from '../../hooks/useToast'

const Cart = ({ isOpen }) => {

    const { successNotification } = useToast()

    isOpen ? document.body.style.overflow = 'hidden' : document.body.style.overflow = 'scroll'

    const { closeCart, cartItems, cartQuantity, clearCart } = useShoppingCart()
    const { auth } = useAuth()

    useEffect(() => {
        let handler = (e) => {
            if (e.target.className === 'cart-overlay') {
                closeCart()
            }
        }

        document.addEventListener("click", handler)
    }, [closeCart])

    const handleSubmit = async () => {
        try {
            await axiosPrivate.post('/api/orders', {
                user_id: auth?.username,
                product_id: cartItems
            })

            successNotification('Products Ordered Successfully')

            clearCart()
            closeCart()
        } catch (err) {
            console.log(err)
        }
    }

    return (
        isOpen ? (
            <Fragment>
                <div className='cart-overlay'>
                    <div className='product-cart'>
                        <div className='cart-container'>
                            <div className='cart-wrapper'>
                                <nav className='cart_nav'>
                                    <div className='topic'>Cart</div>
                                    <button className='remove_btn' onClick={clearCart}>Remove all</button>
                                </nav>
                                {cartQuantity ?
                                    <div className='contents'>
                                        {
                                            cartItems.map(item => (
                                                <CartProduct key={item.id} {...item} />
                                            ))
                                        }
                                    </div> :
                                    <div className='contents-errno'>
                                        <span>
                                            Cart is Empty
                                        </span>
                                    </div>
                                }
                                <footer className='cart_footer'>
                                    <div className='foot'>
                                        <div className='info'>
                                            <div className='left'>
                                                <div className='cont'>Sub-Total</div>
                                                <div className='sub_cont'>{cartQuantity} items</div>
                                            </div>
                                            <div className='right'>
                                                <div className='amount'>
                                                    {
                                                        formatCurrency(
                                                            cartItems.reduce((total, item) => {
                                                                return total + (item?.price || 0) * item?.quantity
                                                            }, 0)
                                                        )
                                                    }
                                                </div>
                                            </div>
                                        </div>
                                        <button className='checkout' onClick={handleSubmit}>Checkout</button>
                                    </div>
                                </footer>
                            </div>
                        </div>
                    </div>
                </div>
            </Fragment>
        ) : null
    )
}

export default Cart