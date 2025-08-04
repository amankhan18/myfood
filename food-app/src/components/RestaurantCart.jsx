import React from "react";
import { CDN_URL } from "../utilis/constant";

const RestaurantCart = ({ resData }) => {
  const {
    cloudinaryImageId,
    name,
    avgRating,
    cuisines,
    locality,
    sla,
  } = resData?.info;


  return (
    <div className="ml-6 shadow-[0_0_2px_rgba(0,0,0,0.4)] border-[#d1cbcb] w-[250px] h-[380px] rounded hover:shadow-[0_0_15px_rgba(0,0,0,0.4)]">
      <img
        className="h-48 w-full object-cover rounded"
        src={CDN_URL + cloudinaryImageId}
        alt="res-logo"
      />
     <div className="ml-2 text-[#9e9494] mt-2">
       <h3 className="text-lg font-bold text-black">{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{avgRating}stars {sla?.slaString}</h4>
      <h4> {locality} </h4>
     </div>
    </div>
  );
};


export default RestaurantCart;
