import React, { useReducer } from "react";
import ProductContext from "./ProductContext";
import { reducer, initialState } from "../HomeReducer";

function ProductProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
}

export default ProductProvider;
