import React from "react";

import Facebook from "../../molecules/Facebook/Facebook";
import TripAdvisor from "../../molecules/TripAdvisor/TripAdvisor";
import Instagram from "../../molecules/Instagram/Instagram";
import TikTok from "../../molecules/TikTok/TikTok";

const SocialMediaPlugins = () => {
  return (
    <div className="grid grid-cols-1 justify-items-center gap-8 md:grid-cols-2 lg:grid-cols-4">
      <Facebook />
      <TripAdvisor />
      <Instagram />
      <TikTok />
    </div>
  );
};
export default SocialMediaPlugins;
