import React, { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "./best.css";

import BestItem from "./BestItem";
import BestList from "./BestList.Date";
import PriceBox from "./PriceBox";
import PopupModal from "../common/popup/Popup";

const Best = () => {
  const [openModal, setOpenModal] = useState(false);
  const [selectedBest, setSelectedBest] = useState(null);

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <div className="w-full border-t border-[#C1C1C1]">
      <h2 className="main-title">BEST PICK</h2>

      <div className="relative">
        <button ref={prevRef} className="best custom-prev-button" />
        <button ref={nextRef} className="best custom-next-button" />

        <Swiper
          loop
          modules={[Navigation]}
          slidesPerView={6}
          onInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;

            swiper.navigation.init();
            swiper.navigation.update();
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            600: { slidesPerView: 2 },
            1024: { slidesPerView: 6 },
          }}
        >
          {BestList.map((best, index) => (
            <SwiperSlide key={index}>
              <BestItem
                best={best}
                setOpen={setOpenModal}
                setSelectedBest={setSelectedBest}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {openModal && (
        <PopupModal
          open={openModal}
          setOpen={setOpenModal}
          best={selectedBest}
          width="880px"
          height="600px"
        >
          <img src={selectedBest.src} alt={selectedBest.title} />
          <div className="p-5 pt-11 grow">
            <PriceBox item={selectedBest} />
          </div>
        </PopupModal>
      )}
    </div>
  );
};

export default Best;