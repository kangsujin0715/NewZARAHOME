import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import './banner.css';

import "swiper/css";
import "swiper/css/navigation";

import BannerList from "./BannerList.Date";

const Banner = () => {
  return (
    <div className="mt-[44px] relative">
        <button className="custom-prev-button"></button>
        <button className="custom-next-button"></button>

        <Swiper
            modules={[Navigation, Autoplay]}
            slidesPerView={1}
            loop
            speed={500}
            navigation={{
            prevEl: ".custom-prev-button",
            nextEl: ".custom-next-button",
            }}
            autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            }}
        >
        {BannerList.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="relative">
              <div className="absolute inset-0 bg-black/20 z-[1]" />
                <a
                    href="#"
                    className="px-5 py-11 flex justify-center items-center text-white w-full h-[700px]"
                    style={{
                    background: `url(${item.bg}) center / cover no-repeat`,
                    }}
                >
                <h3 className="text-3xl z-[1]">{item.title}</h3>

                <div className="absolute z-[1] w-full bottom-11 flex justify-between items-end text-sm leading-6 px-5 whitespace-pre">
                  <p>{item.explanation}</p>
                  <p>{item.subExplanation}</p>
                </div>
              </a>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;