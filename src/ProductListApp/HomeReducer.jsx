import React, { useContext } from "react";
import ProductContext from "./Context/ProductContext";

export const initialState = {
  products: [
    { id: 1, name: "Laptop", price: 55000, category: "Electronics", rating: 4.5 },
    { id: 2, name: "T-Shirt", price: 800, category: "Fashion", rating: 4.0 },
    { id: 3, name: "Book", price: 450, category: "Education", rating: 4.8 },
    { id: 4, name: "Phone", price: 32000, category: "Electronics", rating: 4.2 },
  ],
  search: "",
  category: "All",
  priceAbove: 0,
  sortByPrice: null,
};

export function reducer(state, action) {
  switch (action.type) {
    case "SET_SEARCH":
      return { ...state, search: action.payload };
    case "SET_CATEGORY":
      return { ...state, category: action.payload };
    case "SET_PRICE_FILTER":
      return { ...state, priceAbove: 1000 };
    case "SORT_BY_PRICE":
      return { ...state, sortByPrice: action.payload };
    default:
      return state;
  }
}

function HomeReducer() {
  const { state, dispatch } = useContext(ProductContext);

  const filteredProducts = state.products

    .filter((product) =>
      product.name.toLowerCase().includes(state.search.toLowerCase())
    )
    .filter((product) =>
      state.category === "All" ? true : product.category === state.category
    )
    .filter((product) => product.price > state.priceAbove)

    .sort((a, b) =>
      state.sortByPrice === "asc" ? a.price - b.price : 0
    );

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4 text-xl font-bold text-violet-600">Product Listing</h1>

      <div className="d-flex gap-2 mb-4">
        <input
          className="form-control h-14"
          type="text"
          placeholder="Search by name"
          value={state.search}
          onChange={(e) =>
            dispatch({ type: "SET_SEARCH", payload: e.target.value })
          }
        />

        <select
          className="form-select h-14"
          value={state.category}
          onChange={(e) =>
            dispatch({ type: "SET_CATEGORY", payload: e.target.value })
          }
        >
          <option value="All">All Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Education">Education</option>
        </select>
      </div>

      <div className="mb-4 flex justify-center gap-3">
        <button
          className="btn btn-outline-info"
          onClick={() => dispatch({ type: "SET_PRICE_FILTER" })}
        >
          Price  greater than 1000
        </button>

        <button
          className="btn btn-outline-success "
          onClick={() => dispatch({ type: "SORT_BY_PRICE", payload: "asc" })}
        >
          Sort by Price (Low → High)
        </button>
      </div>

      <div className="row">
        {filteredProducts.map((product) => (
          <div className="col-md-4 mb-3 w-[300px]" key={product.id}>
            <div className="card">
              <div className="card-body bg-violet-500 border-red-600 rounded-lg ">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text">Category: {product.category}</p>
                <p className="card-text">Price: {product.price}</p>
                <p className="card-text">Rating: *{product.rating}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomeReducer;
