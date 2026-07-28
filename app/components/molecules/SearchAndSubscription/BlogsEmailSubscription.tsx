"use client";

import React from "react";
import { toast } from "react-toastify";

import { Input } from "../..";

import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

type BlogsEmailSubscriptionProps = {
  email: string;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
  text?: string;
  styles?: string;
  buttonStyles?: string;
};

const BlogsEmailSubscription = ({
  email,
  setEmail,
  text,
  styles,
  buttonStyles,
}: BlogsEmailSubscriptionProps) => {
  const handleSubscription = async () => {
    try {
      const toastId = toast.loading("Subscribing...");
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_YPT_URL}/subscribe`,
        {
          email,
        },
      );
      if (res.status === 200) {
        toast.update(toastId, {
          render: () => "Subscribed Successfully!",
          type: "success",
          isLoading: false,
          autoClose: 3000,
        });
        setEmail("");
      }
    } catch (err) {
      console.error("error in posting:", err);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSubscription();
    }
  };

  return (
    <div className={`mt-5 w-full px-5 ${styles}`}>
      <div className="relative flex w-full flex-col gap-y-3">
        {text && (
          <h3 className="text-xl font-medium text-bold-black">{text}</h3>
        )}
        <Input
          type="email"
          handleOnChange={setEmail}
          value={email}
          styles="rounded-[7px] bg-white"
          placeholder="Enter your email"
          handleOnKeyDown={handleKeyDown}
        />
        <div
          className={`absolute -bottom-0.5 -right-4 rounded-full border-2 border-gray-300 bg-primary-500 px-6 py-2 ${buttonStyles}`}
        >
          <button
            onClick={() => handleSubscription}
            className="rounded-[50px] bg-primary-500 text-xl font-medium text-red-200"
          >
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogsEmailSubscription;
