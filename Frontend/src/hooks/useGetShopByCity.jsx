import React, { useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setShopInMyCity, setUserData } from "../Redux/userSlice";
import { setMyShopData } from "../Redux/ownerSlice";

const useGetShopByCity = () => {
  const dispatch = useDispatch();
  const { currentCity } = useSelector((state) => state.user);

  useEffect(() => {
    const fetchShop = async () => {
      try {
        const result = await axios.get(
          `http://localhost:3000/api/shop/get-by-city/${currentCity}`,
          {
            withCredentials: true,
          },
        );
        dispatch(setShopInMyCity(result.data));
        console.log(result.data);
      } catch (error) {
        console.log(error.response.data.message);
      }
    };
    fetchShop();
  }, [currentCity]);
};

export default useGetShopByCity;
