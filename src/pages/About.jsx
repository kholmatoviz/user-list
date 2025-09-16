import React from "react";
import { Link, useParams } from "react-router-dom";
import useGetData from "../hooks/useGetData";

function About() {
  const { id } = useParams();
  const { data, error, loading } = useGetData(id);

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-32">
        <span className="loading loading-spinner loading-lg"></span>

      </div>
    );
  }
  console.log(data);


  if (!data) return <h2 className="text-center">Xatolik yuz berdi</h2>;

  return (
    <div className="container flex justify-center items-center mt-10 mb-10 md:mb-5">
      <div className="p-10 bg-[#123456] text-white flex flex-col justify-center items-center">
        <h1 className="text-4xl text-center">About user</h1>
        <div className="flex gap-12 justify-between mt-7 flex-wrap">
          <div>
            <h2 className="font-extrabold mb-3">Personal information of User</h2>
            <h3>
              <span className="font-bold pr-2">Name:</span>
              <span className="text-center">{data.name}</span>
            </h3>
            <h3>
              <span className="font-bold pr-2">userName:</span>
              <span className="text-center">{data.username}</span>
            </h3>
            <h3>
              <span className="font-bold pr-2">email:</span>
              <span className="text-center">{data.email}</span>
            </h3>
            <h3>
              <span className="font-bold pr-2">phone:</span>
              <span className="text-center">{data.phone}</span>
            </h3>
            <h3>
              <span className="font-bold pr-2">website:</span>
              <span className="text-center">{data.website}</span>
            </h3>
          </div>
          <div>
            <h2 className="font-extrabold mb-3">Address of User</h2>
            <h3>
              <span className="font-bold pr-2">City:</span>
              <span className="text-center">{data.address.city}</span>
            </h3>
            <h3>
              <span className="font-bold pr-2">Street:</span>
              <span className="text-center">{data.address.street}</span>
            </h3>
            <h3>
              <span className="font-bold pr-2">Suite:</span>
              <span className="text-center">{data.address.suite}</span>
            </h3>
          </div>
          <div>
            <h2 className="font-extrabold mb-3">Company of User</h2>
            <h3>
              <span className="font-bold pr-2">Comp. Name:</span>
              <span className="text-center">{data.company.name.slice(0, 8) + "..."}</span>
            </h3>
            <h3>
              <span className="font-bold pr-2">Pharse:</span>
              <span className="text-center">{data.company.catchPhrase.slice(0, 10) + "..."}</span>
            </h3>
          </div>
        </div>
        <div className="w-full flex justify-between flex-wrap gap-5 mt-7">
          <Link to={"/contact"} className="flex items-center justify-center w-40 h-10 border-1 bg-green-500 border-green-500 transition-all duration-200 hover:bg-inherit hover:text-green-500 hover:border-green-500">Contact</Link>

          <Link to={"/"} className="flex items-center justify-center w-40 h-10 border-1 bg-red-500 border-red-500 transition-all duration-200 hover:bg-inherit hover:text-red-500 hover:border-red-500">
            Back
          </Link>
        </div>
      </div>
    </div>
  );
}

export default About;
