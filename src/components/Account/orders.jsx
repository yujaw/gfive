import { Fragment, useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import axios, { BASE_URL } from '../../api/axios'
import { useToast } from "../../hooks/useToast"
import formatCurrency from '../../utilities/formatCurrency'
import useAxiosPrivate from '../../hooks/useAxiosPrivate'

const Orders = () => {
    const [orders, setOrders] = useState([])

    const { successNotification, errorNotification } = useToast()
    const tabs = ['Pending', 'Processing', 'Completed', 'Cancelled']
    const [activeTab, setActiveTab] = useState(tabs[0])
    const [highlightStyle, setHighlightStyle] = useState({ left: 0, width: 0 })
    const navRef = useRef(null)

    const axiosPrivate = useAxiosPrivate()

    useEffect(() => {
        const active = navRef.current?.querySelector('.item.selected')
        if (active) {
            setHighlightStyle({
                left: active.offsetLeft,
                width: active.offsetWidth
            })
        }
    }, [activeTab])

    const cancelOrder = async (order_id) => {
        try {
            await axiosPrivate.delete(`/api/orders/cancel/${order_id}`)

            window.location.reload()
        } catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('/api/orders/one')
                setOrders(response.data)

                // Ensure highlight updates after DOM renders
                setTimeout(() => {
                    const active = navRef.current?.querySelector('.item.selected')
                    if (active) {
                        setHighlightStyle({
                            left: active.offsetLeft,
                            width: active.offsetWidth
                        })
                    }
                }, 0)
            } catch (err) {
                console.log(err)
            }
        }
        fetchData()
    }, [])

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text)
            .then(() => successNotification('Order ID Copied To Clipboard'))
            .catch(err => errorNotification(`Couldn't Copy Order ID`))
    }

    const filteredOrders = activeTab === 'All'
        ? orders
        : orders.filter(order => order.status.toLowerCase() === activeTab.toLowerCase())

    return (
        <Fragment>
            <div className='account-desc'>
                <div className='header'>
                    <div className="utils">
                        <div className="ico" />
                        <div className="ico" />
                        <div className="ico" />
                    </div>
                    <span>Orders</span>
                </div>
                <div className='order'>
                    {orders.length === 0 ? (
                        <div className="empty">
                            <span>No Orders Found</span>
                        </div>
                    ) : (
                        <Fragment>
                            <div className="sliding-nav-container">
                                <div className="nav" ref={navRef}>
                                    <div className="sliding-highlight" style={highlightStyle}></div>
                                    {tabs.map(tab => (
                                        <div
                                            key={tab}
                                            className={`item ${activeTab === tab ? 'selected' : ''}`}
                                            onClick={() => {
                                                setActiveTab(tab)
                                                setTimeout(() => {
                                                    const active = navRef.current?.querySelector('.item.selected')
                                                    if (active) {
                                                        setHighlightStyle({
                                                            left: active.offsetLeft,
                                                            width: active.offsetWidth
                                                        })
                                                    }
                                                }, 0)
                                            }}
                                        >
                                            {tab}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {
                                filteredOrders.length > 0 ?
                                    filteredOrders.map(order => (
                                        <div className="order-wrapper" key={order.order_id}>
                                            <div className='order-meta'>
                                                <div className="left">
                                                    <div className='item'>
                                                        Order ID: <span className='click' onClick={() => copyToClipboard(order.order_id)}>{order.order_id}</span>
                                                    </div>
                                                    <div className='item'>
                                                        Placed on: <span>{new Date(order.created_at).toLocaleDateString('en-US', {
                                                            year: 'numeric',
                                                            month: 'long',
                                                            day: 'numeric'
                                                        }).replace(',', '')}</span>
                                                    </div>
                                                    <div className='item'>
                                                        Price: <span>{formatCurrency(order.total_price)}</span>
                                                    </div>
                                                    <div className='item'>
                                                        Status: <span>{order.status}</span>
                                                    </div>
                                                </div>
                                                <div className="right">
                                                    {
                                                        order.status === 'pending' ? (
                                                            <button onClick={() => cancelOrder(order.order_id)}>
                                                                Cancel Order
                                                            </button>
                                                        ) : null
                                                    }
                                                </div>
                                            </div>
                                            {order.items.map((item, idx) => (
                                                <div className='order_container' key={item.product_id + '-' + idx}>
                                                    <Link to={`/products/${item.product_id}`} className="img_container">
                                                        <img
                                                            src={
                                                                Array.isArray(item.images)
                                                                    ? `${BASE_URL}${item.images[0]}`
                                                                    : `https://via.placeholder.com/150`
                                                            }
                                                            alt={item.name}
                                                        />
                                                    </Link>
                                                    <div className="desc">
                                                        <Link to={`/products/${item.product_id}`} className="title">
                                                            {item.name}
                                                        </Link>
                                                        <p>Quantity: {item.quantity}</p>
                                                        <p>Price: {formatCurrency(item.price_each)}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )) : (
                                        <div className="empty">
                                            <span>No Orders Found</span>
                                        </div>
                                    )
                            }
                        </Fragment>
                    )}
                </div>
            </div>
        </Fragment>
    )
}

export default Orders