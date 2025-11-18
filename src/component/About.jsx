import React from "react";
import Footer from "./Footer";
import about from '../assets/a.jpg'
const About = () => {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section
        className="h-[70vh] bg-cover bg-center flex items-center justify-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative text-center text-white px-4">
          <h1 className="text-5xl font-bold mb-3">About Our Hotel</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Experience comfort, luxury, and impeccable hospitality — where every
            stay becomes a beautiful memory.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-6 md:px-20 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <img
            src={about}
            alt="hotel view"
            className="rounded-2xl shadow-lg"
          />
          <div>
            <h2 className="text-3xl font-semibold mb-4 text-amber-700">
              Our Story
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Founded in 2012, we started with a simple vision — to create a
              hotel experience that feels like home yet offers the elegance and
              comfort of luxury hospitality.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, our hotel stands as a symbol of warmth, comfort, and
              attention to detail. Every room, every service, and every smile
              reflects our commitment to your satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-6 md:px-20 bg-blue-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-2xl font-semibold mb-3 text-blue-700">
              Our Mission
            </h3>
            <p className="text-gray-700 leading-relaxed">
              To provide exceptional hospitality through thoughtful service,
              elegant spaces, and memorable experiences that inspire guests to
              return again and again.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-3 text-blue-700">
              Our Vision
            </h3>
            <p className="text-gray-700 leading-relaxed">
              To be recognized as a trusted name in hospitality — combining
              world-class comfort with the warmth of Indian culture and care.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-6 md:px-20 bg-white text-center">
        <h2 className="text-3xl font-semibold text-blue-700 mb-6">
          Meet Our Team
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto mb-12">
          Our dedicated professionals make every stay special with their passion
          for service and excellence.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            {
              name: "Riya Patel",
              role: "Founder & CEO",
              img: "https://randomuser.me/api/portraits/women/68.jpg",
            },
            {
              name: "Amit Shah",
              role: "General Manager",
              img: "https://randomuser.me/api/portraits/men/64.jpg",
            },
            {
              name: "Leena Verma",
              role: "Guest Relations",
              img: "https://randomuser.me/api/portraits/women/32.jpg",
            },
          ].map((member, index) => (
            <div
              key={index}
              className="bg-blue-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-28 h-28 rounded-full mx-auto object-cover mb-4 border-4 border-amber-200"
              />
              <h4 className="text-lg font-semibold text-blue-600">
                {member.name}
              </h4>
              <p className="text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

     < Footer />
    </div>
  );
};

export default About;
