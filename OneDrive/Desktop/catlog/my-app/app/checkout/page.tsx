import React from "react";

export default function page() {
  return (
    <div className="bg-gray-200 h-full py-16">
      <div className="max-w-6xl xl:mx-auto mx-4">
        <h2 className="text-4xl font-bold mb-12">Complete your order</h2>
        <h3 className="text-xl text-blue-600 font-medium mb-5">
          Personal Details
        </h3>
        <div className="grid md:grid-cols-2 gap-8 mb-12 grid-cols-1">
          <Inputs
            label="First name"
            placeholder="Enter Your First Name..."
            type="text"
          />
          <Inputs
            label="Last name"
            placeholder="Enter Your Last Name..."
            type="text"
          />
          <Inputs
            label="Email"
            placeholder="Enter Your Email..."
            type="email"
          />
          <Inputs
            label="Phone number"
            placeholder="Enter Your Phone Number..."
            type="number"
          />
        </div>

        <h3 className="text-xl text-blue-600 font-medium mb-3">
          Payments Details
        </h3>
        <div className="grid md:grid-cols-6 grid-cols-3 md:gap-12 gap-4 mb-6 items-center">
          <i className="ri-visa-line text-7xl"></i>
          <i className="ri-paypal-fill text-4xl"></i>
          <i className="ri-mastercard-fill text-4xl"></i>
          <i className="ri-apple-fill text-4xl"></i>
          <i className="ri-coin-line text-4xl"></i>
          <i className="ri-google-fill text-4xl"></i>
        </div>
        <div className="grid md:grid-cols-2 gap-8 grid-cols-1">
          <Inputs
            label="Card holder name"
            placeholder="Enter Your First Name..."
            type="text"
          />
          <Inputs
            label="Card number"
            placeholder="Enter Your Card Number..."
            type="number"
          />
          <Inputs label="CVV" placeholder="Example: 4507" type="number" />
          <Inputs label="Expiry Date" placeholder="MM/YY" type="number" />
        </div>

        <h3 className="text-xl text-blue-600 font-medium mb-5">
          Shipping Address
        </h3>
        <Inputs
          type="text"
          label="Address line 1"
          placeholder="Your Complete Address..."
        />
        <div className="grid md:grid-cols-2 grid-cols-1 gap-8 mb-12">
          <Inputs type="text" label="City" placeholder="Your City..." />
          <Inputs type="text" label="State" placeholder="Your State..." />
          <Inputs
            type="text"
            label="Landmark"
            placeholder="Any Landmark (Famous Place or Mail)..."
          />
          <Inputs
            type="number"
            label="Postal code"
            placeholder="ZIP Code (231216)"
          />
        </div>

        <div className="grid md:grid-cols-2 grid-cols-1 gap-8">
          <button className="border-2 py-3 cursor-pointer text-lg font-medium italic rounded-lg">
            Cancel
          </button>
          <button className="bg-blue-600 py-3 cursor-pointer text-lg font-medium rounded-lg text-white">
            Complete Purchase
          </button>
        </div>
      </div>
    </div>
  );
}

function Inputs({
  type,
  label,
  placeholder,
}: {
  type: string;
  label: string;
  placeholder: string;
}) {
  return (
    <div>
      <div className="flex flex-col">
        <label htmlFor="fname" className="text-lg font-medium mb-3">
          {label}
        </label>
        <input
          type={type}
          placeholder={placeholder}
          className="bg-white rounded-lg py-3 px-4 text-black outline-none"
        />
      </div>
    </div>
  );
}
