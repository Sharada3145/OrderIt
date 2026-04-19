import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const Search = () => {
  const [searchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    const query = new URLSearchParams(window.location.search);
    if (keyword.trim()) {
      query.set("keyword", keyword.trim());
    } else {
      query.delete("keyword");
    }
    navigate(`/?${query.toString()}`);
  };

  return (
    <form className="search-box" onSubmit={submitHandler}>
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Search restaurants or address"
      />
      <button type="submit" className="btn btn-warning">
        <i className="fa fa-search" />
      </button>
    </form>
  );
};

export default Search;
