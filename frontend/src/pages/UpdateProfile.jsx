import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateProfile } from "../features/userSlice";

const UpdateProfile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.user);

  const [avatarPreview, setAvatarPreview] = useState(user?.avatar?.url || "");
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
    avatar: ""
  });

  const fileChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      if (reader.readyState === 2) {
        setAvatarPreview(reader.result);
        setForm((prev) => ({ ...prev, avatar: reader.result }));
      }
    };
    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const result = await dispatch(updateProfile(form));
    if (!result.error) {
      navigate("/me");
    }
  };

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={submitHandler}>
        <h3>Update profile</h3>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="text"
          value={form.phoneNumber}
          onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
          required
        />
        <input type="file" accept="image/*" onChange={fileChange} />
        {avatarPreview && <img className="avatar-preview" src={avatarPreview} alt="avatar preview" />}
        <button className="btn btn-warning">Save</button>
      </form>
    </div>
  );
};

export default UpdateProfile;
