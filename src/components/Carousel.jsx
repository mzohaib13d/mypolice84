// src/components/Carousel.jsx
import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CarouselFade() {
  const images = [
    "./assets/img1.jpg",
    "./assets/img2.jpg",
    "./assets/img3.png",
    "./assets/img4.jpg",
    "./assets/img5.jpg",
    "./assets/img6.jpg",
    "./assets/img7.jpg",
    "./assets/img8.jpg",
    "./assets/img9.png",
    "./assets/img10.jpg",
  ];

  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    console.log("Carousel mounted, images:", images);
    console.log("Current image:", images[index]);
    
    const interval = setInterval(() => {
      setIndex((prev) => {
        const newIndex = (prev + 1) % images.length;
        console.log("Changing to index:", newIndex, "Image:", images[newIndex]);
        return newIndex;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="w-full h-[80vh] mt-16 relative overflow-hidden bg-red-500"> {/* Added background color for visibility */}
      <AnimatePresence mode="wait">
        <motion.img
          key={index}
          src={images[index]}
          alt={`slide-${index}`}
          className="w-full h-[80vh] object-cover absolute top-0 left-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onError={(e) => {
            console.error("Image failed to load:", images[index]);
            e.target.style.display = 'none';
          }}
          onLoad={() => console.log("Image loaded successfully:", images[index])}
        />
      </AnimatePresence>
      
      {/* Debug info */}
      <div className="absolute bottom-4 left-4 bg-black/70 text-white p-2 rounded text-sm">
        Image {index + 1} of {images.length}
      </div>
    </div>
  );
}