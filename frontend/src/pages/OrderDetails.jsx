import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchOrderDetails } from "../features/orderSlice";
import Loader from "../components/Loader";

const OrderDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { loading, order } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchOrderDetails(id));
  }, [dispatch, id]);

  if (loading || !order) {
    return <Loader />;
  }

  return (
    <section className="container py-4">
      <h2>Order Details</h2>
      <div className="order-info-card">
        <p>
          <strong>Status:</strong> {order.orderStatus}
        </p>
        <p>
          <strong>Payment:</strong> {order.paymentInfo?.status}
        </p>
        <p>
          <strong>Total:</strong> ${order.finalTotal.toFixed(2)}
        </p>
        <p>
          <strong>Delivery:</strong> {order.deliveryInfo.address}, {order.deliveryInfo.city},{" "}
          {order.deliveryInfo.country}
        </p>
      </div>

      <div className="mt-3">
        <h5>Items</h5>
        {order.orderItems.map((item) => (
          <div className="cart-row" key={item.fooditem}>
            <img src={item.image} alt={item.name} />
            <div>
              <h6>{item.name}</h6>
              <p>
                {item.quantity} x ${item.price.toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OrderDetails;
