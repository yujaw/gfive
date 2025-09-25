import React, { Fragment, useEffect, useState } from 'react'
import useAxiosPrivate from '../../hooks/useAxiosPrivate'
import useAuth from '../../hooks/useAuth'

const AccountInfo = () => {

    const [user, setUser] = useState({})

    const axiosPrivate = useAxiosPrivate()
    const { auth } = useAuth()

    useEffect(() => {
        const fetchData = async () => {
            try {
                await axiosPrivate
                    .get(`/api/users/one`)
                    .then((res) => {
                        setUser(res.data)
                    })
            } catch (err) {
                console.log(err)
            }
        }
        fetchData()
    }, [auth?.accessToken, axiosPrivate])

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await axiosPrivate
                .put('/api/users',
                    {
                        firstname: user?.fname,
                        lastname: user?.lname,
                        address: user?.address,
                        city: user?.city,
                        postalcode: user?.postalcode
                    }
                )
                .then(() => {
                    window.location.reload()
                })
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <Fragment>
            <div className='account-desc'>
                <div className='header'>
                    <div className="utils">
                        <div className="ico" />
                        <div className="ico" />
                        <div className="ico" />
                    </div>
                    <span>Account Info</span>
                </div>
                <div className='container'>
                    <div className='sub_container'>
                        <div className='title'>
                            Account
                        </div>
                        <div className='items'>
                            <input type='text' placeholder='First Name' value={user?.firstname} onChange={e => {
                                setUser((currItems) => { return { ...currItems, fname: e.target.value } })
                            }} />
                            <input type='text' placeholder='Last Name' value={user?.lastname} onChange={e => {
                                setUser((currItems) => { return { ...currItems, lname: e.target.value } })
                            }} />
                        </div>
                        <div className='items'>
                            <input type='text' placeholder='Address' value={user?.address} onChange={e => {
                                setUser((currItems) => { return { ...currItems, address: e.target.value } })
                            }} />
                            <input type='text' placeholder='City' value={user?.city} onChange={e => {
                                setUser((currItems) => { return { ...currItems, city: e.target.value } })
                            }} />
                        </div>
                        <div className='items'>
                            <input type='number' placeholder='Zip' value={user?.postalcode} onChange={e => {
                                setUser((currItems) => { return { ...currItems, postalcode: e.target.value } })
                            }} />
                        </div>
                    </div>
                    <div className='button'>
                        <button className='secondary' >Reset</button>
                        <button className='primary' onClick={handleSubmit}>Save</button>
                    </div>
                </div>
            </div>
        </Fragment>
    )
}

export default AccountInfo