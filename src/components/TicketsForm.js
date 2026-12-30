import React, { useState } from "react";

export default function TicketsForm() {
  const [titel, setTitel] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("1");

  const priorityLabels = {
    1: "Low",
    2: "Medium",
    3: "High",
  };

  const clearform = () => {
    setTitel("");
    setDescription("");
    setPriority("1");
  };
  return <></>;
}
