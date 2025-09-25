import { Fragment, useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useToast from '../../hooks/useToast'
import useInput from '../../hooks/useInput'
import axios from '../../api/axios'
import "react-toastify/ReactToastify.min.css"
import 'react-toastify/dist/ReactToastify.css'

const USER_REGEX = /^[A-Za-z]{4,24}$/
const PWD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%]).{8,24}$/
const EMAIL_REGEX = /^(([^<>()[\]\\.,:\s@"]+(\.[^<>()[\]\\.,:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
const REGISTER_URL = '/api/auth/signup'

const Signup = () => {

    const navigate = useNavigate()

    const fnameRef = useRef()
    const lnameRef = useRef()
    const emailRef = useRef()
    const pwdRef = useRef()
    const matchRef = useRef()
    const errRef = useRef()

    const [fname, resetFname, fnameAttribs] = useInput('fname', '')
    const [validFname, setValidFname] = useState(false)
    const [fnameFocus, setFnameFocus] = useState(false)

    const [lname, resetLname, lnameAttribs] = useInput('lname', '')
    const [validLname, setValidLname] = useState(false)
    const [lnameFocus, setLnameFocus] = useState(false)

    const [email, resetEmail, emailAttribs] = useInput('email', '')
    const [validEmail, setValidEmail] = useState(false)
    const [emailFocus, setEmailFocus] = useState(false)

    // const [pwd, resetPwd, pwdAttribs] = useInput('pwd', '')
    const [pwd, setPwd] = useState('')
    const [validPwd, setValidPwd] = useState(false)
    const [pwdFocus, setPwdFocus] = useState(false)

    // const [matchPwd, resetMatchPwd, matchPwdAttribs] = useInput('matchPwd', '')
    const [matchPwd, setMatchPwd] = useState('')
    const [validMatchPwd, setValidMatchPwd] = useState(false)
    const [matchPwdFocus, setMatchPwdFocus] = useState(false)

    const [check, setCheck] = useState(false)
    const [errMsg, setErrMsg] = useState('errmsg')

    const { errorNotification, successNotification } = useToast()

    useEffect(() => {
        setValidEmail(EMAIL_REGEX.test(email))
    }, [email])

    useEffect(() => {
        setValidFname(USER_REGEX.test(fname))
    }, [fname])

    useEffect(() => {
        setValidLname(USER_REGEX.test(lname))
    }, [lname])

    useEffect(() => {
        setValidPwd(PWD_REGEX.test(pwd))
    }, [pwd])

    useEffect(() => {
        setValidMatchPwd(pwd === matchPwd)
    }, [pwd, matchPwd])

    useEffect(() => {
        setErrMsg('')
    }, [email, pwd, matchPwd])

    const handleSubmit = async (e) => {
        e.preventDefault()

        const emailValid = EMAIL_REGEX.test(email)
        const fnameValid = USER_REGEX.test(fname)
        const lnameValid = USER_REGEX.test(lname)
        const pwdValid = PWD_REGEX.test(pwd)

        if (!emailValid || !fnameValid || !lnameValid || !pwdValid) {
            return errorNotification('Invalid Input')
        }

        if (!check) {
            return errorNotification('You must agree to our privacy policy and terms of service to continue')
        }

        postData(fname, lname, email, pwd)
    }

    const postData = async (fname, lname, email, pwd) => {
        try {
            await axios.post(REGISTER_URL, {
                fname,
                lname,
                username: email,
                password: pwd
            })

            resetFname()
            resetLname()
            resetEmail()
            setPwd('')
            setMatchPwd('')

            setTimeout(() => {
                navigate('/')
            }, 100)
            successNotification("User Registered Successfully")
        } catch (err) {
            errorNotification(err.response?.data?.message || "Registration failed")
        }
    }

    return (
        <Fragment>
            <div className='signup'>
                {
                    window.innerWidth > 768 ?
                        (
                            <div className="info"></div>
                        ) : null
                }
                <div className="signup_container">
                    <div className="container">
                        <div className="header">
                            <Link to='/'>
                                <img src="./images/logo_text_color.png" alt="Logo" />
                            </Link>
                        </div>
                        <div className="title">Create your account</div>
                        <div className="api_login">
                            <button className='google_btn' onClick={() => ({ connection: 'google-oauth2', screen_hint: 'signup' })}>
                                <div className="ico">
                                    {/* <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512" width="24" height="24">
                                        <path d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z" />
                                    </svg> */}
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
                            <button className='apple_btn' onClick={() => ({ connection: 'apple', screen_hint: 'signup' })}>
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
                        <p ref={errRef} className={errMsg ? "errmsg" : "offscreen"} aria-live="assertive">{errMsg}</p>
                        <form className="signup_form" onSubmit={handleSubmit}>
                            <div className="input_container">
                                <span className="desc">
                                    First Name <span>*</span>
                                    {fnameFocus && fname ? (
                                        <p className="suggestion">
                                            First name must be 4–24 characters and contain letters only.
                                        </p>
                                    ) : !validFname && fname ? (
                                        <p className="err">
                                            Invalid format. Use only letters (no numbers or symbols). Length must be 4–24 characters.
                                        </p>
                                    ) : null}
                                </span>
                                <input
                                    ref={fnameRef}
                                    type="text"
                                    name="fname"
                                    {...fnameAttribs}
                                    required
                                    aria-describedby="fnamenote"
                                    onFocus={() => setFnameFocus(true)}
                                    onBlur={() => setFnameFocus(false)}
                                />
                            </div>
                            <div className="input_container">
                                <span className="desc">
                                    Last Name <span>*</span>
                                    {lnameFocus && lname ? (
                                        <p className="suggestion">
                                            Last name must be 4–24 characters and contain letters only.
                                        </p>
                                    ) : !validLname && lname ? (
                                        <p className="err">
                                            Invalid format. Use only letters (no numbers or symbols). Length must be 4–24 characters.
                                        </p>
                                    ) : null}
                                </span>
                                <input ref={lnameRef}
                                    // autoComplete='off'
                                    type="text"
                                    name="lname"
                                    {...lnameAttribs}
                                    required
                                    aria-describedby="lnamenote"
                                    onFocus={() => setLnameFocus(true)}
                                    onBlur={() => setLnameFocus(false)}
                                />
                            </div>
                            <div className="input_container">
                                <span className="desc">
                                    Email Address <span>*</span>
                                    {emailFocus && email ? (
                                        <p className="suggestion">
                                            (e.g., name@example.com).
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
                                    aria-describedby="emailnote"
                                    onFocus={() => setEmailFocus(true)}
                                    onBlur={() => setEmailFocus(false)}
                                />
                            </div>
                            <div className="input_container">
                                <span className="desc">
                                    Password <span>*</span>
                                    {pwdFocus && pwd ? (
                                        <p className="suggestion">
                                            Use 8–24 characters with at least one uppercase letter, one lowercase letter, one number, and one symbol (!@#$%).
                                        </p>
                                    ) : !validPwd && pwd ? (
                                        <p className="err">
                                            Password must be 8–24 characters and include uppercase, lowercase, a number, and a symbol (!@#$%).
                                        </p>
                                    ) : null}
                                </span>
                                <input
                                    ref={pwdRef}
                                    type="password"
                                    name="pass"
                                    value={pwd}
                                    onChange={e => setPwd(e.target.value)}
                                    required
                                    aria-describedby="passnote"
                                    onFocus={() => setPwdFocus(true)}
                                    onBlur={() => setPwdFocus(false)}
                                />
                            </div>
                            <div className="input_container">
                                <span className="desc">
                                    Confirm Password <span>*</span>
                                    {
                                        matchPwdFocus && matchPwd ? (
                                            <p className="suggestion">
                                                Re-enter your password exactly as above to confirm.
                                            </p>
                                        ) : !validMatchPwd && matchPwd ? (
                                            <p className="err">
                                                Passwords do not match. Please make sure both fields are identical.
                                            </p>
                                        ) : null
                                    }
                                </span>
                                <input
                                    ref={matchRef}
                                    type="password"
                                    name="c_pass"
                                    value={matchPwd}
                                    onChange={e => setMatchPwd(e.target.value)}
                                    required
                                    aria-describedby="cpassnote"
                                    onFocus={() => setMatchPwdFocus(true)}
                                    onBlur={() => setMatchPwdFocus(false)}
                                />
                            </div>
                            <div className="terms_container">
                                <input
                                    type="checkbox"
                                    name="check"
                                    checked={check}
                                    onChange={() => setCheck(!check)}
                                />
                                <span className='desc'>I accept the <Link to='/privacy'>Privacy Policy</Link> and the <Link to='/terms'>Terms of Service</Link></span>
                            </div>
                            <input
                                type="submit"
                                disabled={!check}
                                value="Sign Up"
                            />
                        </form>
                        <div className="signup_footer">Have an account? <Link to='/signin'>Log in Now</Link></div>
                    </div>
                </div>
            </div>
        </Fragment>
    )
}

export default Signup