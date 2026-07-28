"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

import ToolTip from "../ToolTip/ToolTip";
import InstagramSVG from "../../atoms/InstagramSVG/InstagramSVG";
import PlayButtonSVG from "../../atoms/PlayButtonSVG/PlayButtonSVG";
import getAPIData from "@/app/api/getInstagramData";

type InstagramVideosProps = {
  data: {
    id: string;
    username: string;
    caption: string;
    timestamp: string;
    type: string;
    url: string;
    size: [];
    permalink: string;
    shortcode: string;
    videoTitle: string;
    productType: string;
    thumbnail: string;
    thumbnails: {
      s: string;
      m: string;
    };
    likesCount: number;
    commentsCount: number;
    comments: [];
    children: [];
    sources: [];
  }[];
};

const InstagramVideos = ({ data }: InstagramVideosProps) => {
  const [media, setMedia] = useState(data);
  const [visibleVideos, setVisibleVideos] = useState(6);
  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number | null>(
    null,
  );
  const [selectedVideoHoverIndex, setSelectedVideoHoverIndex] = useState<
    number | null
  >(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [showToolTip, setShowtoolTip] = useState<boolean>(false);

  useEffect(() => {
    if (selectedVideoIndex !== null) {
      setVideoUrl(media[selectedVideoIndex]?.url);
    }
  }, [selectedVideoIndex, media]);

  const closeModal = () => {
    setSelectedVideoIndex(null);
    setVideoUrl(null);
  };

  const openModal = (index: number) => {
    setSelectedVideoIndex(index);
  };

  const playNextVideo = () => {
    if (selectedVideoIndex && selectedVideoIndex < media?.length - 1) {
      setSelectedVideoIndex(selectedVideoIndex + 1);
    }
  };

  const playPrevVideo = () => {
    if (selectedVideoIndex && selectedVideoIndex > 0) {
      setSelectedVideoIndex(selectedVideoIndex - 1);
    }
  };

  const handleOnMouseEnter = (index: number) => {
    setIsHovered(true);
    setSelectedVideoHoverIndex(index);
  };

  const handleOnMouseLeave = () => {
    setIsHovered(false);
    setSelectedVideoHoverIndex(null);
  };

  const handleLoadMorePosts = async () => {
    setVisibleVideos(visibleVideos + 6);
    const newData = await getAPIData(data?.length.toString());
    setMedia((prevData) => [...prevData, ...newData?.media]);
  };

  return (
    <div>
      <div className="min-h-97 flex flex-col bg-white px-5 py-5">
        <Image
          src={
            "https://www.youngpioneertours.com/wp-content/uploads/2023/09/cropped-YPT_Logo_Stacked_Plaster-copia-1.png"
          }
          alt="YPT.png"
          height={50}
          width={50}
          className="mb-5 rounded-full"
        />
        <div className="grid grid-cols-3 gap-3">
          {media?.slice(0, visibleVideos)?.map(
            (
              value: {
                id: string;
                username: string;
                caption: string;
                timestamp: string;
                type: string;
                url: string;
                size: [];
                permalink: string;
                shortcode: string;
                videoTitle: string;
                productType: string;
                thumbnail: string;
                thumbnails: {
                  s: string;
                  m: string;
                };
                likesCount: number;
                commentsCount: number;
                comments: [];
                children: [];
                sources: [];
              },
              index,
            ) => (
              <div key={value.id}>
                <div
                  onMouseEnter={() => handleOnMouseEnter(index)}
                  onMouseLeave={() => handleOnMouseLeave()}
                  onClick={() => openModal(index)}
                  className="relative h-16 w-16 cursor-pointer"
                >
                  <Image
                    src={value.thumbnails.s}
                    alt="thumbnail"
                    width={50}
                    height={25}
                    className="h-full w-full"
                  />
                  <PlayButtonSVG />
                  {isHovered &&
                    selectedVideoHoverIndex === index &&
                    (showToolTip ? (
                      <ToolTip content={value.caption}>
                        <InstagramSVG
                          permalink={value.permalink}
                          setShowtoolTip={setShowtoolTip}
                          classes="absolute -top-5 left-10"
                        />
                      </ToolTip>
                    ) : (
                      <InstagramSVG
                        classes="absolute bottom-1 right-1"
                        permalink={value.permalink}
                        setShowtoolTip={setShowtoolTip}
                      />
                    ))}
                </div>
              </div>
            ),
          )}
        </div>
        <button
          onClick={handleLoadMorePosts}
          className="mt-7 self-center rounded-[8px] bg-blue-400 px-2 py-2 text-center text-white hover:cursor-pointer sm:px-5 sm:py-4"
        >
          Load More Posts
        </button>
      </div>
      {videoUrl && (
        <div className="modal-overlay fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="modal relative h-full w-full max-w-[480px] overflow-auto">
            <button
              onClick={closeModal}
              className="absolute right-2 top-2 z-10 cursor-pointer text-[30px] font-bold text-white"
            >
              X
            </button>
            {videoUrl && (
              <video key={selectedVideoIndex} controls className="w-full">
                <source src={videoUrl} type="video/mp4" />
              </video>
            )}
            <div className="absolute left-0 top-1/2 flex max-w-96 justify-between">
              {selectedVideoIndex !== 0 && (
                <button
                  onClick={playPrevVideo}
                  className="text-[90px] font-bold text-white"
                >
                  {"<"}
                </button>
              )}
            </div>
            <div className="absolute right-0 top-1/2 flex max-w-96 justify-between">
              {selectedVideoIndex !== data?.length - 1 && (
                <button
                  onClick={playNextVideo}
                  className="text-[90px] font-bold text-white"
                >
                  {">"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstagramVideos;
