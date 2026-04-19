import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { forgotPassword } from "../features/userSlice";

const ForgotPassword = () => {
  const dispatch = useDispatch();
  const { message, error } = useSelector((state) => state.user);
  const [email, setEmail] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(forgotPassword(email));
  };

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={submitHandler}>
        <h3>Forgot password</h3>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button className="btn btn-warning">Send reset link</button>
        {message && <p className="text-success mt-2">{message}</p>}
        {error && <p className="text-danger mt-2">{error}</p>}
      </form>
    </div>
  );
};

export default ForgotPassword;
