import React from "react";
import { createBrowserRouter } from "react-router-dom";

import App from "./App";
import Home from "./pages/Home";
import Restaurant from "./pages/Restaurant";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import NewPassword from "./pages/NewPassword";
import Profile from "./pages/Profile";
import UpdateProfile from "./pages/UpdateProfile";
import UpdatePassword from "./pages/UpdatePassword";
import Cart from "./pages/Cart";
import OrderSuccess from "./pages/OrderSuccess";
import ListOrders from "./pages/ListOrders";
import OrderDetails from "./pages/OrderDetails";
import ProtectedRoute from "./components/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "restaurants/:storeId", element: <Restaurant /> },
      { path: "users/login", element: <Login /> },
      { path: "users/register", element: <Register /> },
      { path: "users/password/forgot", element: <ForgotPassword /> },
      { path: "users/password/reset/:token", element: <NewPassword /> },
      {
        path: "me",
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        )
      },
      {
        path: "me/update",
        element: (
          <ProtectedRoute>
            <UpdateProfile />
          </ProtectedRoute>
        )
      },
      {
        path: "password/update",
        element: (
          <ProtectedRoute>
            <UpdatePassword />
          </ProtectedRoute>
        )
      },
      {
        path: "cart",
        element: (
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        )
      },
      {
        path: "order/success",
        element: (
          <ProtectedRoute>
            <OrderSuccess />
          </ProtectedRoute>
        )
      },
      {
        path: "orders",
        element: (
          <ProtectedRoute>
            <ListOrders />
          </ProtectedRoute>
        )
      },
      {
        path: "orders/:id",
        element: (
          <ProtectedRoute>
            <OrderDetails />
          </ProtectedRoute>
        )
      }
    ]
  }
]);

export default router;
