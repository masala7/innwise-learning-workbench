import { createFileRoute } from "@tanstack/react-router";
import { IntakePage } from "@/components/workbench-pages";

export const Route = createFileRoute("/intake")({
  head: () => ({
    meta: [
      { title: "SME Intake & Gap Analysis | AvantStay" },
      {
        name: "description",
        content:
          "Capture operational problems and turn field insights into practical learning interventions.",
      },
      { property: "og:title", content: "SME Intake & Gap Analysis | AvantStay" },
      {
        property: "og:description",
        content:
          "Capture operational problems and turn field insights into practical learning interventions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IntakePage,
});
