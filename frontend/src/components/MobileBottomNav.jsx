import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const MobileBottomNav = () => {
  const { isAuthenticated } = useSelector((state) => state.user);
  const { cart } = useSelector((state) => state.cart);

  const totalItems = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const navItems = [
    { to: "/", label: "Home", icon: "fa-solid fa-house" },
    { to: "/cart", label: "Cart", icon: "fa-solid fa-cart-shopping", badge: totalItems },
    { to: "/orders", label: "Orders", icon: "fa-solid fa-receipt" },
    {
      to: isAuthenticated ? "/me" : "/users/login",
      label: isAuthenticated ? "Profile" : "Login",
      icon: isAuthenticated ? "fa-solid fa-user" : "fa-solid fa-right-to-bracket"
    }
  ];

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
      {navItems.map((item) => (
        <NavLink
          key={item.to + item.label}
          to={item.to}
          className={({ isActive }) =>
            `mobile-bottom-nav-item ${isActive ? "mobile-bottom-nav-item-active" : ""}`
          }
        >
          <span className="mobile-icon-wrap">
            <i className={item.icon} />
            {item.badge > 0 && <span className="mobile-badge">{item.badge}</span>}
          </span>
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default MobileBottomNav;
