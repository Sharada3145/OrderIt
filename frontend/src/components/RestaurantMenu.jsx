import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FoodItemCard from "./FoodItemCard";

const RestaurantMenu = ({ menu }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilter = searchParams.get("filter");
  const [filterType, setFilterType] = useState(
    initialFilter === "veg" || initialFilter === "nonVeg" ? initialFilter : "all"
  );

  useEffect(() => {
    const urlFilter = searchParams.get("filter");
    if (urlFilter === "veg" || urlFilter === "nonVeg") {
      setFilterType(urlFilter);
    } else {
      setFilterType("all");
    }
  }, [searchParams]);

  const updateFilter = (nextFilter) => {
    setFilterType(nextFilter);

    const nextParams = new URLSearchParams(searchParams);
    if (nextFilter === "all") {
      nextParams.delete("filter");
    } else {
      nextParams.set("filter", nextFilter);
    }
    setSearchParams(nextParams);
  };

  if (!menu?.menu?.length) {
    return <p className="mt-3">Menu not available yet.</p>;
  }

  const filteredCategories = useMemo(
    () =>
      menu.menu
        .map((category) => ({
          ...category,
          items: category.items.filter((item) => {
            if (filterType === "veg") return item.isVeg;
            if (filterType === "nonVeg") return !item.isVeg;
            return true;
          })
        }))
        .filter((category) => category.items.length > 0),
    [menu, filterType]
  );

  return (
    <div className="menu-wrap">
      <div className="menu-filter-bar">
        <button
          className={`btn btn-sm ${filterType === "all" ? "btn-dark" : "btn-outline-dark"}`}
          onClick={() => updateFilter("all")}
        >
          Show All
        </button>
        <button
          className={`btn btn-sm ${filterType === "veg" ? "btn-success" : "btn-outline-success"}`}
          onClick={() => updateFilter("veg")}
        >
          Veg Only
        </button>
        <button
          className={`btn btn-sm ${filterType === "nonVeg" ? "btn-danger" : "btn-outline-danger"}`}
          onClick={() => updateFilter("nonVeg")}
        >
          Non-Veg Only
        </button>
      </div>

      {!filteredCategories.length && (
        <p className="mt-3">No items found for this filter.</p>
      )}

      {filteredCategories.map((category) => {
        const vegItems = category.items.filter((item) => item.isVeg);
        const nonVegItems = category.items.filter((item) => !item.isVeg);

        return (
          <section key={category.category} className="menu-category">
            <h4>{category.category}</h4>

            {!!vegItems.length && (
              <>
                <h6 className="mt-2">Veg</h6>
                <div className="food-grid">
                  {vegItems.map((item) => (
                    <FoodItemCard key={item._id} item={item} />
                  ))}
                </div>
              </>
            )}

            {!!nonVegItems.length && (
              <>
                <h6 className="mt-3">Non-Veg</h6>
                <div className="food-grid">
                  {nonVegItems.map((item) => (
                    <FoodItemCard key={item._id} item={item} />
                  ))}
                </div>
              </>
            )}
          </section>
        );
      })}
    </div>
  );
};

export default RestaurantMenu;
