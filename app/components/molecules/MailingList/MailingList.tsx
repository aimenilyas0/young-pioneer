"use client";

import React, { useState } from "react";

import { Container } from "../..";
import BlogsEmailSubscription from "../SearchAndSubscription/BlogsEmailSubscription";
import ContainerNoPadding from "../../templates/Container/ContainerNoPadding";

type MailingListProps = {
  styles?: string;
  name?: string;
};

const MailingList = ({ styles, name }: MailingListProps) => {
  const [email, setEmail] = useState("");

  return (
    <div className={`mail-list-bg pb-10 ${styles}`}>
      {name && name === "home" ? (
        <Container>
          <div className="flex flex-row items-center gap-10 rounded-xl bg-primary-500 px-5 py-7">
            <div className="flex flex-col gap-y-8 lg:gap-y-0">
              <h3 className="text-3xl uppercase text-white">
                join our mailing list
              </h3>
              <div className="lg:hidden">
                <BlogsEmailSubscription
                  email={email}
                  setEmail={setEmail}
                  styles="!mt-0 !px-0"
                />
              </div>
              <p className="text-base uppercase text-white">
                Be the first to hear about new tours, travel updates and special
                offers.
              </p>
            </div>
            <div className="hidden w-1/2 lg:block">
              <BlogsEmailSubscription
                email={email}
                setEmail={setEmail}
                styles="!mt-0"
              />
            </div>
          </div>
        </Container>
      ) : (
        <ContainerNoPadding>
          <div className="flex flex-row items-center gap-10 rounded-xl bg-primary-500 px-5 py-7">
            <div className="flex flex-col gap-y-8 lg:gap-y-0">
              <h3 className="text-3xl uppercase text-white">
                join our mailing list
              </h3>
              <div className="lg:hidden">
                <BlogsEmailSubscription
                  email={email}
                  setEmail={setEmail}
                  styles="!mt-0 !px-0"
                />
              </div>
              <p className="text-base uppercase text-white">
                Be the first to hear about new tours, travel updates and special
                offers.
              </p>
            </div>
            <div className="hidden w-1/2 lg:block">
              <BlogsEmailSubscription
                email={email}
                setEmail={setEmail}
                styles="!mt-0"
              />
            </div>
          </div>
        </ContainerNoPadding>
      )}
    </div>
  );
};

export default MailingList;
