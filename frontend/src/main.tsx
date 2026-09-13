import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";

import './index.css'

import App from './App';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import AccountDashboard from './pages/AccountDashboard';
import RequireAuth from './components/RequireAuth';
import RedirectIfAuth from './components/RedirectIfAuth';
import { AuthProvider } from './hooks/useAuth';

function RootLayout() {
    return (
        <>
            <App />
            <Outlet />
        </>
    )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />}>
            <Route path='/' element={null} />
            <Route path='/login' element={
              <RedirectIfAuth><LoginPage /></RedirectIfAuth>
            } />
            <Route path='/signup' element={
              <RedirectIfAuth><SignupPage /></RedirectIfAuth>
            } />
          </Route>
          <Route path='/account' element={
            <RequireAuth><AccountDashboard /></RequireAuth>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>
);