import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearUserError, login } from "../features/userSlice";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, error } = useSelector((state) => state.user);

  const [form, setForm] = useState({ email: "", password: "" });

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => dispatch(clearUserError()), 2500);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [error, dispatch]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(login(form));
  };

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={submitHandler}>
        <h3>Welcome back</h3>
        {error && <p className="text-danger">{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button className="btn btn-warning">Login</button>
        <div className="auth-links">
          <Link to="/users/password/forgot">Forgot password?</Link>
          <Link to="/users/register">Create account</Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
