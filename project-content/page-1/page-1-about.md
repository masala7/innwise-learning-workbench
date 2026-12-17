Page 1 (Operations Learning Dashboard) acts as your operational control tower: it pulls training progress and operational metrics into one place so you can spot where learning needs to happen, kick off builds, and prove whether training actually moves business numbers.

What It Should Do
Connect learning to business KPIs: Show training completion and onboarding speed alongside short-term rental metrics like guest cleanliness/review scores, maintenance SLA compliance, and ticket reopen rates.

Track active work at a glance: Display current training sprints, items waiting on SME review, and courses moving through AI drafting.

Surface friction alerts: Highlight operational bottlenecks (such as slow turnovers or recurring equipment tickets in a specific market) with one-click shortcuts to start a gap analysis or draft a microlearning module.

Give fast entry points: Provide quick actions for + New SME Intake, AI Content Draft, and exporting KPI snapshots.

User Flow
Sign in & load scope: User authenticates via Supabase Auth; the app reads their profile (role, region, department) and filters visible metrics and alerts accordingly.

Scan health & alerts: User checks KPI cards and friction alerts to see where SLAs or guest scores are dipping.

Drill down or act:

Clicking an alert or "Auto-Draft Module" routes to Page 2 (SME Intake & Gap Analysis) or Page 3 (AI Studio) with that topic pre-selected.

Clicking "+ New SME Intake" opens intake creation on Page 2.

Clicking a sprint card jumps to Page 7 (Agile Sprint Board).

Using the top search bar searches across SOPs, courses, and sprints.

Who It Is Accessible To
Instructional Designer / AI Learning Specialist (Admin): Full access to all KPIs, global sprints, AI shortcuts, exports, and alerts across regions.

Market / Area Directors & Ops Leadership: Read-focused access to KPIs, onboarding/completion rollups, and operational friction alerts for their assigned markets/regions.

SMEs (Regional Ops, Maintenance, Guest/Owner Relations Leads): Restricted view focused on items/metrics relevant to their domain and pending review queue (not full system admin controls).

Frontline Cleaners & Maintenance Techs: Generally routed to Page 5 (Mobile-First Field View) rather than this executive/ID dashboard.

Database Connection (Supabase)
Instead of wiring Page 1 to live PMS/ticketing APIs on day one, model clean Postgres tables in Supabase and power the dashboard via views/RPCs or queries:

Core tables to support Page 1:

profiles (id matching auth.users.id, full_name, role, region, department)

kpi_snapshots (id, metric_key, label, value, delta_text, region, recorded_at)

friction_alerts (id, title, recommendation, region, domain, severity, status, created_at)

courses & sprint_items (id, title, domain, stage, progress_pct, sme_id, updated_at)

sme_intakes (id, title, input_type, summary, submitted_by, created_at)

How the frontend connects:

Use the Supabase client (with SSR/session auth in your web framework) to fetch dashboard widgets in parallel, and optionally subscribe to Supabase Realtime on sprint_items or friction_alerts so board/alert updates appear live.

Security & RLS (critical):

Enable Row Level Security (RLS) on every exposed table, revoke default broad access from anon as needed, grant appropriate privileges to authenticated, and write policies using (select auth.uid()) plus role/region checks (ideally storing authoritative roles in profiles or JWT app_metadata, never trusting client-editable user_metadata).

If you pull external data from a PMS, Slack/WhatsApp, or LMS via webhooks/cron, run those writes server-side (e.g., an Edge Function or backend route using the service_role key—never exposed in browser code).
