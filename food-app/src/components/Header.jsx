import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import useOnlineStatus from "../useOnlineStatus";
import { useSelector } from "react-redux";

const Header = () => {
  const [btnNameReact, setbtnNameReact] = useState("Login");

  const onlineStatus = useOnlineStatus();

  const cartItemss = useSelector((store)=>store.cart.items);


  return (
    <div className="flex justify-between bg-[#f0f0f0] shadow-lg sticky top-0 z-50">
      <div className="">
        <img className="h-20 ml-5 mt-3 mb-2" src={logo} />
      </div>
      <div className="flex items-center  ">
        <ul className="flex mr-8 gap-8 text-lg font-sans font-semibold">
          <li>Online Status: {onlineStatus ? "✅" : "🚫"}</li>
          <li className="hover:text-[#FF5200]">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-[#FF5200]">
            <Link to="/about">About</Link>
          </li>
          <li className="hover:text-[#FF5200]">
            <Link to="/contact">Contact</Link>
          </li>
          <li className="hover:text-[#FF5200]">
            <Link to="/grocery">Grocery</Link>
          </li>
          <li className="hover:text-[#FF5200]">
            <Link to="/cart">Cart({cartItemss.length} items)</Link>
          </li>
          <div>
            <button
              className="p-[1px_8px] rounded bg-[#FF5200] text-white font-sans hover:shadow-[0_0_8px_#FF5200]"
              onClick={() => {
                btnNameReact === "Login"
                  ? setbtnNameReact("Logout")
                  : setbtnNameReact("Login");
              }}
            >
              {btnNameReact}
            </button>
          </div>
        </ul>
      </div>
    </div>
  );
};

export default Header;
