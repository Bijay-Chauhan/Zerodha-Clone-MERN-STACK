import React, { useState } from "react";

import Hero from "./Hero";
import CreateTicket from "./CreateTicket";

import "../../styles/supportPage.css";

function SupportPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="support-page">
      <Hero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <CreateTicket searchQuery={searchQuery} />
    </div>
  );
}

export default SupportPage;
