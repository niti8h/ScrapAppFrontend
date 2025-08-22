import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Routes, Route, Link } from "react-router-dom"

import './App.css'
import Home from './Home'
import Welcome from './pages/Welcome'
import Login from './pages/Login'
import MainLayout from './MainLayout'
import SchedulePage from './pages/Schedule'
import OrdersPage from './pages/Orders'
import RatesPage from './pages/Rates'
import ProfilePage from './pages/Profile'
import EditProfilePage from './pages/EditProfile'
import BankDetailsPage from './pages/BankDetails'
import HelpSupportPage from './pages/HelpSupportPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import AboutPage from './pages/AboutPage'
import NotificationsPage from './pages/NotificationsPage'
function App() {
   const [welcomeCompleted, setWelcomeCompleted] = useState(false)
useEffect(() => {
    const completed = localStorage.getItem('welcomeCompleted') === 'true';
    setWelcomeCompleted(completed);
  }, []);
  return (
    <>
      <Routes>

        <Route path="/" element={welcomeCompleted ? <Login /> : <Welcome />
          } />
          <Route path="/login" element={<Login />}/>
         <Route path="/user" element={<MainLayout />}>

            <Route path="home" element={<Home />}/>
            <Route path="schedule" element={<SchedulePage />}/>
            <Route path="orders" element={<OrdersPage />}/>
            <Route path="rates" element={<RatesPage />}/>
            <Route path="profile" element={<ProfilePage />}/>
            <Route path="edit-profile" element={<EditProfilePage />}/>
            <Route path="bankdetails" element={<BankDetailsPage />}/>
            <Route path="help" element={<HelpSupportPage />}/>
            <Route path="privacy" element={<PrivacyPolicyPage />}/>
            <Route path="about" element={<AboutPage />}/>
            <Route path="notifications" element={<NotificationsPage />}/>

            
         </Route>

       </Routes> 
    </>
  )
}

export default App
