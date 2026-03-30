import React from "react";
import UserDashBoard from "../Components/userDashBoard";
import OwnerDashBoard from "../Components/OwnerDashBoard";
import DeliveryBoy from "../Components/DeliveryBoy";
import { useSelector } from "react-redux";

const Home = () => {
  const { userData } = useSelector((state) => state.user);

  return (
    <div className="w-[100%] min-h-[100vh] pt-[100px] flex flex-col items-center bg-[#fff9f6]">
      {userData.role == "user" && <UserDashBoard />}
      {userData.role == "owner" && <OwnerDashBoard />}
      {userData.role == "deliveryBoy" && <DeliveryBoy />}
    </div>
  );
};

export default Home;
