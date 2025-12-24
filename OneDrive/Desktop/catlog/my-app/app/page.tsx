"use client";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import React, { useState } from "react";

type quantity = {
  [id: number]: number;
};

type faveProduct = {
  [id: number]: boolean;
};

const product = [
  {
    id: 1,
    image: "./images/product1.png",
    name: "DELL Alienware 18 Area-51 AA18250 (C8BMPB4) Ultra 9, 2TB SSD, 64GB RAM RTX 5090",
    subtitle: "Price per piece",
    price: 1900,
    description:
      "1. DELL Alienware 18 Area-51 AA18250 (C8BMPB4)- Intel(R) Core Ultra 9 processo r 275HX (24-Core, 36MB Total C ache, 2.7GHz to 5.4GHz), 15TH Generation, 2TB NVMe M.2 PCIe Gen4 SSD, 64GB RAM (2x32GB)DDR5 6400MT/s, 18 WQXGA (2560x1600) 300Hz 3ms 100% DCI-P3 500 nit, NVIDIA G- SYNC + Advanced Optimus 4K Camera, 24GB NVIDIA GeForce RTX 5090 GDDR7 Dedicated Graphics Card, 6-Cell Battery, English US CherryMX ultra low- profile mechanical keyboard with per-key AlienFX RGB lighting, Daughterboard Cherry KB, Intel(R) Killer Wi-Fi 7 BE1750 (2x2 320Hz) MIMO 802.11be Wireless LAN and Bluetooth 5.4, 360W Small Form Factor Adapter, Webam, Windows 11 Home",
    bio: "1. DELL Alienware 18 Area-51 AA18250 (C8BMPB4)- Intel(R) Core Ultra 9 processo r 27..",
    productimage: "./images/product.png",
  },
];

export default function page() {
  // USESTATE FOR THE PRODUCT CARD
  const [hover, setToHovered] = useState<number | null>(null);
  // USESTATE FOR THE SHOP BUTTON IN THE PRODUCT CARD
  const [button, changeButton] = useState(false);
  // USESTATE FOR THE COUNTER
  const [count, setCount] = useState<quantity>({});
  // USESTATE FOR FAVE PRODUCT
  const [fave, setFave] = useState<faveProduct>({});
  // USESTATE FOR FAVETOAST
  const [faveToast, setFaveToast] = useState<number | null>(null);
  // USESTATE FOR POP-UP CARD
  const [activeProduct, setActiveProduct] = useState<number | null>(null);

  const selectedProduct = product.find((p) => p.id === activeProduct);

  function getItemTotal(id: number, price: number) {
    const qty = count[id] ?? 1;
    return qty * price;
  }

  function handleIncrement(id: number) {
    setCount((prev) => ({
      ...prev,
      [id]: (prev[id] ?? 1) + 1,
    }));
  }
  function handleDecrement(id: number) {
    setCount((prev) => ({
      ...prev,
      [id]: Math.max((prev[id] ?? 1) - 1, 1),
    }));
  }

  function toggleFave(id: number) {
    setFave((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));

    setFaveToast(id);
    setTimeout(() => {
      setFaveToast(null);
    }, 2000);
  }

  const totalCount = Object.values(count).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="bg-gray-200">
      {/* TOP CART DESIGN */}
      <Link
        href="checkout"
        className="fixed z-50 group px-3 cursor-pointer lg:top-10 top-5 lg:right-10 right-5"
      >
        <p className="bg-black text-white px-8 py-3 rounded-2xl flex md:gap-7 gap-4 sm:text-xl text-lg">
          <span className="absolute -bottom-10 left-[50%] text-black -translate-x-[50%] z-20 origin-bottom scale-0 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-sm font-medium shadow-lg transition-all duration-300 ease-in-out group-hover:scale-100 before:absolute before:bottom-[-5px] before:left-[50%] before:-translate-x-[50%] before:border-[6px] before:border-transparent before:border-t-white">
            Checkout
          </span>
          <span>{totalCount}</span>
          <i className="ri-shopping-basket-line group-hover:scale-110 transition-transform duration-300"></i>
        </p>
      </Link>

      {/* HERO SECTION */}
      <div className="flex justify-center items-center flex-col space-y-3 mb-6 pt-12">
        <img src="./images/logo.png" alt="Banke kuku" />
        <img src="./images/herotag.png" alt="Banke kuku" />
      </div>

      {/* PRODUCT SECTION */}
      <div className="max-w-4xl sm:p-6 p-4 mx-auto bg-white rounded-lg ">
        <div className="flex justify-center items-center flex-col">
          <img src="./images/heroimg.png" alt="Banke kuku" className="w-full" />
          <p className="text-lg text-center mt-6 font-bold mb-2">
            Catalogue title{" "}
          </p>
          <p className="text-base text-center text-gray-500 font-medium mb-16">
            Some description
          </p>

          {/* ADDED TO FAVE TOAST */}
          <AnimatePresence>
            {faveToast !== null && (
              <motion.div
                className="fixed top-6 left-8 z-50 bg-black text-white px-5 py-3 rounded-xl shadow-lg"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                Added to favorites
              </motion.div>
            )}
          </AnimatePresence>

          {/* PRODUCT CARD */}
          <div className="grid md:grid-cols-2 gap-8 py-16 grid-cols-1">
            {product.map((item) => (
              <div
                key={item.id}
                className="cursor-pointer w-full relative"
                onMouseEnter={() => setToHovered(item.id)}
                onMouseLeave={() => setToHovered(null)}
                onClick={() => setToHovered(item.id)}
              >
                <img src={item.image} alt={item.name} className="w-full mb-3" />

                {hover === item.id ? (
                  //  HOVER CARD IN THE PRODUCT CARD
                  <AnimatePresence mode="wait">
                    <motion.div
                      key="hover"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                      className="relative"
                    >
                      <div className="relative">
                        <div className="bg-white relative px-4 py-4 rounded-2xl mx-3 -mt-48 shadow-2xl">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setToHovered(null);
                            }}
                            className="absolute top-3 right-3 z-50 lg:hidden block"
                          >
                            <i className="ri-close-line text-2xl"></i>
                          </button>
                          <div className="flex items-center gap-4 mb-3">
                            {/* DETAILS BUTTON */}
                            <motion.button
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setActiveProduct(item.id)}
                            >
                              <i className="ri-menu-2-line text-2xl font-medium cursor-pointer"></i>
                            </motion.button>

                            {/* FAVORITE BUTTON */}
                            <motion.button
                              onClick={() => toggleFave(item.id)}
                              whileTap={{ scale: 0.85 }}
                              animate={{ scale: fave[item.id] ? 1.15 : 1 }}
                              transition={{
                                type: "spring",
                                stiffness: 500,
                                damping: 20,
                              }}
                            >
                              <i
                                className={`ri-heart-${
                                  fave[item.id] ? "fill" : "line"
                                } text-2xl transition-colors duration-200 cursor-pointer ${
                                  fave[item.id]
                                    ? "text-black"
                                    : "text-transparent"
                                }`}
                                style={{ WebkitTextStroke: "1.5px black" }}
                              ></i>
                            </motion.button>
                          </div>
                          <h2 className="sm:text-[19px] text-base mb-4 font-medium">
                            DELL Alienware 18 Area-51 AA18250 (C8BMPB4) Ultra 9,
                            2TB SSD, 64GB....
                          </h2>
                          <p className="text-gray-500 border-b border-gray-500 pb-4 text-[14px]">
                            1. DELL Alienware 18 Area-51 AA18250 (C8BMPB4)-
                            Intel(R) Core Ultra 9 processor 275....
                          </p>
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <p className="text-sm text-gray-700 pt-4">
                                Price per piece
                              </p>
                              <p className="sm:text-lg text-sm font-bold">
                                N1,900.00
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-700 pt-4">
                                New Sum total
                              </p>
                              <p className="text-lg font-bold">
                                N
                                {getItemTotal(
                                  item.id,
                                  item.price
                                ).toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div
                            className="cursor-pointer w-full"
                            onClick={() => changeButton(true)}
                          >
                            {button ? (
                              <div className="flex gap-8 items-center">
                                <button
                                  className="md:text-3xl text-xl cursor-pointer font-bold"
                                  onClick={() => handleDecrement(item.id)}
                                >
                                  -
                                </button>
                                <div className="border border-gray-400 flex justify-between rounded-2xl px-6 py-4 w-full">
                                  <p className="md:text-xl text-base font-bold">
                                    {count[item.id] ?? 1}
                                  </p>
                                  <p className="text-gray-400 md:text-xl text-base">
                                    Pieces
                                  </p>
                                </div>
                                <button
                                  className="md:text-3xl text-xl font-bold cursor-pointer"
                                  onClick={() => handleIncrement(item.id)}
                                >
                                  +
                                </button>
                              </div>
                            ) : (
                              <div className="flex w-full justify-between items-center bg-black px-4 py-3 text-white rounded-xl cursor-pointer">
                                <p className="md:text-lg text-base font-medium">
                                  Show Now
                                </p>
                                <i className="ri-shopping-basket-line md:text-2xl text-xl"></i>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                ) : (
                  <div>
                    <h3 className="text-lg mb-4 font-medium">{item.name}</h3>
                    <div className="grid grid-cols-3">
                      <div>
                        <p className="text-base text-gray-500 font-medium font-serif">
                          Price per piece
                        </p>
                        <p className="text-base font-bold">N{item.price}</p>
                      </div>
                      <div>
                        <p className="text-base text-gray-500 font-medium font-serif">
                          Pieces I want
                        </p>
                        <p className="text-lg font-bold">{totalCount}</p>
                      </div>
                      <div>
                        <p className="text-base text-gray-500 font-medium font-serif">
                          New Sum total
                        </p>
                        <p className="text-lg font-bold">
                          N{getItemTotal(item.id, item.price).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* POPUP PRODUCT CARD */}
      <AnimatePresence>
        {activeProduct !== null && selectedProduct && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProduct(null)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 40 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-white rounded-2xl py-4 px-4 lg:h-[32rem] h-96 overflow-y-auto flex lg:flex-row flex-col gap-10 max-w-4xl w-full"
            >
              <div className="lg:w-1/2 w-full">
                <img
                  src={selectedProduct.productimage}
                  alt=""
                  className="w-full rounded-xl h-full"
                />
              </div>
              <div className="lg:w-1/2 w-full">
                <h3 className="text-xl font-medium">{selectedProduct.name}</h3>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-700 pt-4">
                      Price per piece
                    </p>
                    <p className="text-lg font-bold">
                      N{selectedProduct.price.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-700 pt-4">New Sum total</p>
                    <p className="text-lg font-bold">
                      N
                      {getItemTotal(
                        selectedProduct.id,
                        selectedProduct.price
                      ).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex gap-8 items-center mb-8 mt-4">
                  <button
                    className="text-3xl cursor-pointer font-bold"
                    onClick={() => handleDecrement(selectedProduct.id)}
                  >
                    -
                  </button>
                  <div className="border border-gray-400 flex justify-between rounded-2xl px-6 py-4 w-full">
                    <p className="text-xl font-bold">
                      {count[selectedProduct.id] ?? 1}
                    </p>
                    <p className="text-gray-400 text-xl">Pieces</p>
                  </div>
                  <button
                    className="text-3xl font-bold cursor-pointer"
                    onClick={() => handleIncrement(selectedProduct.id)}
                  >
                    +
                  </button>
                </div>
                <div className="pb-8">
                  <p className="text-gray-500 text-lg font-medium">
                    Price Structure
                  </p>
                  <div className="flex gap-8">
                    <div className="flex flex-col">
                      <p className="text-gray-500 text-sm">Kg</p>
                      <p className="text-xl font-bold">
                        {selectedProduct.price}
                      </p>
                    </div>
                    <div className="flex flex-col">
                      <p className="text-gray-500 text-sm">Litter</p>
                      <p className="text-xl font-bold">
                        {selectedProduct.price}
                      </p>
                    </div>
                  </div>
                </div>
                <p className="text-gray-500 text-base">Description</p>
                <p className="text-gray-500 text-sm">
                  {selectedProduct.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
