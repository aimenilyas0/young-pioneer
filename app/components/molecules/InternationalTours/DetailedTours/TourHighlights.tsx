import React from "react";

import Container from "@/app/components/templates/Container/Container";

const data = [
  {
    id: 1,
    text: `Explore all the must see sites of Pyongyang including museums, massive
monuments and more!`,
  },
  {
    id: 2,
    text: `Visit the Korean War Museum - featuring a military guide, the captured
    USS Pueblo and a whole host of other exhibitions, hear the Korean
    perspective on the forgotten war.`,
  },
  {
    id: 3,
    text: `The cheapest tour to explore Pyongyang in March! Less tourists as the
    weather warms up.`,
  },
];

const TourHighlights = () => {
  return (
    <Container>
      <h1 className="mt-5 uppercase text-neutral-900">tour highlights</h1>
      <ul className="mt-3 list-disc px-5 text-[10px] text-neutral-500">
        {data?.map((value) => <li key={value.id}>{value.text}</li>)}
      </ul>
    </Container>
  );
};

export default TourHighlights;
