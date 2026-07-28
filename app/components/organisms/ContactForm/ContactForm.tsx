import React from "react";

import { Button, LabelInput, TextArea } from "@/app/components";

type SetStateString = React.Dispatch<React.SetStateAction<string>>;

type ContactPageFormProps = {
  handleSubmit: React.FormEventHandler<HTMLFormElement>;
  name: string;
  setName: SetStateString;
  email: string;
  setEmail: SetStateString;
  tour: string;
  setTour: SetStateString;
  message: string;
  setMessage: SetStateString;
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

const ContactForm = ({
  handleSubmit,
  name,
  setName,
  email,
  setEmail,
  message,
  setMessage,
  tour,
  setTour,
}: ContactPageFormProps) => {
  return (
    <form className="flex flex-col gap-y-3.5" onSubmit={handleSubmit}>
      <LabelInput
        type="text"
        value={name}
        handleOnChange={setName}
        placeholder=""
        label="Name"
        id="name"
      />

      <LabelInput
        type="email"
        value={email}
        handleOnChange={setEmail}
        placeholder=""
        label="Email"
        id="email"
      />
      <LabelInput
        type="text"
        value={tour}
        handleOnChange={setTour}
        placeholder=""
        id="tour"
        label="Tour"
      />
      <TextArea
        value={message}
        onChange={setMessage}
        label="Message"
        id="message"
        height="h-52"
      />
      <Button styles="mx-auto">Book Now</Button>
    </form>
  );
};

export default ContactForm;
