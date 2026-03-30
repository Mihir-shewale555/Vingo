import { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../firebase";
// import { serverUrl } from "../App";
import { ClipLoader } from "react-spinners";
import { useDispatch } from "react-redux";
import { setUserData } from "../Redux/userSlice";

const SignUp = () => {
  const primrayColor = "#ff4d2d";
  const hoverColor = "#e64323";
  const bgColor = "#fff9f6";
  const borderColor = "#ddd";

  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");

  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const dispatch = useDispatch();

  const handleSignUp = async () => {
    setLoading(true);
    try {
      let result = await axios.post(
        "http://localhost:3000/api/auth/signup",
        {
          fullName,
          email,
          role,
          password,
          mobile,
        },

        { withCredentials: true },
      );
      dispatch(setUserData(result.data));
      setErr("");
      setLoading(false);
    } catch (error) {
      setErr(error?.response?.data?.message);
    }
  };

  const handleGoogleAuth = async () => {
    if (!mobile) {
      return setErr("Mobile no is required");
    }
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    try {
      const { data } = await axios.post(
        "http://localhost:3000/api/auth/googleAuth",
        {
          fullName: result.user.displayName,
          email: result.user.email,
          role,
          mobile,
        },
        { withCredentials: true },
      );
      dispatch(setUserData(data));
    } catch (error) {
      setErr(error?.response?.data?.message);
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
            Create your account to get started with delicious food deliveries
          </p>
          {/* fullName */}
          <div className="mb-3">
            <label
              htmlFor="fullName"
              className="block text-gray-700 font-medium mb-1"
            >
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your Full Name"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none "
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              style={{ border: `1px solid ${borderColor}` }}
              required
            />
          </div>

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
          {/* mobile */}
          <div className="mb-3">
            <label
              htmlFor="mobile"
              className="block text-gray-700 font-medium mb-1"
            >
              Mobile
            </label>
            <input
              type="text"
              placeholder="Enter your Mobile Number"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none "
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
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
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

          {/* role */}
          <div className="mb-3">
            <label
              htmlFor="role"
              className="block text-gray-700 font-medium mb-1"
            >
              Role
            </label>
            <div className="flex gap-2">
              {["user", "owner", "deliveryBoy"].map((r) => (
                <button
                  key={r}
                  className="flex-1 border rounded-lg px-3 py-2 text-center font-medium transition-colors cursor-pointer"
                  onClick={() => setRole(r)}
                  style={
                    role == r
                      ? { backgroundColor: primrayColor, color: "white" }
                      : {
                          border: `1px solid ${primrayColor}`,
                          color: primrayColor,
                        }
                  }
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <button
            className={`w-full mt-3 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 hover:bg-[${hoverColor}] bg-[#ff4d2d] text-white hover:bg-[hoverColor]`}
            onClick={handleSignUp}
            disabled={loading}
          >
            {loading ? <ClipLoader size={"20px"} /> : "Sign Up"}
          </button>
          {err && <p className="text-red-500 text-center my-[10px]">*{err}</p>}
          <button
            className="w-full mt-3 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 bordr-gray-400 hover:bg-gray-200"
            onClick={handleGoogleAuth}
          >
            <FcGoogle size={"20px"} />
            <span>Sign up with Google</span>
          </button>
          <p
            className="text-center mt-3 cursor-pointer"
            onClick={() => navigate("/signin")}
          >
            Already have an account ?{" "}
            <span className="text-[#ff4d2d] cursor-pointer">Sign In</span>
          </p>
        </div>
      </div>
    </>
  );
};

export default SignUp;
