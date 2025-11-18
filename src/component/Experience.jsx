import React, { useState } from "react";


import single1 from "../assets/a11.jpg";
import single2 from "../assets/a13.jpg";
import double1 from "../assets/a12.jpg";
import double2 from "../assets/a16.jpg";
import suite1 from "../assets/a15.jpg";
import suite2 from "../assets/a14.jpg";

const Experience = () => {
  const roomsData = {
    Single: [
      {
        id: 1,
        name: "Cozy Single Room",
        img: single1,
        desc: "Perfect for solo travelers seeking comfort and peace.",
      },
      {
        id: 2,
        name: "Modern Single Deluxe",
        img: single2,
        desc: "Stylish design with modern amenities and a quiet ambiance.",
      },
    ],
    Double: [
      {
        id: 3,
        name: "Elegant Double Room",
        img: double1,
        desc: "Spacious and elegant room perfect for two guests.",
      },
      {
        id: 4,
        name: "Luxury Double Deluxe",
        img: double2,
        desc: "Enjoy comfort, space, and style in our premium double rooms.",
      },
    ],
    Suite: [
      {
        id: 5,
        name: "Royal Suite",
        img: suite1,
        desc: "Experience luxury and class in our beautifully designed suites.",
      },
      {
        id: 6,
        name: "Presidential Suite",
        img: suite2,
        desc: "Unmatched luxury with top-tier amenities and personalized service.",
      },
    ],
  };

  const [selectedType, setSelectedType] = useState("Single");

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-20 px-6 md:px-16">
      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-800 tracking-tight">
          Discover Our Room Experiences
        </h1>
        <p className="text-gray-500 mt-3 text-lg">
          Choose your stay and experience comfort with elegance
        </p>
      </div>

      {/* Room Type Tabs */}
      <div className="flex justify-center flex-wrap gap-4 mb-12">
        {Object.keys(roomsData).map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`px-6 py-3 rounded-full text-lg font-semibold transition-all duration-300 ${
              selectedType === type
                ? "bg-amber-500 text-white shadow-lg scale-110"
                : "bg-white border border-gray-300 text-gray-600 hover:bg-gray-100"
            }`}
          >
            {type} Rooms
          </button>
        ))}
      </div>

      {/* Rooms Grid */}
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
        {roomsData[selectedType].map((room) => (
          <div
            key={room.id}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
          >
            <img
              src={room.img}
              alt={room.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-5 text-center">
              <h3 className="text-xl font-semibold text-gray-800">
                {room.name}
              </h3>
              <p className="text-gray-500 mt-2 text-sm">{room.desc}</p>
              <button className="mt-4 px-6 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-full transition-all">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
