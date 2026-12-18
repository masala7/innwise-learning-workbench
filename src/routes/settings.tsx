import { createFileRoute } from "@tanstack/react-router";
import { SettingsPage } from "@/components/workbench-pages";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings & Integrations | AvantStay" },
      {
        name: "description",
        content:
          "Preview workspace roles, localization, field settings, and external integration controls.",
      },
      { property: "og:title", content: "Settings & Integrations | AvantStay" },
      {
        property: "og:description",
        content:
          "Preview workspace roles, localization, field settings, and external integration controls.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsPage,
});
