import Image from "next/image";
import Banner from "./components/landingPage/Banner";
import OurChef from "./components/landingPage/OurChef";

import Testimonials from "./components/landingPage/Testymonial";
import TopBanner from "./components/landingPage/TopBanner";
import HeadeLine from "./components/landingPage/HeadeLine";

export default function Home() {
  return (
    <div className="">
      {/* <div className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
        <Image
          src="/banner.jpg"
          alt="Banner Image"
          fill
          priority
          className="object-cover z-0"
        />

        <div className="relative z-10 text-center text-white bg-black/30 p-10 rounded-xl">
          <h1 className="text-4xl md:text-6xl font-bold">
            বাজারের জ্যাম আর রান্নার ঝামেলা? সব ছেড়ে দিন আমাদের ওপর!{" "}
          </h1>
          <p className="mt-4 text-lg">
            Delicious food, fresh ingredients, and great vibes.
          </p>
          <button className="mt-6 btn btn-warning">Order Now</button>
        </div>
      </div> */}
      <TopBanner></TopBanner>
      <HeadeLine></HeadeLine>
      <Banner />
      <OurChef />
      <Testimonials></Testimonials>
    </div>
  );
}
