import React, { useEffect } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setUserData } from "../Redux/userSlice";
import { setMyShopData } from "../Redux/ownerSlice";

const useGetMyShop = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchShop = async () => {
      try {
        const result = await axios.get(
          `http://localhost:3000/api/shop/get-my`,
          {
            withCredentials: true,
          },
        );
        dispatch(setMyShopData(result.data));
      } catch (error) {
        console.log(error.response.data.message);
      }
    };
    fetchShop();
  }, []);
};

export default useGetMyShop;
