import { createFileRoute } from "@tanstack/react-router";
import { StudioPage } from "@/components/workbench-pages";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: "AI Content Studio | AvantStay" },
      {
        name: "description",
        content:
          "Prototype microlearning, field checklists, and scenario-based training for AvantStay operations.",
      },
      { property: "og:title", content: "AI Content Studio | AvantStay" },
      {
        property: "og:description",
        content:
          "Prototype microlearning, field checklists, and scenario-based training for AvantStay operations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StudioPage,
});
