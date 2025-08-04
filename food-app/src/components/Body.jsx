import { useState, useEffect } from "react";
import RestaurantCart from "./RestaurantCart";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
const Body = () => {
  const [listOfRestaurant, setlistOfRestaurant] = useState([]);
  const [filteredRestaurant, setfilteredRestaurant] = useState([]);
  const [searchText, setsearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=22.7195687&lng=75.8577258&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );

    const json = await data.json();
    setlistOfRestaurant(
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
    setfilteredRestaurant(
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
  };

  const normalize = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
  return listOfRestaurant.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="ml-2 gap-1 flex p-4">
        <input
          type="text"
          className="border border-gray-300 pr-40 rounded placeholder: font-sans placeholder:pl-3"
          value={searchText}
          placeholder="Search for Restaurant"
          onChange={(e) => {
            setsearchText(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              const filteredRestaurant = listOfRestaurant.filter((res) =>
                normalize(res.info.name).includes(normalize(searchText))
              );
              setfilteredRestaurant(filteredRestaurant);
            }
          }}
        />
        <button
          className="px-5 rounded bg-[#FF5200] text-white font-sans hover:shadow-[0_0_8px_#FF5200]"
          onClick={() => {
            const filteredRestaurant = listOfRestaurant.filter((res) =>
              normalize(res.info.name).includes(normalize(searchText))
            );

            setfilteredRestaurant(filteredRestaurant);
          }}
        >
          search
        </button>
        <button
          className="px-5 rounded bg-[#FF5200] text-white font-sans hover:shadow-[0_0_8px_#FF5200]"
          onClick={() => {
            const filterdList = listOfRestaurant.filter(
              (res) => res.info.avgRating > 4.3
            );
            setfilteredRestaurant(filterdList);
          }}
        >
          Top Rated Restaurant
        </button>
      </div>
      <div className="flex flex-wrap gap-7">
        {filteredRestaurant.map((restaurant) => (
          <Link
            key={restaurant.info.id}
            to={"restaurants/" + restaurant.info.id}
          >
            {restaurant.info.promoted ? (
              
              <RestaurantCartPromoted resData={restaurant} />
            ) : (
              <RestaurantCart resData={restaurant} />
            )}
           
          </Link>
          
        ))}
         
      </div>
      
    </div>
  );
};

export default Body;
