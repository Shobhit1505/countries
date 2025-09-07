import React from "react";
import { useParams } from "react-router-dom";

export default function ContactUs() {
  const param = useParams()
  console.log(param);
  return <h2>ContactUs at shobhit1505@gmail.com</h2>;
}
