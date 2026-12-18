import { createFileRoute } from "@tanstack/react-router";
import { FieldPage } from "@/components/workbench-pages";

export const Route = createFileRoute("/field")({
  head: () => ({
    meta: [
      { title: "Mobile Field Learning | AvantStay" },
      {
        name: "description",
        content:
          "Preview just-in-time field guides, mobile checklists, and task verification for operations teams.",
      },
      { property: "og:title", content: "Mobile Field Learning | AvantStay" },
      {
        property: "og:description",
        content:
          "Preview just-in-time field guides, mobile checklists, and task verification for operations teams.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FieldPage,
});
