import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchMyOrders } from "../features/orderSlice";
import Loader from "../components/Loader";

const ListOrders = () => {
  const dispatch = useDispatch();
  const { loading, orders } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  if (loading) {
    return <Loader />;
  }

  return (
    <section className="container py-4">
      <h2>My Orders</h2>
      {!orders.length ? (
        <p>No orders yet.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-bordered bg-white">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Status</th>
                <th>Total</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{order._id}</td>
                  <td>{order.orderStatus}</td>
                  <td>${order.finalTotal.toFixed(2)}</td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>
                    <Link to={`/orders/${order._id}`} className="btn btn-sm btn-dark">
                      Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default ListOrders;
