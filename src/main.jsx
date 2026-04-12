import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { store } from './app/store.js'
import { Provider } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Contact from './pages/Contact.jsx'
import SignIn from './pages/SignIn.jsx'
import SignUp from './pages/SignUp.jsx'
import OtpVerification from './pages/OtpVerification.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import ResetPassword from './pages/ResetPassword.jsx'
import UserProfile from './pages/UserProfile.jsx'
import ChangePassword from './pages/ChangePassword.jsx'
import AuthGuard from './components/common/AuthGuard.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import Complaints from './pages/Complaints.jsx'
import './i18n.js';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      // public routes
      {
        path: '',
        element: <Home />
      },
      {
        path: '/sign-in',
        element: <SignIn />
      },
      {
        path: '/sign-up',
        element: <SignUp />
      },
      {
        path: '/otp-verification',
        element: <OtpVerification />
      },
      {
        path: '/forgot-password',
        element: <ForgotPassword />
      },
      {
        path: '/reset-password',
        element: <ResetPassword />
      },
      {
        path: '/product/:slug',
        element: <ProductDetail />
      },
      
      // protected routes
      {
        path: '/profile',
        element: (
          <AuthGuard>
            <UserProfile />
          </AuthGuard>
        )
      },
      {
        path: '/change-password',
        element: (
          <AuthGuard>
            <ChangePassword />
          </AuthGuard>
        )
      },
      {
        path: '/complaint',
        element: (
          <AuthGuard>
            <Complaints />
          </AuthGuard>
        )
      },
      {
        path: '/cart',
        element: (
          <AuthGuard>
            <Cart />
          </AuthGuard>
        )
      },
      {
        path: '/checkout',
        element: (
          <AuthGuard>
            <Checkout />
          </AuthGuard>
        )
      },
      {
        path: '/contact',
        element: (
          <AuthGuard>
            <Contact />
          </AuthGuard>
        )
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
