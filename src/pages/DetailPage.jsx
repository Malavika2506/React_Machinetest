import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function DetailPage() {
  const [Users, setUsers] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }, [id]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 p-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-10">Detail Page</h1>

      {Users && (
        <div className="bg-white shadow-xl rounded-2xl p-3 transition-all duration-500 cursor-pointer w-72 md:w-80 h-130">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Name:  
             {Users.name}
          </h2>
          <p className="text-gray-600 text-base">Street:  {Users.address.street}</p>
          <p className="text-gray-600 text-base">Suite:  {Users.address.suite}</p>
          <p className="text-gray-600 text-base">City:  {Users.address.city}</p>
          <p className="text-gray-600 text-base">Phone:  {Users.phone}</p>
        </div>
      )}
    </div>
  );
}

export default DetailPage;
