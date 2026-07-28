import React from "react";

import MailingList from "@/app/components/molecules/MailingList/MailingList";
import { Container } from "@/app/components";

export default async function Page() {
  return (
    <div className="py-20">
      <Container>
        <h3 className="py-10 text-3xl uppercase text-black">
          welcome to our mailing list
        </h3>
      </Container>
      <MailingList styles="!bg-zinc-100" name="home" />
    </div>
  );
}
