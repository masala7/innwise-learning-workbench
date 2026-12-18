import { createFileRoute } from "@tanstack/react-router";
import { DashboardPage } from "@/components/workbench-pages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Operations Learning Dashboard | AvantStay" },
      {
        name: "description",
        content:
          "Monitor operational learning, active builds, and field performance across AvantStay markets.",
      },
      { property: "og:title", content: "Operations Learning Dashboard | AvantStay" },
      {
        property: "og:description",
        content:
          "Monitor operational learning, active builds, and field performance across AvantStay markets.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DashboardPage,
});
