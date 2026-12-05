import React from "react";
import HomePage from "../components/HomePage";
import Seo from "../components/Seo/Seo";
import { pl } from "../content";

export default function IndexPage() {
  return <HomePage content={pl} />;
}

export function Head() {
  return <Seo content={pl} />;
}
