import React from 'react'
import { useState } from "react";
const TestimonialCard = ({ initials, name, role, rating, text }) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => setExpanded(!expanded);

  return (
    <div className=" border border-gray-300 rounded-lg shadow-lg bg-white p-6 space-y-4">
      <div className="flex items-center space-x-4">
        <div className="h-12 w-12 flex items-center justify-center bg-green text-white text-lg font-semibold rounded-full">
          {initials}
        </div>
        <div>
          <div className="text-gray-900 font-medium">{name}</div>
          <div className="text-gray-600 text-sm">{role}</div>
        </div>
      </div>
      <div className="flex text-yellow-400 text-xl">{rating}</div>
      <p className="text-gray-700 text-sm leading-relaxed">
        {expanded ? text : `${text.slice(0, 120)}...`}
      </p>
      <div
        onClick={handleToggle}
        className="text-green font-medium cursor-pointer hover:underline"
      >
        {expanded ? "Show Less" : "Read More"}
      </div>
    </div>
  );
};

export default TestimonialCard