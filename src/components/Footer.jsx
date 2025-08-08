import React from 'react'
import { assets } from '../assets/assets'
import { TbWorld } from "react-icons/tb";
import { PiCaretUpDownFill } from "react-icons/pi";

function Footer() {
    return (
        <footer className='footer bg-[#232F3E] text-white'>
            <button
                type="button"
                className='w-full bg-[#4b5868] text-[13px] p-4 cursor-pointer text-white hover:bg-[#495769]'>Back to top</button>

            <div>
                <div className='flex gap-[106px] max-w-2/3 w-full mx-auto py-11 px-5'>
                    <div>
                        <div className='font-bold mb-3 w-24 leading-4'>Get to Know Us</div>
                        <ul className='list-none space-y-2 w-[132px] text-sm text-gray-300 cursor-pointer'>
                            <li>About Amazon</li>
                            <li>Careers</li>
                            <li>Press Releases</li>
                            <li>Amazon Science</li>
                        </ul>
                    </div>

                    <div>
                        <div className='font-bold mb-3 w-28 leading-4'>Connect with Us</div>
                        <ul className='list-none space-y-2 w-[139px] text-sm text-gray-300 cursor-pointer'>
                            <li>Facebook</li>
                            <li>Twitter</li>
                            <li>Instagram</li>
                        </ul>
                    </div>

                    <div>
                        <div className='font-bold mb-2'>Make Money with Us</div>
                        <ul className='list-none space-y-2 w-[190px] text-sm text-gray-300 cursor-pointer'>
                            <li>Sell on Amazon</li>
                            <li className='leading-4'>Sell under Amazon Accelerator</li>
                            <li>Protect and Build Your Brand</li>
                            <li>Amazon Global Selling</li>
                            <li>Supply to Amazon</li>
                            <li>Become an Affiliate</li>
                            <li>Fulfilment by Amazon</li>
                            <li>Advertise Your Products</li>
                            <li>Amazon Pay on Merchants</li>
                        </ul>
                    </div>

                    <div>
                        <div className='font-bold mb-2'>Let Us Help You</div>
                        <ul className='list-none space-y-2 w-[202px] text-sm text-gray-300 cursor-pointer'>
                            <li>Your Account</li>
                            <li>Returns Centre</li>
                            <li className='leading-4'>Recalls and Product Safety Alerts</li>
                            <li>100% Purchase Protection</li>
                            <li>Amazon App Download</li>
                            <li>Help</li>
                        </ul>
                    </div>
                </div>

                <div className='flex justify-center items-center gap-2 border-t border-gray-700 pb-10 pt-7'>
                    <img
                        src={assets.amazon_logo}
                        alt="logo" width={80} className='mr-20 mt-3' />

                    <div className='flex items-center border border-gray-500 rounded px-3 py-2 text-xs text-gray-300 cursor-pointer'>
                        <TbWorld size={17} className='mr-2 ml-1' />
                        <span>English</span>
                        <PiCaretUpDownFill size={15} className='ml-8' />
                    </div>

                    <div className='flex items-center gap-2 border border-gray-500 rounded pl-2 pr-7 py-2 text-xs text-gray-300 cursor-pointer'>
                        <img src={assets.indian_flag} alt="flag" width={17} />
                        <span>India</span>
                    </div>
                </div>
            </div>

            <div className='bg-[#131A22] text-xs'>
                <div className='max-w-2/3 w-full mx-auto'>
                    <div className='flex flex-col space-y-4 leading-[14px] max-w-4/5 w-full pt-8 pb-10 pl-5 pr-7'>
                        <ul className='grid grid-cols-4'>
                            <li>
                                <h5>AbeBooks</h5>
                                <span>Books, art</span>
                                <span>& collectibles</span>
                            </li>
                            <li>
                                <h5>Amazon Web Services</h5>
                                <span>Scalable Cloud</span>
                                <span>Computing Services</span>
                            </li>
                            <li>
                                <h5>Audible</h5>
                                <span>Download</span>
                                <span>Audio Books</span>
                            </li>
                            <li>
                                <h5>IMDb</h5>
                                <span>Movies, TV</span>
                                <span>& Celebrities</span>
                            </li>

                        </ul>
                        <ul className='grid grid-cols-4'>
                            <li>
                                <h5>Shopbop</h5>
                                <span>Designer</span>
                                <span>Fashion Brands</span>
                            </li>
                            <li>
                                <h5>Amazon Business</h5>
                                <span>Everything For</span>
                                <span>Your Business</span>
                            </li>
                            <li>
                                <h5>Prime Now</h5>
                                <span>2-Hour Delivery</span>
                                <span>on Everyday Items</span>
                            </li>
                            <li className='w-[140px]'>
                                <h5>Amazon Prime Music</h5>
                                <span>100 million songs, ad-free</span>
                                <span>Over 15 million podcast episodes</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className='text-center pb-8 text-gray-200'>
                    <div className='flex gap-4 justify-center pl-3'>
                        <span className='hover:underline'>Conditions of Use & Sale</span>
                        <span className='hover:underline'>Privacy Notice</span>
                        <span className='hover:underline'>Interest-Based Ads</span>
                    </div>
                    <p>© 1996-2025, Amazon.com, Inc. or its affiliates</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
