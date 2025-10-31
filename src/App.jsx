import "./App.css";
import Employee from "./pages/Employee";
import DetailPage from "./pages/DetailPage";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import HomeReducer from "./ProductListApp/HomeReducer";
import ProductProvider from "./ProductListApp/Context/ProductProvider";
import Profile from "./My_profile_page/Profile";
function App() {
  return (
      // <Routes>
      //   <Route path="/" element={<Employee />} />
      //   <Route path="/dashboard/users/:id" element={<DetailPage />} />
      // </Routes>
  //  <ProductProvider>
  //     <HomeReducer />
  //   </ProductProvider>

  <Profile />
  );
}

export default App;
