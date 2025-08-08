import React, { useEffect } from 'react'
import { assets } from '../assets/assets';
import {
    BigSponsoredCard,
    BottomSection,
    Carousel,
    MultiImageCard,
    MultiItemCarousel,
    PrimeCard,
    Sidebar,
    SignInCard,
    SimpleCard,
    SingleImageCard,
    SponsoredCard
} from '../components/componentsExport';
import { IoMdInformationCircle } from "react-icons/io";
import { useModal } from '../context/ModalContext';


function Hero() {

    const images = [
        assets.carousel1,
        assets.carousel2,
        assets.carousel3,
        assets.carousel4,
        assets.carousel5,
        assets.carousel6,
        assets.carousel7,
        assets.carousel8,
    ];

    const sampleItems = [
        { image: assets.ac, label: 'Air conditioner' },
        { image: assets.microwave, label: 'Microwave' },
        { image: assets.fridge, label: 'Refrigerator' },
        { image: assets.washing_machine, label: 'Washing machine' },
    ];

    const topBrands = [
        { image: assets.boat, label: 'Boat' },
        { image: assets.boalt, label: 'Boalt' },
        { image: assets.zebronic, label: 'Zebronics' },
        { image: assets.noise, label: 'Noise' },
    ];

    const homeKitchenCarousel = [
        assets.home_app1,
        assets.home_app2,
        assets.home_app3,
        assets.home_app4,
        assets.home_app5,
        assets.home_app6,
        assets.home_app7,
        assets.home_app8,
        assets.home_app9,
        assets.home_app10,
        assets.home_app11,
        assets.home_app12,
        assets.home_app13,
        assets.home_app14,
        assets.home_app15,
        assets.home_app16,
        assets.home_app17,
        assets.home_app18,
        assets.home_app19,
        assets.home_app20,
    ]

    const phoneCarousel = [
        assets.phone_carousel1,
        assets.phone_carousel2,
        assets.phone_carousel3,
        assets.phone_carousel4,
        assets.phone_carousel5,
        assets.phone_carousel6,
        assets.phone_carousel7,
        assets.phone_carousel8,
        assets.phone_carousel9,
        assets.phone_carousel10,
    ]

    const topCategories = [
        { image: assets.top_categories3, label: 'Home decor' },
        { image: assets.top_categories4, label: "Women's wear" },
        { image: assets.top_categories2, label: 'Cushions & pillows' },
        { image: assets.top_categories1, label: 'Beauty products' },
    ];

    const sportsOutdoor = [
        { image: assets.sports_outdoor1, label: 'Sports & fitness' },
        { image: assets.sports_outdoor2, label: 'Automotive' },
        { image: assets.sports_outdoor3, label: 'Tools' },
        { image: assets.sports_outdoor4, label: 'Garden & outdoor' },
    ];

    const amazonBrand = [
        { image: assets.amazon_brand1, label: 'Cookware & dining' },
        { image: assets.amazon_brand3, label: 'Home essentials' },
        { image: assets.amazon_brand2, label: 'Daily essentials' },
        { image: assets.amazon_brand4, label: 'Premium styles' },
    ];

    const mekeupCarousel = [
        assets.mekeup_carousel1,
        assets.mekeup_carousel2,
        assets.mekeup_carousel3,
        assets.mekeup_carousel4,
        assets.mekeup_carousel5,
        assets.mekeup_carousel6,
        assets.mekeup_carousel7,
        assets.mekeup_carousel8,
        assets.mekeup_carousel9,
        assets.mekeup_carousel10,
        assets.mekeup_carousel11,
        assets.mekeup_carousel12,
        assets.mekeup_carousel13,
        assets.mekeup_carousel14,
        assets.mekeup_carousel15,
        assets.mekeup_carousel16,
        assets.mekeup_carousel17,
        assets.mekeup_carousel18,
    ]

    const {
        isPrimeCardOpen,
        openPrimeCard,
        closePrimeCard,
        isSigninModalOpen,
        openSigninModal,
        closeSigninModal,
        isSidebarOpen,
        closeSidebar
    } = useModal();


    useEffect(() => {
        document.body.style.overflow = isSidebarOpen ? 'hidden' : 'auto';
    }, [isSidebarOpen]);


    return (
        <div className='relative min-h-screen h-full bg-gray-200'>

            <Carousel images={images} />

            {
                isPrimeCardOpen && (
                    <div className=''>
                        <div className='bg-black h-full opacity-60 w-screen z-50 absolute inset-0'></div>
                        <div
                            className='absolute left-1/2 -top-1 -translate-x-1/2 z-50'
                            onMouseEnter={openPrimeCard}
                            onMouseLeave={closePrimeCard}
                        >
                            <PrimeCard
                                heading="Shopping plans starting at ₹399/year"
                                para="Get FREE same/1-day delivery, Prime offers & more"
                                image={assets.prime_img}
                            />
                        </div>
                    </div>
                )
            }

            {
                isSigninModalOpen && (
                    <div className=''>
                        <div className='bg-black h-full opacity-60 w-screen z-50 absolute inset-0'></div>
                        <div
                            className='absolute -right-42 -top-11 -translate-x-1/2 z-50'
                            onMouseEnter={openSigninModal}
                            onMouseLeave={closeSigninModal}
                        >

                            <SignInCard />
                        </div>
                    </div>
                )
            }


            {
                isSidebarOpen && (
                    <div className=''>
                        <div
                            className='bg-black h-full opacity-70 z-40 absolute left-0 -top-25 inset-0 transition-opacity duration-300'
                            onClick={closeSidebar}
                        ></div>
                        <div className={`fixed top-0 left-0 bottom-0 z-50 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                            <Sidebar />

                        </div>
                    </div>
                )
            }


            <div className="pointer-events-none absolute top-[350px] h-1/5 inset-0 bg-gradient-to-b from-transparent via-white to-gray-200"></div>

            <div className='flex justify-evenly absolute top-[250px] inset-0 px-2.5 max-h-[420px]'>

                <SingleImageCard
                    heading="Up to 75% off | Electronics & Accessories"
                    image={assets.electronics}
                    linkText="See dll deals"
                />

                <MultiImageCard
                    heading="Up to 80% off | Home, kitchen & more"
                    items={sampleItems}
                    linkText="See all deals"
                />

                <MultiImageCard
                    heading="Up to 65% off | Offers on top brands"
                    items={topBrands}
                    linkText="See all deals"
                />

                <div className='max-h-[420px] space-y-6 relative'>
                    <SimpleCard
                        heading={"Sign in for your best experience"}
                        className='max-h-[150px] h-full'
                    />

                    <SponsoredCard
                        heading="Orient Electric Enamour Classic Pro Geyser|15L Storage Water Heater"
                        image={assets.orient}
                        vote="606"
                        off="62%"
                        sale="Freedom Sale Deal"
                        price="5,499"
                        MRP="14,490.00"
                    />

                    <div className='absolute -bottom-4.5 right-[25px] z-50 flex justify-center items-center space-x-1 opacity-50 cursor-pointer hover:opacity-90'>
                        <span className='text-xs'>Sponsered</span>
                        <IoMdInformationCircle size={15} className='opacity-60' />
                    </div>
                </div>

            </div>

            <div className='-mt-32 mx-7 pb-7 space-y-6'>
                <MultiItemCarousel
                    images={homeKitchenCarousel}
                    heading={"Up to 80% off | Home, kitchen & outdoors"}
                    linkText={"See all offers"}
                    visibleCount={5}
                    className='px-6'
                />
                <MultiItemCarousel
                    images={phoneCarousel}
                    heading={"Up to 40% off | Best flagship phones on sale"}
                    linkText={"Explore more"}
                />

                <div className='flex justify-between inset-0'>
                    <MultiImageCard
                        heading="Up to 70% off | Top categories from Small Businesses"
                        items={topCategories}
                        linkText="See all offers"
                    />
                    <MultiImageCard
                        heading="Minimum 50% off | Amazon Brands & more"
                        items={amazonBrand}
                        linkText="See all deals"
                    />
                    <MultiImageCard
                        heading="Up to 80% off | Sports, outdoor & more"
                        items={sportsOutdoor}
                        linkText="See all deals"
                    />
                    <SingleImageCard
                        heading="Up to 60% off | Amazon Renewed"
                        image={assets.renued}
                        linkText="See all deals"
                    />
                </div>

                <MultiItemCarousel
                    images={mekeupCarousel}
                    heading={"Starting ₹99 + 20% cashback on first order | Beauty & makeup"}
                    linkText={"See all offers"}
                    className='px-7'
                />

                <div className='relative'>
                    <BigSponsoredCard
                        heading="Let's Play® Coaster Commercial Upright Elliptical Cross Trainer for Home Gym Full Body Workout | 32 Level Magnetic Resistance | 36kg Flywheel | Max 150kg Weight"
                        image={assets.bigSponsore}
                        vote="606"
                        off="50%"
                        sale="Freedom Sale Deal"
                        price="79,999"
                        MRP="1,59,999.00"
                    />

                    <div className='absolute -bottom-4 right-64 z-50 flex justify-center items-center space-x-1 opacity-60 cursor-pointer hover:opacity-90'>
                        <span className='text-xs'>Sponsered</span>
                        <IoMdInformationCircle size={15} className='opacity-60' />
                    </div>
                </div>

            </div>


        </div>
    )
}

export default Hero
