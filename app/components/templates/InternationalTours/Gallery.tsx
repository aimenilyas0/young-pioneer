import React from "react";

import GalleryBigScreen from "../../organisms/Gallery/GalleryBigScreen";
import GallerySlider from "../../organisms/Gallery/GallerySlider";
import { Button, Container, Divider } from "../..";

type GalleryProps = {
  images: string[];
};

const Gallery = ({ images }: GalleryProps) => {
  return (
    <section>
      <Container>
        <div className="w-full py-10">
          {/* <div className="flex flex-row justify-between">
            <h2 className="text-3xl font-medium uppercase">Gallery</h2>
            <Button>See All</Button>
          </div> */}
          <div className="grid grid-flow-col justify-center">
            <GalleryBigScreen images={images} />
          </div>
        </div>
        <GallerySlider images={images} />
      </Container>
      <Divider space="pb-10" />
    </section>
  );
};

export default Gallery;
