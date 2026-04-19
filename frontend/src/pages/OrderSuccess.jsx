import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { createOrder } from "../features/orderSlice";

const OrderSuccess = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [placed, setPlaced] = useState(false);

  useEffect(() => {
    const create = async () => {
      const sessionId = searchParams.get("session_id");
      const deliveryInfo = JSON.parse(localStorage.getItem("orderitDeliveryInfo") || "{}");

      if (!sessionId || !deliveryInfo.address) {
        navigate("/cart");
        return;
      }

      const result = await dispatch(createOrder({ sessionId, deliveryInfo }));
      if (!result.error) {
        localStorage.removeItem("orderitDeliveryInfo");
        setPlaced(true);
      }
    };

    create();
  }, [dispatch, searchParams, navigate]);

  return (
    <section className="container py-5 text-center">
      <h2>{placed ? "Order Placed Successfully" : "Finalizing your order..."}</h2>
      {placed && (
        <Link to="/orders" className="btn btn-warning mt-3">
          View My Orders
        </Link>
      )}
    </section>
  );
};

export default OrderSuccess;
