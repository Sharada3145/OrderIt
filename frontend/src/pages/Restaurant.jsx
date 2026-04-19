import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader";
import { fetchRestaurantDetails } from "../features/restaurantSlice";
import { fetchMenuByStore } from "../features/menuSlice";
import { fetchCart } from "../features/cartSlice";
import RestaurantMenu from "../components/RestaurantMenu";

const Restaurant = () => {
  const dispatch = useDispatch();
  const { storeId } = useParams();

  const { loading: restaurantLoading, restaurant } = useSelector((state) => state.restaurants);
  const { loading: menuLoading, menu } = useSelector((state) => state.menu);
  const { isAuthenticated } = useSelector((state) => state.user);

  const coordinates = restaurant?.location?.coordinates;
  const hasCoordinates = Array.isArray(coordinates) && coordinates.length === 2;
  const lng = hasCoordinates ? coordinates[0] : null;
  const lat = hasCoordinates ? coordinates[1] : null;

  const hasPhone = Boolean(restaurant?.phoneNumber);
  const telLink = hasPhone
    ? `tel:${restaurant.phoneNumber.replace(/[^+\d]/g, "")}`
    : "#";
  const mapsUrl = hasCoordinates
    ? `https://www.google.com/maps?q=${lat},${lng}`
    : "#";
  const embedMapUrl = hasCoordinates
    ? `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`
    : "";

  useEffect(() => {
    dispatch(fetchRestaurantDetails(storeId));
    dispatch(fetchMenuByStore(storeId));
    if (isAuthenticated) {
      dispatch(fetchCart());
    }
  }, [dispatch, storeId, isAuthenticated]);

  if (restaurantLoading || menuLoading) {
    return <Loader />;
  }

  return (
    <section className="container py-4">
      <div className="restaurant-header">
        <img src={restaurant?.images?.[0]?.url} alt={restaurant?.name} />
        <div>
          <h2>{restaurant?.name}</h2>
          <p>{restaurant?.address}</p>
          <p>
            {restaurant?.isVeg ? "Veg-friendly" : "Mixed menu"} | {restaurant?.ratings} rating
          </p>

          <div className="restaurant-utility-panel">
            <div className="utility-info-row">
              <span className="utility-label">
                <i className="fa-solid fa-phone" /> Phone
              </span>
              <span>{hasPhone ? restaurant.phoneNumber : "Phone not available"}</span>
            </div>

            <div className="utility-info-row">
              <span className="utility-label">
                <i className="fa-solid fa-location-dot" /> Location
              </span>
              <span>
                {hasCoordinates
                  ? `Lat ${lat?.toFixed(4)}, Lng ${lng?.toFixed(4)}`
                  : "Location unavailable"}
              </span>
            </div>

            <div className="utility-actions">
              {hasPhone ? (
                <a className="btn btn-success" href={telLink}>
                  <i className="fa-solid fa-phone-volume me-2" />
                  Call Restaurant
                </a>
              ) : (
                <button className="btn btn-secondary" disabled>
                  <i className="fa-solid fa-phone-slash me-2" />
                  Phone not available
                </button>
              )}

              {hasCoordinates ? (
                <a
                  className="btn btn-outline-dark"
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fa-solid fa-map-location-dot me-2" />
                  Open in Maps
                </a>
              ) : (
                <button className="btn btn-outline-secondary" disabled>
                  <i className="fa-solid fa-map-pin me-2" />
                  Map unavailable
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {hasCoordinates && (
        <div className="restaurant-map-card mt-3">
          <h5>
            <i className="fa-solid fa-map me-2" />
            Delivery Location Preview
          </h5>
          <iframe
            title={`Map for ${restaurant?.name}`}
            src={embedMapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}

      <RestaurantMenu menu={menu} />
    </section>
  );
};

export default Restaurant;
