import React, { useEffect } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setUserData } from "../Redux/userSlice";

const UseGetCurrentUser = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const result = await axios.get(
          `http://localhost:3000/api/user/current`,
          {
            withCredentials: true,
          },
        );
        dispatch(setUserData(result?.data));
      } catch (error) {
        console.log(error.response.data.message);
      }
    };
    fetchUser();
  }, []);
};

export default UseGetCurrentUser;
