import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import Search from "./Search";
import { logout } from "../features/userSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.user);
  const { cart } = useSelector((state) => state.cart);

  const totalItems = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const logoutHandler = async () => {
    await dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="top-nav">
      <div className="container nav-inner">
        <Link to="/" className="logo-mark">
          <span>Order</span>It
        </Link>

        <Search />

        <div className="nav-actions">
          <Link to="/cart" className="cart-chip">
            <i className="fa fa-cart-shopping" />
            <span>{totalItems}</span>
          </Link>

          {!isAuthenticated ? (
            <Link to="/users/login" className="btn btn-warning btn-sm fw-semibold">
              Login
            </Link>
          ) : (
            <div className="d-flex align-items-center gap-2">
              <Link to="/me" className="btn btn-light btn-sm">
                {user?.name || "Profile"}
              </Link>
              <Link to="/orders" className="btn btn-outline-light btn-sm">
                Orders
              </Link>
              <button className="btn btn-warning btn-sm" onClick={logoutHandler}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
