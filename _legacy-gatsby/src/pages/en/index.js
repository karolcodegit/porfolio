import React from "react";
import HomePage from "../../components/HomePage";
import Seo from "../../components/Seo/Seo";
import { en } from "../../content";

export default function EnglishPage() {
  return <HomePage content={en} />;
}

export function Head() {
  return <Seo content={en} />;
}
