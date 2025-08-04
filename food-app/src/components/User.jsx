import React from "react";

const User= ({name,location,contact}) => {
    return (
        <div>
            <h1>Name: {name}</h1>
            <h2>Location: {location}</h2>
            <h2>Contact: {contact}</h2>
        </div>
    );
};

export default User
