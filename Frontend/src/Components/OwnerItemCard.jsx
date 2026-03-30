import { FaPen } from "react-icons/fa";
import { FaTrashAlt } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setMyShopData } from "../Redux/ownerSlice";
import axios from "axios";
const OwnerItemCard = ({ data }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleDeleteItem = async () => {
    try {
      const result = await axios.get(
        `http://localhost:3000/api/item/delete/${data._id}`,
        { withCredentials: true },
      );
      dispatch(setMyShopData(result.data));
    } catch (error) {
      console.log(error)
    }
  };

  return (
    <div className="flex  h-full bg-white rounded-lg shadow-md overflow-hidden border border-[#ff4d2d] w-full max-w-2xl ">
      <div className="w-36  h-full flex-shrink-0 bg-gray-50 p-2 rounded-lg overflow-hidden">
        <img
          src={data.image}
          alt=""
          className="w-full h-full object-cover rounded-lg"
        />
      </div>
      <div className="flex flex-col justify-between p-3 flex-1">
        <div className="">
          <h2 className="text-base font-semibold text-[#ff4d2d]">
            {data.name}
          </h2>
          <p>
            <span className="font-medium text-gray-700">Category :</span>{" "}
            {data.category}
          </p>
          <span className="font-medium text-gray-700">Food Type :</span>{" "}
          {data.foodType}
        </div>
        <div className="flex items-center justify-between">
          <div className="te1xt-[#ff4d2d] font-bold"> {data.price}</div>

          <div className="flex items-center gap-3">
            <div
              className="p-2 rounded-full hover:bg-[#ff4d2d]/10 text-[#ff4d2d] cursor-pointer"
              onClick={() => navigate(`/edit-items/${data._id}`)}
            >
              <FaPen size={16} />
            </div>
            <div
              className="p-2 rounded-full hover:bg-[#ff4d2d]/10 text-[#ff4d2d] cursor-pointer"
              onClick={handleDeleteItem}
            >
              <FaTrashAlt size={16} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerItemCard;
