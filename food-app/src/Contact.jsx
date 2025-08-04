import React from "react";

const Contact = () => {
  return (
    <div className="justify-center">
      <h1 className="font-bold text-center p-4 m-4">This is contact page</h1>

    <div className="text-center">
        <div className="mt-5">
        <input type="text" placeholder="Name" className=" border border-black px-1 w-3/12 rounded"/>
      </div>
       <div className="mt-5">
        <input type="text" placeholder="Enter your problem" className=" border border-black w-3/12 px-1 rounded"/>
      </div>
      <button className="bg-blue-950 border-transparent rounded-lg text-white px-2 py-1 mt-5">
        Submit
      </button>
    </div>
    </div>
  );
};

export default Contact;
