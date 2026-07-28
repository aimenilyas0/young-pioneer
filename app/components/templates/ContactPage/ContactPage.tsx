"use client";

import React, { useState } from "react";
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";
import axios from "axios";

import {
  ContactPageLogosAndWhatsApp,
  ListItems,
  ContactForm,
  Container,
  Divider,
} from "@/app/components";

import MailingList from "../../molecules/MailingList/MailingList";

import scroll from "../../../../public/images/Scroll.svg";
import maskHappy from "../../../../public/images/MaskHappy.svg";
import speakerHigh from "../../../../public/images/SpeakerHigh.svg";
import browsers from "../../../../public/images/Browsers.svg";

import "react-toastify/dist/ReactToastify.css";

const emails = [
  {
    id: 1,
    email: "tours@youngpioneertours.com",
    description: "General & Sales Inquiry",
    image: scroll,
    alt: "scroll icon",
  },
  {
    id: 2,
    email: "gareth@youngpioneertours.com",
    description: "Cultural Projects",
    image: speakerHigh,
    alt: "speaker icon",
  },
  {
    id: 3,
    email: "rowan@youngpioneertours.com",
    description: "Press & Media",
    image: maskHappy,
    alt: "mask icon",
  },
  {
    id: 4,
    email: " webmaster@youngpioneertours.com",
    description: " Webmaster",
    image: browsers,
    alt: "browser icon",
  },
];

const ContactPage = () => {
  // const [isRecaptchaVerified, setIsRecaptchaVerified] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [tour, setTour] = useState("");

  // const handleRecaptchaChange = (value: any) => {
  //   console.log("value: ", value);
  //   setIsRecaptchaVerified(!!value);
  // };

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    const toastId = toast.loading("Submitting...");
    try {
      if (name && email && tour && message) {
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_YPT_URL}/contact-save`,
          { name, email, tour, message },
        );
        if (res.status === 200) {
          setEmail("");
          setName("");
          setMessage("");
          setTour("");
          toast.update(toastId, {
            render: "Message Sent!",
            type: "success",
            isLoading: false,
            autoClose: 5000,
          });
        }
      } else {
        toast.update(toastId, {
          render: "Please fill all the fields!!",
          type: "error",
          isLoading: false,
          autoClose: 5000,
        });
      }
    } catch (err) {
      toast.update(toastId, {
        render: "Error sending message!",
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
    <>
      <ToastContainer />
      <section className="bg-c-gray">
        <div className="bg-plaster py-16 pb-0 text-bold-black sm:py-16 lg:py-20">
          <Container>
            <div className="relative flex flex-col justify-between">
              <div className="mb-14 lg:w-[46%] xl:w-1/2">
                <h2 className="text-3xl font-medium uppercase">Contact</h2>
                <div className="mt-10 space-y-12">
                  {emails?.map((data) => (
                    <ListItems
                      key={data.id}
                      email={data.email}
                      description={data.description}
                      image={data.image}
                      alt={data.alt}
                    />
                  ))}
                </div>
              </div>
              <div className="right-0 flex w-[calc(100%+40px)] -translate-x-5 flex-col bg-white px-5 py-14 sm:w-full sm:max-w-[510px] sm:translate-x-0 sm:self-center sm:rounded-xl sm:px-18 lg:absolute">
                <h2 className="mb-7 flex text-center text-2xl font-semibold uppercase">
                  Get in touch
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
                />
              </div>
            </div>
          </Container>
        </div>
        <div className="pb-16">
          <Divider space="!py-15" />
          <Container>
            <ContactPageLogosAndWhatsApp />
            <MailingList styles="mt-10 !bg-zinc-100 !px-0" />
          </Container>
          <Divider space="md:!py-2.5" />
        </div>
      </section>
    </>
  );
};

export default ContactPage;
