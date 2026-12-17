"use client";
import Carousel from "react-bootstrap/Carousel";
import "bootstrap/dist/css/bootstrap.min.css";
import DemoVideo from "./demo_video";

export default function AmethystCarousel() {
  return (
    <div className="w-full">
      <Carousel interval={null} variant="dark" indicators={false} slide={true}>
        <Carousel.Item>
          <div className="flex flex-col items-center justify-center w-4/5 mx-auto pb-2">
            <DemoVideo source="/2xAmethyst_Add_Demo.mp4" />
            <h3 className="pt-3">Create Flashcards</h3>
          </div>
        </Carousel.Item>
        <Carousel.Item>
          <div className="flex flex-col items-center justify-center w-4/5 mx-auto pb-2">
            <DemoVideo source="/2xAmethyst_Select_Demo.mp4" />
            <h3 className="pt-3">Select From Nested Decks</h3>
          </div>
        </Carousel.Item>
        <Carousel.Item>
          <div className="flex flex-col items-center justify-center w-4/5 mx-auto pb-2">
            <DemoVideo source="/2xAmethyst_Edit_Demo.mp4" />
            <h3 className="pt-3">Edit with Rich Text</h3>
          </div>
        </Carousel.Item>
      </Carousel>
    </div>
  );
}
