"use client";
import React, { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

import { HomePageBookNow, ContactForm } from "../..";

type BookTourProps = {
  tourName?: string;
  data?: {
    tour_id: number;
    tour_title: string;
    tour_permalink: string;
    tour_featured_image: string;
    tour_header_image: string;
    tour_slug: string;
    tour_content: string;
  }[];
};

const BookTour = ({ tourName, data }: BookTourProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [tour, setTour] = useState(tourName ? tourName : "");

  const openModal = () => {
    setIsModalOpen(true);
    if (data) {
      const tourTitles = data.map((value) => value.tour_title);
      setMessage(tourTitles.join("\n"));
    } else {
      setMessage("");
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    const toastId = toast.loading("Booking...");
    try {
      if (name && email && tour && message) {
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_YPT_URL}/book-now`,
          { name, email, tour_name: tour, message },
        );
        if (res.status === 200) {
          setEmail("");
          setName("");
          setMessage("");
          setTour("");
          toast.update(toastId, {
            render: "Tour Booked!",
            type: "success",
            isLoading: false,
            autoClose: 5000,
          });
          closeModal();
        }
      } else {
        toast.update(toastId, {
          render: "Please select all the fields!!",
          type: "error",
          isLoading: false,
          autoClose: 5000,
        });
      }
    } catch (err) {
      toast.update(toastId, {
        render: "Error booking tour!",
        type: "error",
        isLoading: false,
        autoClose: 5000,
      });
      console.log("error in sending DataTransfer", err);
    }
    // if (isRecaptchaVerified) {
    //   // Process your form submission
    // } else {
    //   // Handle case where reCAPTCHA is not verified
    // }
  };

  return (
    <div className="z-1004 sticky right-0 top-[83vh] hidden lg:block">
      <ToastContainer />
      <div onClick={openModal}>
        <HomePageBookNow />
      </div>
      {isModalOpen && (
        <div className="z-1002 fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
          <div className="relative flex w-full max-w-md  flex-col gap-y-7 rounded-lg bg-white px-18 py-12">
            <h2 className="sm:text-2xl-2 text-2xl font-semibold text-bold-black">
              Booking Details
            </h2>
            <ContactForm
              name={name}
              setName={setName}
              email={email}
              setEmail={setEmail}
              message={message}
              setMessage={setMessage}
              handleSubmit={handleSubmit}
              tour={tour}
              setTour={setTour}
              data={data}
            />
            <button
              className="absolute right-2 top-2 size-5 cursor-pointer text-center text-lg text-charcoal"
              onClick={closeModal}
            >
              <div className="w-5 origin-[9px_2px] rotate-45 border border-charcoal"></div>
              <div className="w-5 origin-[9px_0px] -rotate-45 border border-charcoal"></div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookTour;
