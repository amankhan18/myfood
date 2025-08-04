import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../utilis/CartSlice";

const ItemCards = ({ items }) => {

const dispatch = useDispatch();

const handleAddItem = (item) => {
     dispatch(addItem(item));
};

  return (
    <div>
      {items.map((item, index) => (
        <div
          key={item.card.info.id}
          className={`m-2 p-2 text-[#414449] flex justify-between text-left ${
            index !== items.length - 1 ? "border-b-2 border-gray" : ""
          }`}
        >
          <div className="w-9/12 ">
            <div className="font-bold">
              <span>{item.card.info.name}</span>
            </div>
            <span className="font-bold">
              ₹{item.card.info.defaultPrice / 100 || item.card.info.price / 100}
            </span>
            <p className="text-xs text-[#676A6D] mt-3 mb-4">
              {item.card.info.description}
            </p>
          </div>
          <div className="mb-5">
            {item.card.info.imageId ? (
              <img
                src={`https://media-assets.swiggy.com/swiggy/image/upload/${item.card.info.imageId}`}
                className="rounded-lg w-40 h-36 object-cover"
              />
            ) : (
              <div className="w-40 h-36 bg-gray-200 rounded-lg flex items-center justify-center text-4xl">
                🍽️
              </div>
            )}
            <button className="absolute px-7 py-1.5  rounded-lg ml-[27px] -mt-5 border-transparent shadow-lg bg-white font-extrabold text-[#FF5200] hover:bg-gray-300"
            onClick={()=> handleAddItem(item)}>
              ADD+
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemCards;
