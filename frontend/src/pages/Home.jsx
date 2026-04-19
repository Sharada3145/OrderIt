import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import { fetchRestaurants } from "../features/restaurantSlice";
import Loader from "../components/Loader";

const Home = () => {
  const dispatch = useDispatch();
  const { loading, restaurants } = useSelector((state) => state.restaurants);
  const [searchParams, setSearchParams] = useSearchParams();

  const keyword = searchParams.get("keyword") || "";
  const isVeg = searchParams.get("isVeg") || "";
  const sort = searchParams.get("sort") || "";

  useEffect(() => {
    dispatch(fetchRestaurants({ keyword, isVeg, sort }));
  }, [dispatch, keyword, isVeg, sort]);

  const setFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value === "") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  return (
    <section className="container py-4">
      <div className="hero-panel">
        <h1>Fast food delivery with curated local kitchens.</h1>
        <p>Discover, filter, and order in under 60 seconds.</p>
      </div>

      <div className="filter-row">
        <button
          className={`btn ${isVeg === "true" ? "btn-success" : "btn-outline-success"}`}
          onClick={() => setFilter("isVeg", isVeg === "true" ? "" : "true")}
        >
          Veg Only
        </button>
        <button className="btn btn-outline-dark" onClick={() => setFilter("sort", "rating")}>
          Sort by Rating
        </button>
        <button className="btn btn-outline-dark" onClick={() => setFilter("sort", "reviews")}>
          Sort by Reviews
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : !restaurants.length ? (
        <div className="empty-state">No restaurants found for the current filters.</div>
      ) : (
        <div className="restaurant-grid">
          {restaurants.map((restaurant) => (
            <Link
              className="restaurant-card"
              to={`/restaurants/${restaurant._id}`}
              key={restaurant._id}
            >
              <img src={restaurant.images?.[0]?.url} alt={restaurant.name} />
              <div className="card-body">
                <h5>{restaurant.name}</h5>
                <p>{restaurant.address}</p>
                <div className="chip-row">
                  <span className="chip">{restaurant.isVeg ? "Veg" : "Mixed"}</span>
                  <span className="chip">{restaurant.ratings} stars</span>
                  <span className="chip">{restaurant.numOfReviews} reviews</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};

export default Home;
