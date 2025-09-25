import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import App from './components/App'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthProvider'
import Auth0ProviderWithHistory from './context/Auth0ProviderWithHistory'

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
    <StrictMode>
        <BrowserRouter>
            {/* <Auth0ProviderWithHistory> */}
                <AuthProvider>
                    <App />
                </AuthProvider>
            {/* </Auth0ProviderWithHistory> */}
        </BrowserRouter>
    </StrictMode>
)