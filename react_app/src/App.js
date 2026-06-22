import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import RestaurantList from './pages/RestaurantList';
import RestaurantDetails from './pages/RestaurantDetails';
import { ThemeProvider } from './context/ThemeContext';
import Login from './pages/LoginForm';
import Register from './pages/Register';
import OrderHistory from './components/OrderHistory';
import OrderSuccess from './pages/OrderSuccess';
import { UserRoute, OwnerRoute} from './components/ProtectedRoute';
import OwnerHomePage from './pages/OwnerHomePage';
import Profile from './pages/Profile';
import OwnerManagement from './components/OwnerManagement';

// main App entry point: configures the router and theme
function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
            {/* main Layout wrapper for pages that share a header/footer */}
            <Route path="/" element={<Layout />}>
                <Route index element={<RestaurantList />} />
                {/* public routes */}
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
                <Route path="register-owner" element={<Register />} />
                <Route path="restaurant/:id" element={<RestaurantDetails />} />
                {/* protected routes: only accessible by specific roles */}
                {/* owner management: accessible only by logged-in business owners */}
                <Route 
                    path="restaurant/:id/manage" 
                    element={
                        <OwnerRoute>
                            <OwnerManagement />
                        </OwnerRoute>
                    } 
                />
                {/* user history: accessible only by logged-in customers */}
                <Route 
                    path="orders" 
                    element={
                        <UserRoute>
                            <OrderHistory />
                        </UserRoute>
                    } 
                />
                {/* order success: accessible only by logged-in customers */}
                <Route 
                    path="order-success" 
                    element={
                        <UserRoute>
                            <OrderSuccess />
                        </UserRoute>
                    } 
                />
                {/* owner home page: landing page for registered restaurant owners */}
                <Route
                    path="owner-home-page" 
                    element={
                        <OwnerRoute>
                            <OwnerHomePage />
                        </OwnerRoute>
                    } 
                />
                {/* user profile: accessible only by logged-in customers */}
                <Route
                    path="profile" 
                    element={
                        <UserRoute>
                            <Profile />
                        </UserRoute>
                    } />
            </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;