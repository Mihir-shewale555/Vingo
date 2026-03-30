import { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../firebase";
import { ClipLoader } from "react-spinners";
import { useDispatch } from "react-redux";
import { setUserData } from "../Redux/userSlice";

const SignIn = () => {
  const primrayColor = "#ff4d2d";
  const hoverColor = "#e64323";
  const bgColor = "#fff9f6";
  const borderColor = "#ddd";

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();

  const handleSignIn = async () => {
    setLoading(true);
    try {
      const result = await axios.post(
        "http://localhost:3000/api/auth/signin",
        {
          email,
          password,
        },
        { withCredentials: true },
      );
      dispatch(setUserData(result.data));
      setErr("");
      setLoading(false);
    } catch (error) {
      setErr(error.response.data.message);
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    try {
      const { data } = await axios.post(
        "http://localhost:3000/api/auth/googleAuth",
        {
          email: result.user.email,
        },
        { withCredentials: true },
      );
      dispatch(setUserData(data));
    } catch (error) {
      console.log(error.response.data);
    }
  };

  return (
    <>
      <div
        className="min-h-screen w-full flex items-center justify-center p-4"
        style={{ backgroundColor: bgColor }}
      >
        <div
          className={`bg-white rounded-xl shadow-lg w-full max-w-md p-8 border-[1px]`}
          style={{ border: `1px solid ${borderColor}` }}
        >
          <h1
            className={`text-3xl font-bold mb-2`}
            style={{ color: primrayColor }}
          >
            Vingo
          </h1>
          <p className="text-gray-600 mb-3">
            Sign In to get started with delicious food deliveries
          </p>

          {/* Email */}
          <div className="mb-3">
            <label
              htmlFor="Email"
              className="block text-gray-700 font-medium mb-1"
            >
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your Email"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none "
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ border: `1px solid ${borderColor}` }}
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label
              htmlFor="password"
              className="block text-gray-700 font-medium mb-1"
            >
              Password
            </label>
            <div className="relative">
              <input
                type={`${showPassword ? "text" : "password"}`}
                placeholder="Enter your Password"
                className="w-full border rounded-lg px-3 py-2 focus:outline-none "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ border: `1px solid ${borderColor}` }}
              />

              <button
                className="absolute top-2.5 right-3 text-xl text-gray-500 cursor-pointer"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {!showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
              </button>
            </div>
          </div>

          <div
            className="text-right mb-4 text-[#ff4d2d] font-medium cursor-pointer"
            onClick={() => navigate("/forget-password")}
          >
            Forget Password
          </div>

          <button
            className={`w-full mt-3 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 hover:bg-[${hoverColor}] bg-[#ff4d2d] text-white hover:bg-[hoverColor] cursor-pointer`}
            onClick={handleSignIn}
            disabled={loading}
          >
            {loading ? <ClipLoader size={"20px"} /> : "Sign In"}
          </button>
          {err && <p className="text-red-500 text-center my-[10px]">*{err}</p>}
          <button
            className="w-full mt-3 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 bordr-gray-400 hover:bg-gray-200 cursor-pointer"
            onClick={handleGoogleAuth}
          >
            <FcGoogle size={"20px"} />
            <span>Sign In with Google</span>
          </button>
          <p
            className="text-center mt-3 cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Want to create a new account ?{" "}
            <span className="text-[#ff4d2d] cursor-pointer">Sign up</span>
          </p>
        </div>
      </div>
    </>
  );
};

export default SignIn;
