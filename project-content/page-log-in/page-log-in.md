The Log In page is the single secure gateway for your entire Operations Learning OS. Because your platform serves two very different audiences—internal/remote ops leaders on desktops and frontline cleaners/maintenance techs on mobile phones—this page needs to be fast, lightweight, mobile-friendly, and handle smart role-based routing right after authentication.

What It Should Do
Authenticate users cleanly: Support email/password sign-in, magic links (great for busy field techs who forget passwords), or company SSO (Google/Microsoft Workspace) if AvantStay uses it.

Handle account recovery: Include a simple Forgot Password / reset flow and clear, plain-language error messages.

Route users automatically by role: Immediately inspect the signed-in user's role and send them to their proper home page instead of dumping everyone on Page 1.

Support localization from screen one: Offer a subtle language toggle (English / Spanish / Portuguese) so field teams across Latin America can sign in comfortably.

Keep design minimal: Match your clean, light Apple-style UI—centered card, AvantStay mark, clear inputs, no clutter or marketing fluff.

User Flow
Land on /login: Any unauthenticated visitor trying to access Pages 1–8 is automatically redirected here.

Choose sign-in method: User enters email + password, clicks Send Magic Link, or taps Continue with Google / SSO.

Verify & fetch profile: Supabase Auth validates the credentials and creates a session; the app immediately fetches the user's profiles row (role, region, preferred_language, is_active).

Check account status:

If is_active is false (e.g., a former contractor or cleaner), sign them out immediately and show a polite "Account deactivated — contact Market Ops" message.

Smart role-based redirect:

Admin / ID Specialist → Page 1 (Operations Learning Dashboard)

SMEs / Regional Ops / Guest & Owner Relations Leads → Page 1 or Page 2 (SME Intake)

Market Directors / Area Managers → Page 1 or Page 6 (Desktop Leadership & Onboarding Paths)

Frontline Cleaners & Maintenance Techs → Page 5 (Mobile-First Field View)

Already signed in? If a user visits /login with an active session, skip the form and redirect straight to their home page.

Who It Is Accessible To
Everyone (unauthenticated / public): It is the only page accessible without an active session.

Important — Invite-only vs. open sign-up: For an internal operations platform, disable open public sign-ups in Supabase Auth. Only let Admins (from Page 8: Settings & Integrations) invite new users or provision accounts, so strangers can't create accounts and poke around your internal SOPs.

Database Connection (Supabase)
Authentication relies on Supabase Auth (auth.users) paired with your own public.profiles table so your app knows each person's role, market/region, and active status.

Core table to pair with auth.users:

profiles:

id (uuid, primary key, references auth.users(id) on delete cascade)

full_name (text)

email (text)

role (text — e.g., 'admin', 'sme', 'director', 'field_learner')

region (text — e.g., 'Mexico', 'Brazil', 'US West', 'UK')

preferred_language (text — e.g., 'en', 'es', 'pt')

is_active (boolean, default true)

last_login_at (timestamptz)

created_at (timestamptz)

How it connects automatically:

Add a Postgres trigger on auth.users (after insert) that automatically creates a matching row in public.profiles whenever you invite a user from the Supabase dashboard or Page 8.

On the frontend, call supabase.auth.signInWithPassword(), supabase.auth.signInWithOtp() (for magic links), or supabase.auth.signInWithOAuth(), then fetch profiles for the current user.id and update last_login_at.

Store authoritative roles in profiles.role (or JWT app_metadata), never in client-editable user_metadata.

Security & RLS:

Enable RLS on public.profiles.

Allow authenticated users to read their own profile (id = (select auth.uid())) and update only safe fields like preferred_language or last_login_at—prevent users from changing their own role or is_active status.

Protect Pages 1–8 using route guards/middleware on the server (or client + RLS) so unauthenticated requests never receive data even if someone guesses a URL like /settings or /ai-studio.