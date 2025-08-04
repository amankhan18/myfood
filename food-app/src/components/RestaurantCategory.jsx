import React from 'react'
import { useState } from 'react'
import ItemCards from './ItemCards'

const RestaurantCategory = ({data}) => {
const [showIndex, setShowIndex] = useState(true)

    const handleClick = ()=>{
        setShowIndex(!showIndex);
    }

  return (
    <div className='text-[#161A1F] w-6/12 bg-gray-50 mx-auto my-4 shadow-lg p-4 '>
      <div className='flex justify-between  cursor-pointer' onClick={handleClick}>
        <span className='font-bold'>{data.title} ({data.itemCards.length})</span>
      <span className='text-4xl text-black -mt-3 mr-5 cursor-pointer'>🠻</span>
      </div>
      {showIndex && <ItemCards items={data.itemCards}/>}
    </div>
  )
}

export default RestaurantCategory
