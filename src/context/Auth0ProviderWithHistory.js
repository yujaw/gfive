// src/context/Auth0ProviderWithHistory.jsx
import { Auth0Provider } from '@auth0/auth0-react'
import { useNavigate } from 'react-router-dom'

const Auth0ProviderWithHistory = ({ children }) => {
    const navigate = useNavigate()

    const domain = 'dev-wxmwdwabnuauuw1w.us.auth0.com'
    const clientId = 'qVgDoLEau1dXXCTi2Cp4NzLfoSbnLowC'

    const onRedirectCallback = (appState) => {
        navigate(appState?.returnTo || window.location.pathname)
    }

    return (
        <Auth0Provider
            domain={domain}
            clientId={clientId}
            authorizationParams={{ redirect_uri: window.location.origin }}
            onRedirectCallback={onRedirectCallback}
            useRefreshTokens={true}
            cacheLocation="localstorage"
        >
            {children}
        </Auth0Provider>
    )
}

export default Auth0ProviderWithHistory