import React from "react";
import { Link } from "react-router-dom";

function Contact() {
  return (
    <div className="text-center mt-10">
      <h1>Contact page tez orada qo'shiladi!</h1>
      <Link to={"/"} className="pt-5 flex justify-center hover:text-amber-500 transition-all duration-500">
        <u>Asosiy Page'ga qaytish</u>
      </Link>
    </div>
  );
}

export default Contact;
