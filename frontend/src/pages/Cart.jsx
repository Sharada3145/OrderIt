import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createPaymentSession } from "../features/orderSlice";
import { deleteCartItem, fetchCart, updateCartItem, clearCart } from "../features/cartSlice";
import Loader from "../components/Loader";

const Cart = () => {
  const dispatch = useDispatch();
  const { loading, cart } = useSelector((state) => state.cart);
  const { paymentUrl } = useSelector((state) => state.orders);

  const [deliveryInfo, setDeliveryInfo] = useState({
    address: "",
    city: "",
    phoneNo: "",
    postalCode: "",
    country: ""
  });

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  useEffect(() => {
    if (paymentUrl) {
      localStorage.setItem("orderitDeliveryInfo", JSON.stringify(deliveryInfo));
      window.location.href = paymentUrl;
    }
  }, [paymentUrl, deliveryInfo]);

  const pricing = useMemo(() => {
    const subtotal = cart?.items?.reduce(
      (sum, item) => sum + ((item.foodItem?.price || 0) * item.quantity),
      0
    ) || 0;
    const tax = Number((subtotal * 0.05).toFixed(2));
    const delivery = subtotal > 30 ? 0 : 5;
    return { subtotal, tax, delivery, total: subtotal + tax + delivery };
  }, [cart]);

  const checkoutHandler = () => {
    if (Object.values(deliveryInfo).some((field) => !field)) {
      return;
    }
    dispatch(createPaymentSession());
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <section className="container py-4">
      <h2>My Cart</h2>
      {!cart?.items?.length ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            {cart.items.filter((item) => item.foodItem).map((item) => (
              <div className="cart-row" key={item.foodItem._id}>
                <img src={item.foodItem.images?.[0]?.url} alt={item.foodItem.name} />
                <div className="cart-item-info">
                  <h6>{item.foodItem.name}</h6>
                  <p>${item.foodItem.price.toFixed(2)}</p>
                </div>
                <div className="cart-item-controls">
                  <div className="qty-box">
                    <button
                      onClick={() =>
                        dispatch(
                          updateCartItem({
                            foodItemId: item.foodItem._id,
                            quantity: Math.max(1, item.quantity - 1)
                          })
                        )
                      }
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() =>
                        dispatch(
                          updateCartItem({ foodItemId: item.foodItem._id, quantity: item.quantity + 1 })
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => dispatch(deleteCartItem(item.foodItem._id))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            {cart.items.some((item) => !item.foodItem) && (
              <div className="alert alert-warning">
                ⚠️ Some items in your cart are no longer available. 
                <button 
                  className="btn btn-sm btn-warning ms-2"
                  onClick={() => dispatch(clearCart())}
                >
                  Clear Cart
                </button>
              </div>
            )}
          </div>
          <div className="col-lg-4">
            <div className="checkout-card">
              <h5>Delivery Information</h5>
              <input
                placeholder="Address"
                value={deliveryInfo.address}
                onChange={(e) => setDeliveryInfo({ ...deliveryInfo, address: e.target.value })}
              />
              <input
                placeholder="City"
                value={deliveryInfo.city}
                onChange={(e) => setDeliveryInfo({ ...deliveryInfo, city: e.target.value })}
              />
              <input
                placeholder="Phone"
                value={deliveryInfo.phoneNo}
                onChange={(e) => setDeliveryInfo({ ...deliveryInfo, phoneNo: e.target.value })}
              />
              <input
                placeholder="Postal Code"
                value={deliveryInfo.postalCode}
                onChange={(e) => setDeliveryInfo({ ...deliveryInfo, postalCode: e.target.value })}
              />
              <input
                placeholder="Country"
                value={deliveryInfo.country}
                onChange={(e) => setDeliveryInfo({ ...deliveryInfo, country: e.target.value })}
              />

              <div className="price-list">
                <p>Subtotal: ${pricing.subtotal.toFixed(2)}</p>
                <p>Tax: ${pricing.tax.toFixed(2)}</p>
                <p>Delivery: ${pricing.delivery.toFixed(2)}</p>
                <h6>Total: ${pricing.total.toFixed(2)}</h6>
              </div>

              <button className="btn btn-dark w-100" onClick={checkoutHandler}>
                Proceed to Stripe Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Cart;
