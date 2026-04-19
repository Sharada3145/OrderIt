import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Profile = () => {
  const { user } = useSelector((state) => state.user);

  return (
    <section className="container py-4">
      <div className="profile-card">
        <img src={user?.avatar?.url || "https://placehold.co/120"} alt={user?.name} />
        <div>
          <h3>{user?.name}</h3>
          <p>{user?.email}</p>
          <p>{user?.phoneNumber}</p>
          <div className="d-flex gap-2">
            <Link className="btn btn-dark btn-sm" to="/me/update">
              Edit Profile
            </Link>
            <Link className="btn btn-outline-dark btn-sm" to="/password/update">
              Change Password
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
