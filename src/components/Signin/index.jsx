import { Fragment, useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useToast } from "../../hooks/useToast";
import "react-toastify/ReactToastify.min.css";
import 'react-toastify/dist/ReactToastify.css';

import useAuth from '../../hooks/useAuth'
import useInput from '../../hooks/useInput'
import useAxiosPrivate from '../../hooks/useAxiosPrivate';
import { useAuth0 } from '@auth0/auth0-react';

const LOGIN_URL = '/api/auth/login'

const EMAIL_REGEX = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
const PWD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%]).{8,24}$/


const SignIn = () => {

    const { setAuth } = useAuth()
    const axiosPrivate = useAxiosPrivate()
    // const { loginWithRedirect } = useAuth0()

    const emailRef = useRef()
    const passRef = useRef()
    const navigate = useNavigate()
    const location = useLocation()

    const { successNotification, errorNotification } = useToast()

    const [email, resetEmail, emailAttribs] = useInput('email', '')
    const [emailFocus, setEmailFocus] = useState(false)

    // const [pass, resetPass, passAttribs] = useInput('password', '')
    const [pass, setPass] = useState('')
    const [passFocus, setPassFocus] = useState(false)

    const [validEmail, setValidEmail] = useState(false)
    const [validPass, setValidPass] = useState(false)

    useEffect(() => {
        setValidEmail(EMAIL_REGEX.test(email))
    }, [email])

    useEffect(() => {
        setValidPass(PWD_REGEX.test(pass))
    }, [pass])

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await axiosPrivate.post(
                LOGIN_URL,
                {
                    username: email,
                    password: pass,
                },
                { withCredentials: true }
            )
            const { accessToken, profileImage, username } = response?.data
            setAuth({ accessToken, profileImage, username })
            resetEmail()
            setPass('')

            setTimeout(() => {
                navigate('/', { state: { from: location }, replace: true })
            }, 100);

            successNotification("User logged in")
        } catch (err) {
            if (!err?.response) {
                console.log('No Server Response')
            } else if (err.reponse?.status === 400) {
                errorNotification('Missing Email or Password')
            } else if (err.response?.status === 401) {
                errorNotification('Unauthorized')
            } else if (err.response?.status === 403) {
                errorNotification('Invalid Username or Password')
            } else {
                errorNotification('Login Failed')
            }
        }

    }

    return (
        <Fragment>
            <div className='signin'>
                <div className='signin_container'>
                    <div className="container">
                        <div className="header">
                            <Link to='/'>
                                <img src="./images/logo_text_color.png" alt="Logo" />
                            </Link>
                        </div>
                        <div className="title">Log In to your account</div>
                        <div className="api_login">
                            <button className='google_btn' onClick={''}>
                                <div className="ico">
                                    <svg
                                        version="1.1"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 48 48"
                                        style={{ display: 'block' }}
                                        height={24}
                                        width={24}
                                    >
                                        <path
                                            fill="#EA4335"
                                            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                                        />
                                        <path
                                            fill="#4285F4"
                                            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                                        />
                                        <path
                                            fill="#FBBC05"
                                            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                                        />
                                        <path
                                            fill="#34A853"
                                            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                                        />
                                        <path fill="none" d="M0 0h48v48H0z" />
                                    </svg>
                                </div>
                                <span className="text google">
                                    Sign in with Google
                                </span>
                            </button>
                            <button className='apple_btn' onClick={''}>
                                <div className="ico">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" width="28" height="28">
                                        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                                    </svg>
                                </div>
                                <span className='text apple'>
                                    Sign in with Apple
                                </span>
                            </button>
                        </div>
                        <div className="separator">
                            <span>or</span>
                        </div>
                        <form className="signin_form" onSubmit={handleSubmit}>
                            <div className="input_container">
                                <span className="desc">
                                    Email<span>*</span>
                                    {emailFocus && email ? (
                                        <p className="suggestion">
                                            Please enter a valid email address (e.g., name@example.com).
                                        </p>
                                    ) : !validEmail && email ? (
                                        <p className="err">
                                            Invalid email format. Make sure it includes "@" and a domain like ".com".
                                        </p>
                                    ) : null}
                                </span>
                                <input
                                    ref={emailRef}
                                    type="text"
                                    name="email"
                                    {...emailAttribs}
                                    required
                                    aria-describedby='emailnote'
                                    onFocus={() => setEmailFocus(true)}
                                    onBlur={() => setEmailFocus(false)}
                                />
                            </div>
                            <div className="input_container">
                                <span className="desc">
                                    Password<span>*</span>
                                    {
                                        passFocus && pass ? (
                                            <p className="suggestion">
                                                Enter Your Password
                                            </p>
                                        ) : !validPass && pass ? (
                                            <p className="err">
                                                Password must be 8–24 characters and include uppercase, lowercase, a number, and a symbol (!@#$%).
                                            </p>
                                        ) : null
                                    }
                                </span>
                                <input
                                    ref={passRef}
                                    type="password"
                                    name="pass"
                                    // {...passAttribs}
                                    value={pass}
                                    onChange={e => setPass(e.target.value)}
                                    required
                                    aria-describedby='passnote'
                                    onFocus={() => setPassFocus(true)}
                                    onBlur={() => setPassFocus(false)}
                                />
                            </div>
                            <input type="submit" value="Sign In" disabled={!validEmail} />
                        </form>
                        <div className="signin_footer">Don't have an account? <Link to='/signup'>Sign Up</Link></div>
                    </div>
                </div>
                {
                    window.innerWidth > 768 ?
                        (
                            <div className="info"></div>
                        ) : null
                }
            </div>
        </Fragment>
    )
}

export default SignIn