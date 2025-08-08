import { useState } from "react";
import { TfiClose } from "react-icons/tfi";
import { FaUserCircle } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import { useModal } from "../context/ModalContext";

function Sidebar() {

    const { openSidebar, closeSidebar } = useModal();

    return (
        <div className="w-96 z-50 flex flex-col h-screen bg-white shadow duration-300 fixed top-0 bottom-0 left-0">

            <button
                className="absolute -right-10 top-3 backdrop-brightness-70 hover:outline p-2 border rounded text-white cursor-pointer"
                onClick={closeSidebar}
            >
                <TfiClose size={20} />
            </button>

            <div className="flex text-white cursor-pointer">
                <button
                    type="button"
                    className="bg-gray-800 w-full py-3 text-xl font-bold flex gap-2 px-8"
                >
                    <FaUserCircle size={28} />
                    Hello, sign in
                </button>
            </div>

            <div className="overflow-y-scroll">
                <div className="space-y-3 relative">


                    <div className="flex-1">
                        <div>
                            <h3 className="pl-8 font-bold text-xl">Tranding</h3>
                            <ul className="pt-2 pb-4 text-sm">
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="">Bestsellers</span>
                                    </a>
                                </li>
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="">New Releases</span>
                                    </a>
                                </li>
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="">
                                            Moviers and Shakers
                                        </span>
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <hr className="text-gray-200 w-full" />

                        <div>
                            <h3 className="pl-8 font-bold text-xl mt-4">Digital Content and Devices</h3>
                            <ul className="pt-2 pb-4 text-sm">
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            Echo & Alexa
                                            <IoIosArrowForward className="size-5 opacity-50" />
                                        </span>
                                    </a>
                                </li>
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            Fire TV
                                            <IoIosArrowForward className="size-5 opacity-50" />
                                        </span>
                                    </a>
                                </li>
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            Kindle E-Readers & eBooks
                                            <IoIosArrowForward className="size-5 opacity-50" />
                                        </span>
                                    </a>
                                </li>
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            Audible Audiobooks
                                            <IoIosArrowForward className="size-5 opacity-50" />
                                        </span>
                                    </a>
                                </li>
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            Amazon Prime Video
                                            <IoIosArrowForward className="size-5 opacity-50" />
                                        </span>
                                    </a>
                                </li>
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            Amazon Prime Music
                                            <IoIosArrowForward className="size-5 opacity-50" />
                                        </span>
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <hr className="text-gray-200 w-full" />

                        <div>
                            <h3 className="pl-8 font-bold text-xl mt-3">Shop by Category</h3>
                            <ul className="pt-2 pb-4 text-sm">
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            Mobiles, Computers
                                            <IoIosArrowForward className="size-5 opacity-50" />
                                        </span>
                                    </a>
                                </li>
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            TV, Appliances, Electronics
                                            <IoIosArrowForward className="size-5 opacity-50" />
                                        </span>
                                    </a>
                                </li>
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            Men's Fashion
                                            <IoIosArrowForward className="size-5 opacity-50" />
                                        </span>
                                    </a>
                                </li>
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            Women's Fashion
                                            <IoIosArrowForward className="size-5 opacity-50" />
                                        </span>
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <hr className="text-gray-200 w-full" />

                        <div>
                            <h3 className="pl-8 font-bold text-xl mt-3">Programs & Features</h3>
                            <ul className="pt-2 pb-4 text-sm">
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            Amazon Pay
                                            <IoIosArrowForward className="size-5 opacity-50" />
                                        </span>
                                    </a>
                                </li>
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            Gift Cards & Mobile Recharges
                                            <IoIosArrowForward className="size-5 opacity-50" />
                                        </span>
                                    </a>
                                </li>
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            Amazon Launchpad
                                            <IoIosArrowForward className="size-5 opacity-50" />
                                        </span>
                                    </a>
                                </li>
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            Amazon Business
                                            <IoIosArrowForward className="size-5 opacity-50" />
                                        </span>
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <hr className="text-gray-200 w-full" />

                        <div>
                            <h3 className="pl-8 font-bold text-xl mt-3">Help & Settings</h3>
                            <ul className="pt-2 pb-4 text-sm">
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            Your Account
                                            <IoIosArrowForward className="size-5 opacity-50" />
                                        </span>
                                    </a>
                                </li>
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            Customer Service
                                            <IoIosArrowForward className="size-5 opacity-50" />
                                        </span>
                                    </a>
                                </li>
                                <li className="rounded-sm px-8 py-3 hover:bg-gray-200">
                                    <a
                                        href="#"
                                        className="flex items-center space-x-3 rounded-md"
                                    >
                                        <span className="flex items-center justify-between w-full">
                                            Sign in
                                        </span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Sidebar;