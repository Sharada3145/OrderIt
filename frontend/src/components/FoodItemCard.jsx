import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addCartItem, updateCartItem } from "../features/cartSlice";

const FoodItemCard = ({ item }) => {
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state.cart);

  const existing = cart?.items?.find((cartItem) => cartItem.foodItem?._id === item._id);

  const addItemHandler = () => {
    dispatch(addCartItem({ foodItemId: item._id, quantity: 1 }));
  };

  const updateHandler = (value) => {
    dispatch(updateCartItem({ foodItemId: item._id, quantity: value }));
  };

  return (
    <div className="food-card">
      <img src={item.images?.[0]?.url} alt={item.name} />
      <div className="food-content">
        <h6>{item.name}</h6>
        <div className="chip-row mb-2">
          <span className="chip">{item.isVeg ? "Veg" : "Non-Veg"}</span>
        </div>
        <p>{item.description}</p>
        <div className="food-meta">
          <span>${item.price.toFixed(2)}</span>
          {!existing ? (
            <button className="btn btn-sm btn-dark" onClick={addItemHandler}>
              Add to Cart
            </button>
          ) : (
            <div className="qty-box">
              <button onClick={() => updateHandler(Math.max(1, existing.quantity - 1))}>-</button>
              <span>{existing.quantity}</span>
              <button onClick={() => updateHandler(existing.quantity + 1)}>+</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodItemCard;
