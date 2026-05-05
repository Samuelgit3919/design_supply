import type { Metadata } from "next";
import { GalleryClientPage } from "./gallery-client";

export const metadata: Metadata = {
  title: "Gallery — Furniture Transformations",
  description:
    "Browse our portfolio of custom closets, kitchen cabinets, wardrobes, living rooms, and office storage. Find inspiration for your next project.",
};

export default function GalleryPage() {
  return <GalleryClientPage />;
}
