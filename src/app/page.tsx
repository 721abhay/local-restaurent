import { Hero } from "@/components/features/home/Hero";
import { ChefIntro } from "@/components/features/home/ChefIntro";
import { FeaturedDishes } from "@/components/features/home/FeaturedDishes";
import { TodaysSpecial } from "@/components/features/home/TodaysSpecial";
import { Testimonial } from "@/components/features/home/Testimonial";
import { VisualDelights } from "@/components/features/home/VisualDelights";

export default function Home() {
  return (
    <>
      <Hero />
      <ChefIntro />
      <FeaturedDishes />
      <TodaysSpecial />
      <Testimonial />
      <VisualDelights />
    </>
  );
}
