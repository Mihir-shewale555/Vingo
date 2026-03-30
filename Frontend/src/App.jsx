import { Navigate, Route, Routes } from "react-router-dom";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import "./index.css";
import ForgetPassword from "./pages/Forgetpassword";
import UseGetCurrentUser from "./hooks/UseGetCurrentUser";
import { useSelector } from "react-redux";
import useGetCity from "./hooks/useGetCity";
import Home from "./pages/Home";
import useGetMyShop from "./hooks/useGetMyShop";
import CreateEditShop from "./pages/CreateEditShop";
import OwnerDashBoard from "./Components/OwnerDashBoard";
import AddItem from "./pages/AddItem";
import EditItem from "./pages/EditItem";
import useGetShopByCity from "./hooks/useGetShopByCity";

const App = () => {
  UseGetCurrentUser();
  useGetCity();
  useGetMyShop();
  useGetShopByCity();
  const { userData } = useSelector((state) => state.user);
  const { myShopData } = useSelector((state) => state.owner);
  return (
    <Routes>
      <Route
        path="/signup"
        element={!userData ? <SignUp /> : <Navigate to={"/"} />}
      />
      <Route
        path="/signin"
        element={!userData ? <SignIn /> : <Navigate to={"/"} />}
      />
      <Route
        path="/forget-password"
        element={!userData ? <ForgetPassword /> : <Navigate to={"/"} />}
      />
      <Route
        path="/"
        element={userData ? <Home /> : <Navigate to={"/signin"} />}
      />
      <Route
        path="/create-edit-shop"
        element={userData ? <CreateEditShop /> : <Navigate to={"/signin"} />}
      />
      <Route
        path="/add-form"
        element={userData ? <AddItem /> : <Navigate to={"signin"} />}
      />
      <Route
        path="/edit-items/:itemId"
        element={userData ? <EditItem /> : <Navigate to={"/signin"} />}
      />
    </Routes>
  );
};

export default App;
