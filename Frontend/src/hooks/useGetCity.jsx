import React, { useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import {
  setCurrentAddress,
  setCurrentCity,
  setCurrentState,
} from "../Redux/userSlice";

const useGetCity = () => {
  const dispatch = useDispatch();
  const apiKey = import.meta.env.VITE_GEOAPIKEY;
  const userData = useSelector((state) => state.user);

  useEffect(() => {
    try {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        const result = await axios.get(
          `https://api.geoapify.com/v1/geocode/reverse?lat=${latitude}&lon=${longitude}&format=json&apiKey=${apiKey}`,
        );
        dispatch(setCurrentCity(result?.data?.results[0]?.city));
        dispatch(setCurrentState(result?.data?.results[0]?.state));
        dispatch(
          setCurrentAddress(
            result?.data?.results[0]?.address_line2 ||
              result?.data?.results[0]?.address_line2,
          ),
        );
        // console.log(result?.data);
      });
    } catch (error) {
      console.log(error.response.data.message);
    }
  }, [userData]);
};

export default useGetCity;
