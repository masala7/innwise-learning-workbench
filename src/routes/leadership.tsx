import { createFileRoute } from "@tanstack/react-router";
import { LeadershipPage } from "@/components/workbench-pages";

export const Route = createFileRoute("/leadership")({
  head: () => ({
    meta: [
      { title: "Leadership & Onboarding | AvantStay" },
      {
        name: "description",
        content:
          "Explore role-based onboarding journeys, leadership practice, and executive briefings.",
      },
      { property: "og:title", content: "Leadership & Onboarding | AvantStay" },
      {
        property: "og:description",
        content:
          "Explore role-based onboarding journeys, leadership practice, and executive briefings.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LeadershipPage,
});
