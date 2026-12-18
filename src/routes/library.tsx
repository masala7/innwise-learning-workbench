import { createFileRoute } from "@tanstack/react-router";
import { LibraryPage } from "@/components/workbench-pages";

export const Route = createFileRoute("/library")({
  head: () => ({
    meta: [
      { title: "Course & SOP Library | AvantStay" },
      {
        name: "description",
        content:
          "Browse and filter field guides, microlearning, leadership paths, and operating standards.",
      },
      { property: "og:title", content: "Course & SOP Library | AvantStay" },
      {
        property: "og:description",
        content:
          "Browse and filter field guides, microlearning, leadership paths, and operating standards.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LibraryPage,
});
