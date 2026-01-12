import { Swiper, SwiperSlide } from "swiper/react";

// استايلات Swiper
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Modules
import {
  Navigation,
  Pagination,
  Autoplay,
  Scrollbar,
  A11y,
} from "swiper/modules";
import { useState } from "react";

export default function Slider() {
  const [imagess, setimagess] = useState([
    { image1: "src/assets/imajes/IMG-20250927-WA0009.jpg" },
    { image2: "src/assets/imajes/IMG-20250927-WA0024.jpg" },
    { image3: "src/assets/imajes/IMG-20250927-WA0024.jpg" },
  ]);

  return (
    <Swiper
      className="w-full bg-fuchsia-900"
      // install Swiper modules
      modules={[Navigation, Pagination, Scrollbar, A11y]}
      spaceBetween={20}
      slidesPerView={3}
      navigation
      pagination={{ clickable: true }}
      scrollbar={{ draggable: true, hide: false }}
      grabCursor={true}
      allowTouchMove={true}
      preventClicks={false}
      preventClicksPropagation={false}
    >
      <SwiperSlide>
        {" "}
        <img src="src/assets/imajes/IMG-20250927-WA0024.jpg" />{" "}
      </SwiperSlide>
      <SwiperSlide>
        {" "}
        <img src="src/assets/imajes/IMG-20250927-WA0024.jpg" />{" "}
      </SwiperSlide>
      <SwiperSlide>
        {" "}
        <img src="src/assets/imajes/IMG-20250927-WA0024.jpg" />{" "}
      </SwiperSlide>
      <SwiperSlide>
        {" "}
        <img src="src/assets/imajes/IMG-20250927-WA0024.jpg" />{" "}
      </SwiperSlide>
      <SwiperSlide>
        {" "}
        <img src="src/assets/imajes/IMG-20250927-WA0024.jpg" />{" "}
      </SwiperSlide>
      <SwiperSlide>
        {" "}
        <img src="src/assets/imajes/IMG-20250927-WA0024.jpg" />{" "}
      </SwiperSlide>
      <SwiperSlide>
        {" "}
        <img src="src/assets/imajes/IMG-20250927-WA0024.jpg" />{" "}
      </SwiperSlide>
      <SwiperSlide>
        {" "}
        <img src="src/assets/imajes/IMG-20250927-WA0024.jpg" />{" "}
      </SwiperSlide>
      <SwiperSlide>
        {" "}
        <img src="src/assets/imajes/IMG-20250927-WA0024.jpg" />{" "}
      </SwiperSlide>
      <SwiperSlide>
        {" "}
        <img src="src/assets/imajes/IMG-20250927-WA0024.jpg" />{" "}
      </SwiperSlide>
      <SwiperSlide>
        {" "}
        <img src="src/assets/imajes/IMG-20250927-WA0024.jpg" />{" "}
      </SwiperSlide>
      <SwiperSlide>
        {" "}
        <img src="src/assets/imajes/IMG-20250927-WA0024.jpg" />{" "}
      </SwiperSlide>
      <SwiperSlide>
        {" "}
        <img src="src/assets/imajes/IMG-20250927-WA0024.jpg" />{" "}
      </SwiperSlide>
      <SwiperSlide>
        {" "}
        <img src="src/assets/imajes/IMG-20250927-WA0024.jpg" />{" "}
      </SwiperSlide>
      <SwiperSlide>
        {" "}
        <img src="src/assets/imajes/IMG-20250927-WA0024.jpg" />{" "}
      </SwiperSlide>
      <SwiperSlide>
        {" "}
        <img src="src/assets/imajes/IMG-20250927-WA0024.jpg" />{" "}
      </SwiperSlide>
      ...
    </Swiper>
  );
}
