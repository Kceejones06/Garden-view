import React from "react";
import Title from "./Title";
import { assets, exclusiveOffers } from "../assets/assets";

const ExclusiveOffers = () => {
  return (
    <div className="flex flex-col items-center px-6 md:px-16 lg:px-24 xl:px-32 pt-16 md:pt-20 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full">
        <Title
          align="left"
          title="Exclusive Offers"
          subTitle="Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories."
        />
        <button className="group flex items-center gap-2 font-medium mt-6 md:mt-0">
          View All Offers
          <img
            src={assets.arrowIcon}
            alt="arrow icon"
            className="group-hover:translate-x-1 transition-transform duration-300"
          />
        </button>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 w-full">
        {exclusiveOffers.map((item) => (
          <div
            key={item._id}
            className="group relative flex flex-col justify-between gap-2 pt-16 px-4 pb-6 rounded-xl text-white bg-no-repeat bg-cover bg-center"
            style={{ backgroundImage: `url(${item.image})` }}
          >
            {/* Discount Badge */}
            <p className="absolute top-4 left-4 px-3 py-1 text-xs bg-white text-gray-800 font-medium rounded-full">
              {item.priceOff}% OFF
            </p>

            {/* Offer Details */}
            <div>
              <p className="text-xl md:text-2xl font-medium font-playfair">{item.title}</p>
              <p className="text-sm md:text-base">{item.description}</p>
              <p className="text-xs text-white/70 mt-2">Expires {item.expiryDate}</p>
            </div>

            {/* Action Button */}
            <button className="flex items-center gap-2 font-medium mt-4">
              View Offers
              <img
                className="invert group-hover:translate-x-1 transition-transform duration-300"
                src={assets.arrowIcon}
                alt="arrow icon"
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExclusiveOffers;
