import Categories from "@/components/Categories";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import ProviderCard from "@/components/ProviderCard";
import Image from "next/image";
import ListService from "./list-service/page";
import AreYOu from "@/components/AreYou";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <HowItWorks />
      <Categories />
      <ProviderCard />
      <AreYOu />
      <Footer />
    </div>
  );
}
