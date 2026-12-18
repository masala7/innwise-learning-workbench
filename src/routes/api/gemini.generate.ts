import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";

type GenerateInput = {
  intakeId: string;
  intakeTitle: string;
  objective: string;
  audience: string;
  language: "EN" | "ES" | "PT";
  format: string;
  tone: string;
};

type GeneratedDraft = {
  title: string;
  outline: string[];
  script: string[];
  quiz: Array<{ question: string; choices: string[]; answer: number }>;
  scenario: {
    situation: string;
    choices: Array<{ label: string; feedback: string }>;
  };
};

export const Route = createFileRoute("/api/gemini/generate")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const authorization = request.headers.get("authorization");
        const token = authorization?.replace(/^Bearer\s+/i, "").trim();
        const supabaseUrl = process.env.SUPABASE_URL;
        const supabaseKey =
          process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
        const geminiKey = process.env.GEMINI_API_KEY;
        const geminiModel = process.env.GEMINI_MODEL || "gemini-2.5-flash";
        const geminiVersion = process.env.GEMINI_API_VERSION || "v1beta";

        if (!token) {
          return Response.json({ error: "Authentication required." }, { status: 401 });
        }
        if (!supabaseUrl || !supabaseKey) {
          return Response.json(
            { error: "Supabase server configuration is missing." },
            { status: 500 },
          );
        }
        if (!geminiKey) {
          return Response.json({ error: "Gemini API configuration is missing." }, { status: 500 });
        }

        let input: GenerateInput;
        try {
          input = await request.json();
        } catch {
          return Response.json({ error: "Invalid JSON request." }, { status: 400 });
        }

        if (!input.intakeTitle?.trim() || !input.objective?.trim() || !input.audience?.trim()) {
          return Response.json(
            { error: "Intake, objective, and audience are required." },
            { status: 400 },
          );
        }

        const admin = createClient(supabaseUrl, supabaseKey, {
          auth: { persistSession: false, autoRefreshToken: false },
        });
        const { data: authData, error: authError } = await admin.auth.getUser(token);
        if (authError || !authData.user) {
          return Response.json({ error: "Invalid or expired session." }, { status: 401 });
        }

        const prompt = `Create a practical operations learning prototype.
Return only valid JSON matching this exact shape:
{
  "title": "string",
  "outline": ["lesson title"],
  "script": ["short spoken script section"],
  "quiz": [{"question":"string","choices":["string"],"answer":0}],
  "scenario": {
    "situation":"string",
    "choices":[{"label":"string","feedback":"string"}]
  }
}

Context:
- Intake: ${input.intakeTitle}
- Intake ID: ${input.intakeId || "not-linked"}
- Learning objective: ${input.objective}
- Target audience: ${input.audience}
- Language: ${input.language}
- Output format: ${input.format}
- Tone and reading level: ${input.tone}

Requirements:
- Keep language clear and appropriate for the requested audience.
- Make it concise and immediately useful in operations.
- Include 3 to 5 quiz choices and no extra fields.
- Include 3 realistic branching scenario choices.
- Use only the requested language.`;

        const geminiResponse = await fetch(
          `https://generativelanguage.googleapis.com/${geminiVersion}/models/${encodeURIComponent(geminiModel)}:generateContent`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": geminiKey,
            },
            body: JSON.stringify({
              contents: [{ role: "user", parts: [{ text: prompt }] }],
              generationConfig: {
                temperature: 0.4,
                maxOutputTokens: 4096,
                responseMimeType: "application/json",
              },
            }),
          },
        );

        if (!geminiResponse.ok) {
          const detail = await geminiResponse.text();
          return Response.json(
            { error: "Gemini generation failed.", detail: detail.slice(0, 500) },
            { status: 502 },
          );
        }

        const geminiPayload = await geminiResponse.json();
        const text = geminiPayload?.candidates?.[0]?.content?.parts
          ?.map((part: { text?: string }) => part.text || "")
          .join("")
          .trim();
        if (!text) {
          return Response.json({ error: "Gemini returned no draft content." }, { status: 502 });
        }

        let draft: GeneratedDraft;
        try {
          draft = JSON.parse(text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, ""));
        } catch {
          return Response.json(
            { error: "Gemini returned invalid JSON.", detail: text.slice(0, 500) },
            { status: 502 },
          );
        }

        const prototypeId = crypto.randomUUID();
        const { error: prototypeError } = await admin.from("course_prototypes").insert({
          id: prototypeId,
          intake_id: input.intakeId || null,
          title: draft.title || input.intakeTitle,
          version_label: "v1.0",
          language_code: input.language,
          target_audience: input.audience,
          tone_spec: input.tone,
          status: "Draft",
        });
        if (prototypeError) {
          return Response.json(
            { error: "Could not save the generated prototype.", detail: prototypeError.message },
            { status: 500 },
          );
        }

        const sections = [
          {
            prototype_id: prototypeId,
            section_type: "outline",
            title: "Course outline",
            script_body: JSON.stringify(draft.outline),
            scenario_options: [],
            sort_order: 0,
          },
          {
            prototype_id: prototypeId,
            section_type: "microlearning_script",
            title: "Microlearning script",
            script_body: JSON.stringify(draft.script),
            scenario_options: [],
            sort_order: 1,
          },
          {
            prototype_id: prototypeId,
            section_type: "quiz",
            title: "Knowledge check",
            script_body: JSON.stringify(draft.quiz),
            scenario_options: draft.quiz,
            sort_order: 2,
          },
          {
            prototype_id: prototypeId,
            section_type: "scenario",
            title: "Branching scenario",
            script_body: draft.scenario.situation,
            scenario_options: draft.scenario.choices,
            sort_order: 3,
          },
        ];
        const { error: sectionsError } = await admin.from("prototype_sections").insert(sections);
        if (sectionsError) {
          return Response.json(
            {
              error: "Prototype saved but sections could not be stored.",
              detail: sectionsError.message,
            },
            { status: 500 },
          );
        }

        return Response.json({ prototypeId, draft });
      },
    },
  },
});
