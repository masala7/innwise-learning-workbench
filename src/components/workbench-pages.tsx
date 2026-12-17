import { useMemo, useState, type CSSProperties, type FormEvent } from "react";
import {
  Activity,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BadgeCheck,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  ClipboardList,
  Compass,
  Clock3,
  FileAudio,
  FileText,
  Flame,
  Gauge,
  Image,
  Layers3,
  LayoutDashboard,
  Lightbulb,
  ListChecks,
  MapPin,
  MessageCircle,
  Mic2,
  Play,
  Plus,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Settings2,
  Sparkles,
  Target,
  Timer,
  Upload,
  Users,
  Video,
  Wrench,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import {
  calculateProgress,
  catalogCourses,
  developmentPipeline,
  initialIntakes,
  initialSprintCards,
  nextSprintStage,
  sprintStages,
  type Intake,
  type IntakeStatus,
  type SprintCard,
  type SprintStage,
} from "@/lib/workbench-data";
import { Button, InlineNotice, MetricCard, Modal, PageHeading, Panel, ProgressBar, SavedNotice, SelectField, StatusLine, Tag } from "@/components/workbench-ui";

function downloadCsv(filename: string, rows: string[][]) {
  const contents = rows.map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([contents], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function DashboardPage() {
  const [exported, setExported] = useState(false);
  const exportReport = () => {
    downloadCsv("avantstay-kpi-snapshot.csv", [
      ["Metric", "Value", "Change"],
      ["Guest review score", "4.86 / 5.0", "+0.12%"],
      ["SLA compliance", "94.2%", "+3.4%"],
      ["Frontline onboarding speed", "4.2 days", "-1.8 days"],
      ["Active learning builds", "14 courses", "3 in review"],
    ]);
    setExported(true);
  };

  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="Operations · Learning OS"
        title="Operations learning dashboard"
        description="Learning progress, field performance, and development work across five international markets."
        actions={<><Link to="/intake" className="button button-secondary button-regular"><Plus size={15} />New SME intake</Link><Link to="/studio" className="button button-primary button-regular"><Sparkles size={15} />AI content draft</Link><Button onClick={exportReport}><ArrowDownToLine size={15} />Export KPI report</Button></>}
      />
      {exported ? <SavedNotice message="KPI snapshot downloaded as a CSV." /> : null}
      <div className="metrics-grid">
        <MetricCard label="Guest review score · cleanliness" value="4.86 / 5.0" change="+0.12%" note="vs. last month" icon={<BadgeCheck size={17} />} />
        <MetricCard label="SLA compliance · maintenance" value="94.2%" change="Up 3.4%" note="after microlearning rollout" icon={<Gauge size={17} />} tone="blue" />
        <MetricCard label="Frontline onboarding speed" value="4.2 days" change="−1.8 days" note="with mobile-first video aids" icon={<Timer size={17} />} tone="green" />
        <MetricCard label="Active sprints & AI builds" value="14 courses" change="3 in SME review" note="5 in AI generation" icon={<Layers3 size={17} />} tone="purple" />
      </div>

      <div className="dashboard-grid">
        <div className="page-stack">
          <Panel title="Current development pipeline" subtitle="Active courses connected to operational priorities" action={<Link to="/sprints" className="text-link">View sprint board <ArrowRight size={14} /></Link>}>
            <div className="pipeline-list">
              {developmentPipeline.map((item, index) => (
                <article className="pipeline-row" key={item.title}>
                  <span className={`pipeline-number${index === 0 ? " pipeline-number-active" : ""}`}>0{index + 1}</span>
                  <div className="pipeline-main"><div className="pipeline-title-line"><strong>{item.title}</strong><Tag tone={item.stage === "SME review" ? "amber" : item.stage === "Ready to deploy" ? "green" : "coral"}>{item.stage}</Tag></div><div className="pipeline-meta"><span>SME: {item.owner}</span><span>{item.detail}</span></div></div>
                  <div className="pipeline-progress"><strong>{item.progress}%</strong><ProgressBar value={item.progress} /></div>
                </article>
              ))}
            </div>
          </Panel>

          <Panel title="Operational friction & training needs" subtitle="Signals that may need a learning or process intervention" action={<Link to="/intake" className="text-link">Open gap analysis <ArrowRight size={14} /></Link>}>
            <div className="friction-list">
              <article className="friction-row"><span className="friction-icon friction-warn"><CircleAlert size={17} /></span><div className="friction-copy"><div className="friction-title"><strong>Region B · Mexico turnover times exceeded 4.5 hours</strong><Tag tone="amber">Needs attention</Tag></div><p>Recommend a 2-minute microlearning on turnover sequencing.</p></div><Link to="/studio" className="button button-secondary button-small">Auto-draft module <ArrowUpRight size={13} /></Link></article>
              <article className="friction-row"><span className="friction-icon friction-coral"><Wrench size={17} /></span><div className="friction-copy"><div className="friction-title"><strong>Pool heating ticket reopen rate rose 12%</strong><Tag tone="coral">Maintenance</Tag></div><p>Recurring reset errors across Santiago and Valparaíso.</p></div><Link to="/intake" className="button button-secondary button-small">Start assessment <ArrowUpRight size={13} /></Link></article>
            </div>
          </Panel>
        </div>

        <div className="page-stack">
          <Panel title="AI prototyping hub" subtitle="Start with an operational need">
            <div className="quick-action-list">
              <Link to="/studio" className="quick-action"><span className="quick-action-icon"><FileText size={16} /></span><span><strong>SME notes → learning module</strong><small>Outline, script, and knowledge check</small></span><ChevronRight size={15} /></Link>
              <Link to="/studio" className="quick-action"><span className="quick-action-icon"><MessageCircle size={16} /></span><span><strong>Build a scenario roleplay</strong><small>Practice guest and owner conversations</small></span><ChevronRight size={15} /></Link>
              <Link to="/studio" className="quick-action"><span className="quick-action-icon"><AudioLines size={16} /></span><span><strong>Localize a field SOP</strong><small>English, Spanish, or Portuguese</small></span><ChevronRight size={15} /></Link>
            </div>
          </Panel>
          <Panel title="Learning impact" subtitle="Microlearning completion vs. guest SLA failures" action={<span className="chart-period">Last 8 weeks <ChevronRight size={13} /></span>}>
            <div className="chart-legend"><span><i className="legend-dot legend-coral" />SLA failure rate</span><span><i className="legend-dot legend-sage" />Course completions</span></div>
            <div className="impact-chart" role="img" aria-label="Line chart showing guest SLA failures falling while training completion rises">
              <div className="chart-y-labels"><span>16%</span><span>12%</span><span>8%</span><span>4%</span></div>
              <svg viewBox="0 0 360 132" preserveAspectRatio="none" aria-hidden="true">
                <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#dc8a6e" stopOpacity=".2" /><stop offset="100%" stopColor="#dc8a6e" stopOpacity="0" /></linearGradient></defs>
                <path className="chart-gridline" d="M0 16H360M0 48H360M0 80H360M0 112H360" />
                <path className="chart-area" d="M0 28 C28 30 39 40 56 48 S93 60 112 46 S145 44 168 65 S205 72 224 66 S257 73 280 88 S319 100 360 112 L360 132 L0 132Z" />
                <path className="chart-line" d="M0 28 C28 30 39 40 56 48 S93 60 112 46 S145 44 168 65 S205 72 224 66 S257 73 280 88 S319 100 360 112" />
                <path className="chart-line chart-line-sage" d="M0 115 C36 106 48 110 72 96 S104 100 128 86 S167 88 192 70 S228 74 251 58 S290 54 312 37 S340 35 360 22" />
                <circle cx="360" cy="112" r="3.5" className="chart-point" />
              </svg>
              <div className="chart-x-labels"><span>Sep 02</span><span>Sep 16</span><span>Sep 30</span><span>Oct 14</span><span>Oct 28</span></div>
            </div>
            <div className="chart-insight"><span className="insight-icon"><Activity size={14} /></span><span><strong>Training is moving the needle.</strong> SLA failures fell 28% since the field reset launch.</span></div>
          </Panel>
          <Panel title="Recent SME submissions" subtitle="Raw operational knowledge, ready to shape" action={<Link to="/intake" className="text-link">View all <ArrowRight size={13} /></Link>}>
            <div className="recent-intakes"><Link to="/intake" className="recent-item"><Mic2 size={16} /><span><strong>Exterior winterizing notes</strong><small>Voice memo · Area Manager · Chile</small></span><span className="recent-time">2h</span></Link><Link to="/intake" className="recent-item"><FileAudio size={16} /><span><strong>Smart lock reset protocols</strong><small>Draft SOP · Field Maintenance</small></span><span className="recent-time">Yesterday</span></Link></div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

export function IntakePage() {
  const [intakes, setIntakes] = useState(initialIntakes);
  const [selectedId, setSelectedId] = useState("INT-042");
  const [filter, setFilter] = useState("All submissions");
  const [newOpen, setNewOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [selectedIdCounter, setSelectedIdCounter] = useState(43);
  const selected = intakes.find((item) => item.id === selectedId) ?? intakes[0];
  const visible = filter === "All submissions" ? intakes : intakes.filter((item) => item.status === filter);

  const updateSelected = (key: "currentState" | "desiredState" | "rootCause", value: string) => {
    setIntakes((current) => current.map((item) => item.id === selectedId ? { ...item, [key]: value } : item));
    setNotice("");
  };

  const createIntake = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") ?? "").trim();
    const summary = String(formData.get("summary") ?? "").trim();
    if (!title) return;
    const newId = `INT-${selectedIdCounter}`;
    const item: Intake = {
      id: newId,
      title,
      domain: String(formData.get("domain") ?? "Operations"),
      region: String(formData.get("region") ?? "Mexico City"),
      priority: "Medium",
      status: "Needs review",
      source: "New submission · Alex M.",
      summary: summary || "New operations request ready for a first review.",
      currentState: "Describe what's happening today.",
      desiredState: "Describe what good should look like.",
      rootCause: "To be explored with the subject matter expert.",
    };
    setIntakes((current) => [item, ...current]);
    setSelectedId(newId);
    setSelectedIdCounter((current) => current + 1);
    setNewOpen(false);
    setNotice("New intake added to this preview session.");
  };

  if (!selected) return null;

  return (
    <div className="page-stack">
      <PageHeading eyebrow="Operations intelligence · Page 02" title="SME intake & gap analysis" description="Capture what’s happening in the field, understand why, and choose the right intervention." actions={<Button variant="primary" onClick={() => setNewOpen(true)}><Plus size={15} />New intake request</Button>} />
      <div className="intake-summary-strip"><div><strong>12</strong><span>Open submissions</span></div><div><strong>4</strong><span>Need SME review</span></div><div><strong>3.1 days</strong><span>Average time to triage</span></div><div className="intake-strip-note"><span className="intake-strip-icon"><Lightbulb size={17} /></span><span>Start with the performance gap, not the course idea. Some problems need a job aid or process fix instead.</span></div></div>
      {notice ? <SavedNotice message={notice} /> : null}
      <div className="intake-layout">
        <Panel title="Intake queue" subtitle={`${visible.length} submissions`} className="intake-queue-panel">
          <div className="queue-filter"><SelectField label="Show" value={filter} options={["All submissions", "Needs review", "In analysis", "Ready for sprint"]} onChange={setFilter} /></div>
          <div className="intake-queue">
            {visible.map((item) => <button type="button" className={`intake-list-card${selectedId === item.id ? " intake-list-card-active" : ""}`} key={item.id} onClick={() => { setSelectedId(item.id); setNotice(""); }}>
              <div className="intake-list-top"><Tag tone={item.priority === "Urgent" ? "coral" : item.priority === "High" ? "amber" : "neutral"}>{item.priority}</Tag><span>{item.id}</span></div><strong>{item.title}</strong><p>{item.summary}</p><div className="intake-list-bottom"><span><MapPin size={12} />{item.region}</span><Tag tone={item.status === "Needs review" ? "amber" : item.status === "Ready for sprint" ? "green" : "blue"}>{item.status}</Tag></div>
            </button>)}
          </div>
          <Button className="queue-new-button" onClick={() => setNewOpen(true)}><Plus size={14} />Submit a new operational need</Button>
        </Panel>
        <div className="intake-workspace">
          <Panel title="Problem framing" subtitle="Turn field observations into a clear, measurable need" action={<Tag tone={selected.status === "Needs review" ? "amber" : "blue"}>{selected.status}</Tag>}>
            <div className="intake-detail-header"><div className="intake-detail-icon"><ClipboardList size={19} /></div><div><h3>{selected.title}</h3><div className="detail-meta"><span>{selected.id}</span><span>·</span><span>{selected.domain}</span><span>·</span><span>{selected.source}</span></div></div><Button variant="quiet" size="small" ariaLabel="More intake actions">•••</Button></div>
            <p className="intake-summary-text">{selected.summary}</p>
            <div className="compare-grid">
              <label className="field-label"><span>Current state <small>What happens today?</small></span><textarea rows={5} value={selected.currentState} onChange={(event) => updateSelected("currentState", event.target.value)} /></label>
              <label className="field-label"><span>Desired state <small>What should happen?</small></span><textarea rows={5} value={selected.desiredState} onChange={(event) => updateSelected("desiredState", event.target.value)} /></label>
            </div>
            <label className="field-label root-cause-field"><span>Likely root cause <small>Knowledge, process, access, or tools?</small></span><textarea rows={3} value={selected.rootCause} onChange={(event) => updateSelected("rootCause", event.target.value)} /></label>
          </Panel>
          <Panel title="Recommended intervention" subtitle="Select the response that best addresses the root cause">
            <div className="intervention-options">
              <button type="button" className="intervention-card intervention-selected"><span className="intervention-radio" /><span className="intervention-icon"><Play size={16} /></span><span><strong>Microlearning + photo checklist</strong><small>2–3 minute field lesson · recommended</small></span><Tag tone="green">Best fit</Tag></button>
              <button type="button" className="intervention-card"><span className="intervention-radio" /><span className="intervention-icon"><FileText size={16} /></span><span><strong>Quick reference job aid</strong><small>Searchable steps for just-in-time support</small></span></button>
              <button type="button" className="intervention-card"><span className="intervention-radio" /><span className="intervention-icon"><Wrench size={16} /></span><span><strong>Process or tool change</strong><small>Escalate outside the learning team</small></span></button>
            </div>
            <div className="objective-footer"><div><strong>3 learning objectives</strong><span> · measurable, field-ready outcomes</span></div><Button variant="quiet" size="small">Edit objectives</Button></div>
            <ul className="objective-list"><li><Check size={14} />Identify the five critical deep-reset audit checkpoints.</li><li><Check size={14} />Complete the room reset sequence before the arrival window.</li><li><Check size={14} />Capture photo proof for each required verification point.</li></ul>
          </Panel>
          <div className="intake-footer-actions"><span className="helper-note">Changes are kept in this preview session only.</span><div><Button onClick={() => setNotice("Analysis saved in this preview session.")}><Check size={14} />Save analysis</Button><Link to="/studio" className="button button-primary button-regular">Draft in AI Studio <ArrowRight size={14} /></Link><Link to="/sprints" className="button button-dark button-regular">Create sprint ticket</Link></div></div>
        </div>
      </div>
      {newOpen ? <Modal title="New SME intake" description="Share a field problem that needs a clearer solution." onClose={() => setNewOpen(false)}><form className="modal-form" onSubmit={createIntake}><label className="field-label"><span>What needs attention?</span><input name="title" placeholder="e.g. Pool heater reset steps" required autoFocus /></label><label className="field-label"><span>Short context</span><textarea name="summary" rows={3} placeholder="What is happening, and who is affected?" /></label><div className="modal-two-col"><label className="field-label"><span>Operational domain</span><select name="domain"><option>Housekeeping</option><option>Field maintenance</option><option>Guest services</option><option>Owner relations</option><option>Operations</option></select></label><label className="field-label"><span>Market</span><select name="region"><option>Mexico City</option><option>Santiago</option><option>São Paulo</option><option>Miami</option></select></label></div><label className="upload-dropzone"><Upload size={19} /><span><strong>Add notes or a recording</strong><small>Attachment wiring will be added with cloud storage.</small></span><input type="file" aria-label="Attach notes or recording" /></label><div className="modal-footer"><Button onClick={() => setNewOpen(false)}>Cancel</Button><Button variant="primary" type="submit"><Plus size={14} />Create intake</Button></div></form></Modal> : null}
    </div>
  );
}

export function StudioPage() {
  const [language, setLanguage] = useState("EN");
  const [format, setFormat] = useState("Microlearning + video script");
  const [activeTab, setActiveTab] = useState("Microlearning script");
  const [generated, setGenerated] = useState(false);
  const [notice, setNotice] = useState("");
  const tabs = ["Course outline", "Microlearning script", "Quiz & checkpoints", "Scenario simulation"];
  const formats = ["Microlearning + video script", "Quick checklist", "Branching roleplay", "Audio briefing"];

  return (
    <div className="page-stack">
      <PageHeading eyebrow="Content production · Page 03" title="AI content & prototyping studio" description="Draft practical learning experiences from real operational needs, then refine them with your SMEs." actions={<><Button onClick={() => { setGenerated(false); setNotice(""); }}><RefreshCw size={14} />New generation</Button><Button><Layers3 size={14} />Prompt library</Button><Button><Image size={14} />Asset repository</Button></>} />
      {notice ? <SavedNotice message={notice} /> : null}
      <InlineNotice>Prototype content below is illustrative; AI generation and asset providers are not connected in this preview.</InlineNotice>
      <div className="studio-grid">
        <Panel title="Source & parameters" subtitle="Set the learning context" className="studio-source">
          <div className="studio-source-fields">
            <SelectField label="Linked SME intake" value="Property Deep-Reset & Turnover Audit · Sofia G." options={["Property Deep-Reset & Turnover Audit · Sofia G.", "Winter HVAC & Smart Lock Emergencies · Marcus L.", "Guest De-escalation & Late Checkout · Elena R."]} />
            <label className="field-label"><span>Learning objective</span><textarea rows={3} defaultValue="Train field cleaners on five critical deep-reset checkpoints under five minutes." /></label>
            <label className="field-label"><span>Target audience</span><input defaultValue="Mobile-first field cleaners · Mexico, Brazil, US" /></label>
            <div className="field-label"><span>Content language</span><div className="language-switch">{["EN", "ES", "PT"].map((item) => <button type="button" key={item} className={language === item ? "language-active" : ""} onClick={() => setLanguage(item)}>{item}</button>)}</div></div>
            <div className="field-label"><span>Output format</span><div className="format-options">{formats.map((item) => <button type="button" key={item} className={format === item ? "format-active" : ""} onClick={() => setFormat(item)}>{item}</button>)}</div></div>
            <label className="field-label"><span>Tone & reading level</span><textarea rows={2} defaultValue="Action-oriented, clear, field-friendly, 6th-grade reading level" /></label>
            <Button variant="primary" className="generate-button" onClick={() => { setGenerated(true); setNotice("A new local draft has been created from the selected intake."); }}><Sparkles size={15} />Generate course prototype</Button>
          </div>
        </Panel>
        <Panel title={generated ? "Interactive draft · new version" : "Interactive draft · module prototype v1.2"} subtitle="Property Deep-Reset & Turnover Audit" className="studio-draft">
          <div className="studio-tabs" role="tablist" aria-label="Prototype sections">{tabs.map((tab) => <button type="button" role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? "studio-tab studio-tab-active" : "studio-tab"} key={tab} onClick={() => setActiveTab(tab)}>{tab}</button>)}</div>
          {activeTab === "Microlearning script" ? <div className="draft-content"><div className="draft-section"><div className="draft-section-heading"><span className="lesson-number">01</span><div><h3>Introduction & the 5 critical checkpoints</h3><small>0:45 · Opening lesson</small></div><Tag tone="green">Ready</Tag></div><label className="field-label"><span>Script draft</span><textarea rows={5} defaultValue={generated ? `Let's make every reset guest-ready. In the next five minutes, you'll check the five places that are easy to miss: linens and bed dressing, the amenity setup, owner closet and lock, smart lock and Wi-Fi, then the outdoor sweep.\n\nTake each checkpoint in order. If something is missing, record it before you leave the room.` : "Welcome to your Deep-Reset guide. Before guests arrive, we inspect five spots that make or break a stay: 1. Linens & Bed Dressing, 2. Welcome Amenity Staging, 3. Locked Owner Closets, 4. Smart Lock & Wi-Fi Check, 5. Outdoor Area Sweep. Let's look at why skipping one costs five stars…"} /></label><div className="visual-direction"><Image size={14} /><span>Visual: show a split-screen of correct staging vs. a missed checkpoint</span></div></div><div className="draft-section"><div className="draft-section-heading"><span className="lesson-number">02</span><div><h3>Checklist & immediate photo proof</h3><small>1:15 · Guided practice</small></div><Tag tone="amber">Needs edit</Tag></div><label className="field-label"><span>Script draft</span><textarea rows={3} defaultValue="Open the field checklist. Photograph the made bed, locked owner closet, and staged coffee bar. Compare your photos to each reference before moving to the next room…" /></label></div><div className="knowledge-check"><strong>Knowledge check · interactive scenario</strong><p>You find the owner's closet unlocked, but there's no lockbox key. What do you do?</p><div className="scenario-choices"><button type="button">A&nbsp; Report it and lock manually</button><button type="button">B&nbsp; Skip and move on</button><button type="button">C&nbsp; Contact the field lead</button></div></div></div> : activeTab === "Course outline" ? <div className="outline-list"><div className="outline-intro"><span className="outline-icon"><BookOpen size={17} /></span><div><strong>{format}</strong><p>Built for {language === "EN" ? "English-speaking" : language === "ES" ? "Spanish-speaking" : "Portuguese-speaking"} field teams · 4 min total</p></div><Tag tone="blue">4 min</Tag></div>{["Welcome & why the standard matters", "The five-point deep-reset walkthrough", "Photo verification: what good looks like", "Knowledge check & next action"].map((lesson, index) => <div className="outline-row" key={lesson}><span>0{index + 1}</span><strong>{lesson}</strong><small>{index === 1 ? "1:30" : "0:45"}</small></div>)}</div> : activeTab === "Quiz & checkpoints" ? <div className="knowledge-check-page"><span className="section-kicker">KNOWLEDGE CHECK · 01 OF 04</span><h3>Which checkpoints should be photo-verified before you leave?</h3><p>Select every required item. Keep the question short enough to answer while standing in a property.</p>{["A made bed and fresh linens", "Locked owner closet", "Staged welcome amenities", "A photo of the supply closet"].map((item, index) => <label className="quiz-option" key={item}><input type="checkbox" defaultChecked={index < 3} /><span>{item}</span></label>)}</div> : <div className="scenario-builder"><span className="section-kicker">BRANCHING ROLEPLAY · FIELD DECISION</span><div className="scenario-bubble"><strong>Situation</strong><p>A guest arrives early while the final room reset is still underway. The cleaner has found a maintenance issue that may delay check-in.</p></div><div className="scenario-bubble scenario-reply"><strong>Your response</strong><p>Choose an action that protects both the arrival experience and the turnover standard.</p></div>{["Notify the field lead, share the revised ETA, and secure the room.", "Skip the final checklist so the guest can enter now.", "Wait until the guest calls again before escalating."].map((choice, index) => <button type="button" key={choice} className="branch-choice"><span>{String.fromCharCode(65 + index)}</span>{choice}<ChevronRight size={14} /></button>)}</div>}
          <div className="studio-footer"><Button onClick={() => setNotice("The selected section is ready for another local draft pass.")}><RefreshCw size={14} />Regenerate section</Button><Button onClick={() => setNotice("SME review is staged locally; sign-in and notifications are not connected.")}><Send size={14} />Approve & send to SME</Button><Button variant="primary" onClick={() => setNotice("Draft marked ready for the library in this preview session.")}><ArrowUpRight size={14} />Prepare for library</Button></div>
        </Panel>
        <div className="studio-side-stack">
          <Panel title="Multi-modal assets" subtitle="Linked to this prototype">
            <div className="asset-card"><div className="asset-title"><Video size={15} /><strong>Video avatar script</strong><span className="asset-status"><span className="status-dot" />Ready</span></div><p>Generated avatar: Sofia · Spanish/English · 1:30</p><button type="button" className="audio-preview"><span><Play size={13} fill="currentColor" /></span><AudioLines size={16} /><i /><i /><i /><i /><i /><i /><i /><i /><i /><small>01:30</small></button></div>
            <div className="asset-card"><div className="asset-title"><Image size={15} /><strong>Contextual imagery</strong><span className="asset-count">3 concepts</span></div><div className="image-concept-grid"><div className="image-concept image-concept-bed"><span>01</span><small>Bed staging</small></div><div className="image-concept image-concept-closet"><span>02</span><small>Owner closet</small></div><div className="image-concept image-concept-basket"><span>03</span><small>Welcome basket</small></div></div><Button size="small" className="asset-regen"><RefreshCw size={12} />Regenerate visual concepts</Button></div>
            <div className="asset-card asset-card-plain"><div className="asset-title"><FileText size={15} /><strong>Field quick-reference sheet</strong></div><p>Drafted · PDF / mobile job aid</p></div>
          </Panel>
          <Panel title="Prompt library shortcuts" subtitle="Consistent, tested starting points">
            <div className="prompt-shortcuts"><button type="button" onClick={() => setNotice("Prompt selected: SME notes to microlearning script.")}><FileText size={14} /><span>SME notes → microlearning script</span><ArrowUpRight size={13} /></button><button type="button" onClick={() => setNotice("Prompt selected: translate and localize.")}><MessageCircle size={14} /><span>Translate & localize · ES / PT</span><ArrowUpRight size={13} /></button><button type="button" onClick={() => setNotice("Prompt selected: scenario roleplay simulator.")}><Layers3 size={14} /><span>Scenario roleplay simulator</span><ArrowUpRight size={13} /></button></div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

export function LibraryPage() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("All audiences");
  const [domain, setDomain] = useState("All domains");
  const [status, setStatus] = useState("All statuses");
  const [previewTitle, setPreviewTitle] = useState("");
  const filtered = useMemo(() => catalogCourses.filter((course) => {
    const matchesText = `${course.title} ${course.domain} ${course.audience}`.toLowerCase().includes(query.toLowerCase());
    const matchesRole = role === "All audiences" || course.audience === role;
    const matchesDomain = domain === "All domains" || course.domain === domain;
    const matchesStatus = status === "All statuses" || course.status === status;
    return matchesText && matchesRole && matchesDomain && matchesStatus;
  }), [domain, query, role, status]);

  return (
    <div className="page-stack">
      <PageHeading eyebrow="Learning catalog · Page 04" title="Course & SOP library" description="One clear home for field guides, microlearning, leadership paths, and operating standards." actions={<><Button onClick={() => setPreviewTitle("New course draft")}><Plus size={14} />Add new course</Button><Button onClick={() => downloadCsv("avantstay-course-catalog.csv", [["Course", "Domain", "Audience", "Status"], ...catalogCourses.map((course) => [course.title, course.domain, course.audience, course.status])])}><ArrowDownToLine size={14} />Export catalog</Button></>} />
      <div className="library-overview"><div><span className="library-overview-number">24</span><span>learning resources</span></div><div><span className="library-overview-number">18</span><span>published & active</span></div><div><span className="library-overview-number">3</span><span>need SME review</span></div><div className="library-healthy"><span className="healthy-mark"><Check size={13} /></span><span>All published SOPs verified within 90 days</span></div></div>
      <Panel title="Browse learning resources" subtitle={`${filtered.length} resources in the current view`} className="catalog-panel">
        <div className="catalog-toolbar"><div className="catalog-search"><Search size={16} /><input aria-label="Filter library" placeholder="Search courses, SOPs, and job aids" value={query} onChange={(event) => setQuery(event.target.value)} /></div><div className="catalog-filters"><SelectField label="Audience" value={role} options={["All audiences", "Field cleaners", "Maintenance techs", "Guest relations", "Market leaders"]} onChange={setRole} /><SelectField label="Domain" value={domain} options={["All domains", "Housekeeping", "Field maintenance", "Guest services", "Owner relations"]} onChange={setDomain} /><SelectField label="Status" value={status} options={["All statuses", "Published", "In review", "Draft"]} onChange={setStatus} /></div></div>
        <div className="catalog-status-tabs"><button type="button" className={status === "All statuses" ? "catalog-tab-active" : ""} onClick={() => setStatus("All statuses")}>All resources <span>24</span></button><button type="button" className={status === "Published" ? "catalog-tab-active" : ""} onClick={() => setStatus("Published")}>Published <span>18</span></button><button type="button" className={status === "In review" ? "catalog-tab-active" : ""} onClick={() => setStatus("In review")}>Under review <span>3</span></button><button type="button" className={status === "Draft" ? "catalog-tab-active" : ""} onClick={() => setStatus("Draft")}>Drafts <span>3</span></button></div>
        {filtered.length ? <div className="course-grid">{filtered.map((course) => <article className="course-card" key={course.id}><div className={`course-cover course-cover-${course.color}`}><span className="cover-brand">AV / LEARNING</span><span className="cover-icon">{course.domain === "Field maintenance" ? <Wrench size={25} /> : course.domain === "Guest services" ? <MessageCircle size={25} /> : course.domain === "Owner relations" ? <Users size={25} /> : <ListChecks size={25} />}</span><span className="cover-label">{course.format}</span></div><div className="course-card-body"><div className="course-title-row"><Tag tone={course.status === "Published" ? "green" : course.status === "In review" ? "amber" : "blue"}>{course.status}</Tag><span className="course-id">{course.id}</span></div><h3>{course.title}</h3><p>{course.domain} <span>·</span> {course.audience}</p><div className="course-meta"><span><BookOpen size={13} />{course.format}</span><span><MapPin size={13} />{course.language}</span></div><div className="course-bottom"><span>{course.status === "Published" ? <><strong>{course.completion}</strong> completion</> : `Updated ${course.updated}`}</span><span className="course-updated">{course.updated}</span></div><div className="course-actions"><Button size="small" variant="secondary" onClick={() => setPreviewTitle(course.title)}><Play size={13} />View module</Button><Button size="small" variant="quiet" onClick={() => setPreviewTitle(`${course.title} · details`)}>•••</Button></div></div></article>)}</div> : <div className="empty-state"><Search size={22} /><strong>No resources match those filters</strong><span>Try a different title, audience, or domain.</span></div>}
      </Panel>
      {previewTitle ? <Modal title={previewTitle} description="Preview content from the learning catalog." onClose={() => setPreviewTitle("")}><div className="module-preview"><span className="module-preview-art"><BookOpen size={26} /></span><div><h3>{previewTitle}</h3><p>This module preview is available in the prototype. Learner progress and publishing will connect when cloud data is added.</p><div className="module-preview-meta"><Tag tone="green">Published preview</Tag><span><Clock3 size={13} />4 min</span><span><MapPin size={13} />EN · ES</span></div></div></div><div className="modal-footer"><Button onClick={() => setPreviewTitle("")}>Close preview</Button><Link to="/field" className="button button-primary button-regular">Open field view <ArrowRight size={14} /></Link></div></Modal> : null}
    </div>
  );
}

const fieldSteps = [
  { title: "Fresh linens and bed dressing", detail: "Check corners, pillows, and the final bed presentation.", photo: true },
  { title: "Welcome amenities staged", detail: "Use the property reference for placement and quantity.", photo: true },
  { title: "Owner closet locked", detail: "Test the latch before leaving the room.", photo: false },
  { title: "Smart lock and Wi-Fi tested", detail: "Confirm the guest code and network are ready.", photo: false },
  { title: "Outdoor area swept", detail: "Clear visible debris and verify patio seating.", photo: true },
];

export function FieldPage() {
  const [checked, setChecked] = useState<boolean[]>([true, false, false, false, false]);
  const [search, setSearch] = useState("");
  const [selectedModule, setSelectedModule] = useState("Property Deep-Reset Audit");
  const [completed, setCompleted] = useState(false);
  const [photoName, setPhotoName] = useState("");
  const progress = calculateProgress(checked.filter(Boolean).length, fieldSteps.length);
  const matches = ["Property Deep-Reset Audit", "Smart Lock Offline Recovery", "Pool Heater Emergency Reset", "Guest Arrival Ready Checklist"].filter((title) => title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="page-stack">
      <PageHeading eyebrow="Frontline learner experience · Page 05" title="Mobile field learning" description="A field-ready preview for cleaners, turnover staff, and maintenance teams." actions={<><Button><MapPin size={14} />Mexico City</Button><Button><span className="language-mini">EN</span>English <ChevronRight size={12} /></Button></>} />
      <div className="field-preview-layout">
        <section className="phone-frame" aria-label="Mobile learner preview">
          <div className="phone-notch" /><div className="phone-screen"><div className="phone-status"><span>9:41</span><span>●●● &nbsp; ▰</span></div><div className="phone-topline"><span className="field-brand-mark">a</span><span>FIELD LEARNING</span><span className="field-avatar">MG</span></div><div className="phone-welcome"><small>MONDAY, OCTOBER 26</small><h2>Good morning,<br />María <span>☀</span></h2><p>Ready to make every arrival feel like a five-star stay?</p></div><div className="phone-search"><Search size={16} /><input aria-label="Search field guides" placeholder="Search a problem or device" value={search} onChange={(event) => setSearch(event.target.value)} /></div>{search ? <div className="field-search-results">{matches.map((title) => <button type="button" key={title} onClick={() => { setSelectedModule(title); setSearch(""); }}><Search size={13} />{title}<ChevronRight size={12} /></button>)}{matches.length === 0 ? <span>No matching quick guides</span> : null}</div> : null}<div className="phone-section-heading"><span>Today’s quick guides</span><button type="button">See all</button></div><div className="field-module-card"><div className="field-module-art"><span><ListChecks size={18} /></span><small>4 MIN · HOUSEKEEPING</small><span className="field-module-play"><Play size={13} fill="currentColor" /></span></div><div className="field-module-copy"><Tag tone="coral">Recommended</Tag><h3>{selectedModule}</h3><p>Five checkpoints before every guest arrival.</p><div className="field-module-foot"><span>EN · ES · PT</span><span><Clock3 size={12} />4 min</span></div></div></div><div className="phone-section-heading"><span>Assigned this week</span><span className="assignment-count">3</span></div><div className="phone-assigned-row"><span className="phone-assigned-icon"><Wrench size={15} /></span><span><strong>Smart Lock Offline Recovery</strong><small>Field maintenance · 3 min</small></span><ChevronRight size={15} /></div><div className="phone-assigned-row"><span className="phone-assigned-icon phone-assigned-icon-blue"><Video size={15} /></span><span><strong>Guest-ready room walkthrough</strong><small>Microlearning · 2 min</small></span><ChevronRight size={15} /></div><div className="phone-bottom-nav"><span className="bottom-nav-active"><LayoutDashboard size={15} />Today</span><span><Search size={15} />Search</span><span><CheckCircle2 size={15} />My progress</span></div></div>
        </section>
        <div className="field-side-stack">
          <Panel title="Active field checklist" subtitle="Property Deep-Reset Audit · Unit 204" action={<Tag tone={completed ? "green" : "blue"}>{completed ? "Completed" : `${progress}% complete`}</Tag>}>
            <div className="field-task-heading"><div><span className="task-category"><ListChecks size={13} />TURNOVER · CHECKLIST</span><h3>Five-point guest-ready reset</h3><p>Follow each step in order. Add proof photos where marked.</p></div><div className="task-time"><Clock3 size={14} /><span>4–5 min</span></div></div>
            <ProgressBar value={progress} label={`${checked.filter(Boolean).length} of ${fieldSteps.length} steps`} />
            <div className="field-checklist">{fieldSteps.map((step, index) => <label key={step.title} className={`checklist-step${checked[index] ? " checklist-step-done" : ""}`}><input type="checkbox" checked={checked[index] ?? false} onChange={(event) => { setChecked((current) => current.map((value, stepIndex) => stepIndex === index ? event.target.checked : value)); setCompleted(false); }} /><span className="step-checkmark"><Check size={13} /></span><span className="checklist-step-copy"><strong>{step.title}</strong><small>{step.detail}</small>{step.photo ? <span className="photo-required"><Image size={12} />Photo proof required</span> : null}</span><ChevronRight size={15} className="step-chevron" /></label>)}</div>
            <div className="photo-proof-box"><div className="photo-proof-icon"><Image size={17} /></div><div><strong>{photoName || "Photo proof"}</strong><small>{photoName ? "Added to this preview session" : "Add a photo of the completed reset checkpoints."}</small></div><label className="button button-secondary button-small"><Upload size={13} />Add photo<input aria-label="Add photo proof" type="file" accept="image/*" onChange={(event) => setPhotoName(event.target.files?.[0]?.name ?? "")} /></label></div>
            <div className="field-task-footer"><span className="helper-note"><ShieldCheck size={14} />Progress stays on this device preview only.</span><Button variant="primary" disabled={progress < 100} onClick={() => setCompleted(true)}>{completed ? <><Check size={14} />Checklist complete</> : <>Complete checklist <ArrowRight size={14} /></>}</Button></div>
          </Panel>
          <div className="field-right-grid"><Panel title="My field progress" subtitle="This week"><div className="field-stat-line"><span className="field-stat-big">8 / 12</span><span className="field-stat-caption">learning tasks complete</span></div><ProgressBar value={67} label="67%" /><div className="field-progress-footer"><span>4 tasks remaining</span><span className="streak-label"><Flame size={13} />4 day streak</span></div></Panel><Panel title="Need a hand?" subtitle="Get help while you’re on site"><div className="help-actions"><button type="button"><MessageCircle size={14} /><span>Contact field lead</span><ArrowUpRight size={13} /></button><button type="button"><CircleAlert size={14} /><span>Report a safety issue</span><ArrowUpRight size={13} /></button></div></Panel></div>
        </div>
      </div>
    </div>
  );
}

const pathMilestones = [
  { phase: "FOUNDATIONS", title: "How AvantStay works", description: "Our guest promise, owner relationships, and market model", day: "Day 1", duration: "20 min", done: true },
  { phase: "FIELD OPERATIONS", title: "Turnovers, quality & SLAs", description: "The operating rhythm behind a five-star arrival", day: "Days 2–7", duration: "45 min", done: true },
  { phase: "MARKET LEADERSHIP", title: "Run your market with confidence", description: "People, P&L, and performance coaching", day: "Days 8–30", duration: "1.5 hrs", done: false },
  { phase: "OWNER RELATIONS", title: "Build lasting owner partnerships", description: "Communicate clearly and protect retention", day: "Days 31–60", duration: "55 min", done: false },
];

export function LeadershipPage() {
  const [done, setDone] = useState(pathMilestones.map((milestone) => milestone.done));
  const [decision, setDecision] = useState("");
  const [showScenario, setShowScenario] = useState(true);
  const progress = calculateProgress(done.filter(Boolean).length, done.length);
  const selectedFeedback = decision === "owner" ? "Good call. Acknowledge the disruption, share a clear service recovery plan, and follow up with the owner before the next check-in." : decision === "delay" ? "This protects the immediate schedule, but leaves the owner without context. Pair operational fixes with proactive communication." : decision === "dismiss" ? "A quick close may save time today, but unresolved repeat issues can put the relationship at risk. Escalate with evidence and a next step." : "Choose a response to see how it affects service recovery and owner trust.";

  return (
    <div className="page-stack">
      <PageHeading eyebrow="Leadership learner experience · Page 06" title="Leadership & onboarding" description="Role-based journeys, practical leadership scenarios, and the briefings that keep markets aligned." actions={<><Button><Users size={14} />Market director</Button><Button variant="primary" onClick={() => setShowScenario((current) => !current)}><Play size={14} />{showScenario ? "Hide scenario" : "Practice scenario"}</Button></>} />
      <div className="leadership-hero"><div className="leadership-hero-copy"><span className="leadership-overline"><span />YOUR ONBOARDING JOURNEY</span><h2>Build your first 90 days<br />with confidence.</h2><p>A guided path for Market Directors. Learn the operating model, practice the hard moments, and lead your market with clarity.</p><div className="leadership-hero-meta"><span><CalendarDays size={14} />Day 18 of 90</span><span><Clock3 size={14} />5.5 hours total</span><span><MapPin size={14} />Mexico City</span></div></div><div className="leadership-hero-progress"><div className="ring-progress" style={{ "--progress": `${progress * 3.6}deg` } as CSSProperties}><span><strong>{progress}%</strong><small>complete</small></span></div><p>You're building a strong start.<br /><strong>{done.filter(Boolean).length} of {done.length} phases complete</strong></p><button type="button" onClick={() => document.getElementById("learning-path")?.scrollIntoView({ behavior: "smooth" })}>Continue your path <ArrowRight size={13} /></button></div><div className="hero-decoration hero-decoration-one" /><div className="hero-decoration hero-decoration-two" /></div>
      <div className="leadership-two-col">
        <Panel title="Your 90-day learning path" subtitle="Market Director · updated for current operating standards" action={<Button size="small"><Plus size={13} />Manage curriculum</Button>}>
          <div className="milestone-list" id="learning-path">{pathMilestones.map((milestone, index) => <article className={`milestone-row${done[index] ? " milestone-complete" : ""}`} key={milestone.title}><div className="milestone-track"><span className="milestone-node">{done[index] ? <Check size={13} /> : `0${index + 1}`}</span>{index < pathMilestones.length - 1 ? <span className="milestone-connector" /> : null}</div><div className="milestone-main"><div className="milestone-phase-line"><span>{milestone.phase}</span><Tag tone={done[index] ? "green" : index === 2 ? "coral" : "neutral"}>{done[index] ? "Completed" : index === 2 ? "In progress" : "Upcoming"}</Tag></div><h3>{milestone.title}</h3><p>{milestone.description}</p><div className="milestone-meta"><span><CalendarDays size={12} />{milestone.day}</span><span><Clock3 size={12} />{milestone.duration}</span><button type="button" onClick={() => setDone((current) => current.map((value, stepIndex) => stepIndex === index ? !value : value))}>{done[index] ? "Mark incomplete" : "Mark complete"}</button></div></div><ChevronRight size={15} className="milestone-chevron" /></article>)}</div>
        </Panel>
        <div className="page-stack">
          {showScenario ? <Panel title="Practice a leadership moment" subtitle="Scenario simulation · Owner relations" action={<Tag tone="amber">Interactive</Tag>}>
            <div className="scenario-intro"><span className="scenario-icon"><MessageCircle size={17} /></span><p>A homeowner is considering ending their partnership after three HVAC delays this month. A guest arrives tomorrow, and your team is already at capacity.</p></div><span className="scenario-question">How do you respond first?</span><div className="leadership-choices"><button type="button" className={decision === "owner" ? "leadership-choice-selected" : ""} onClick={() => setDecision("owner")}><span>A</span><span>Call the owner, acknowledge the pattern, and share a recovery plan with clear next steps.</span><ChevronRight size={14} /></button><button type="button" className={decision === "delay" ? "leadership-choice-selected" : ""} onClick={() => setDecision("delay")}><span>B</span><span>Focus on assigning a technician now, then update the owner after the repair.</span><ChevronRight size={14} /></button><button type="button" className={decision === "dismiss" ? "leadership-choice-selected" : ""} onClick={() => setDecision("dismiss")}><span>C</span><span>Explain the vendor delay and ask for more time before escalating.</span><ChevronRight size={14} /></button></div><div className={`scenario-feedback${decision ? " scenario-feedback-active" : ""}`}><span><Lightbulb size={14} /></span><p>{selectedFeedback}</p></div><div className="scenario-score"><span><Target size={14} />Relationship impact</span><span className="score-dots"><i className={decision === "owner" || decision === "delay" ? "score-on" : ""} /><i className={decision === "owner" ? "score-on" : ""} /><i className={decision === "owner" ? "score-on" : ""} /><i /></span><span>{decision ? decision === "owner" ? "Strong" : "Developing" : "Choose a response"}</span></div>
          </Panel> : <Panel title="Scenario practice" subtitle="Practice responding to the moments that matter"><div className="empty-state"><Play size={22} /><strong>Scenario practice is paused</strong><span>Choose “Practice scenario” above to continue.</span></div></Panel>}
          <Panel title="Executive briefings" subtitle="Short reads for your next market conversation" action={<button type="button" className="text-link">View all <ArrowRight size={13} /></button>}>
            <div className="briefing-list"><button type="button" className="briefing-item"><span className="briefing-icon"><FileText size={16} /></span><span><strong>October market health: what changed</strong><small>6 min read · Operating update</small></span><ArrowDownToLine size={15} /></button><button type="button" className="briefing-item"><span className="briefing-icon briefing-icon-coral"><Video size={16} /></span><span><strong>Owner trust starts with the handoff</strong><small>4 min watch · Leadership briefing</small></span><Play size={14} /></button></div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

export function SprintPage() {
  const [cards, setCards] = useState(initialSprintCards);
  const [newOpen, setNewOpen] = useState(false);
  const [signoffsOpen, setSignoffsOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [filter, setFilter] = useState("All domains");
  const [counter, setCounter] = useState(34);
  const filteredCards = filter === "All domains" ? cards : cards.filter((card) => card.domain === filter);
  const moveCard = (card: SprintCard) => {
    const next = nextSprintStage(card.stage);
    if (next === card.stage) return;
    setCards((current) => current.map((item) => item.id === card.id ? { ...item, stage: next } : item));
    setNotice(`${card.title} moved to ${next}.`);
  };
  const createCard = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") ?? "").trim();
    if (!title) return;
    setCards((current) => [{ id: `SP-${counter}`, title, domain: String(formData.get("domain") ?? "Operations"), sme: String(formData.get("sme") ?? "Unassigned"), priority: String(formData.get("priority") ?? "Medium"), note: "New sprint item · ready for intake", stage: "Backlog / Intake" }, ...current]);
    setCounter((current) => current + 1);
    setNewOpen(false);
    setNotice("New sprint item added to this preview session.");
  };

  return (
    <div className="page-stack">
      <PageHeading eyebrow="Project delivery · Page 07" title="Agile sprint board" description="Keep learning builds moving from operational need through SME sign-off and into the field." actions={<><Button onClick={() => setSignoffsOpen(true)}><Users size={14} />SME sign-off tracker</Button><Button variant="primary" onClick={() => setNewOpen(true)}><Plus size={14} />Create new sprint item</Button></>} />
      {notice ? <SavedNotice message={notice} /> : null}
      <div className="sprint-overview"><div className="sprint-picker"><span className="sprint-icon"><CalendarDays size={16} /></span><span><small>ACTIVE SPRINT</small><strong>Sprint 4: LatAm & Field Efficiency</strong><small>Oct 14 – Nov 01 · 8 work items</small></span><ChevronRight size={14} /></div><div className="sprint-target"><span><strong>68%</strong> sprint goal complete</span><ProgressBar value={68} /><small>5 of 8 learning builds shipped</small></div><div className="sprint-members"><span>Active members</span><div className="member-stack"><i>SG</i><i>ML</i><i>ER</i><span>+5</span></div></div><SelectField label="Filter by domain" value={filter} options={["All domains", "Housekeeping", "Maintenance", "Field tech", "Guest services", "Leadership", "Owner relations", "Operations", "Onboarding"]} onChange={setFilter} /></div>
      <div className="sprint-board" aria-label="Sprint board columns">{sprintStages.map((stage, index) => { const stageCards = filteredCards.filter((card) => card.stage === stage); return <section className={`sprint-column sprint-column-${index}`} key={stage}><div className="sprint-column-heading"><div><span className={`column-dot column-dot-${index}`} /><h2>{stage}</h2><span className="column-count">{stageCards.length}</span></div><button type="button" aria-label={`Add item to ${stage}`} onClick={() => setNewOpen(true)}><Plus size={15} /></button></div><div className="sprint-card-stack">{stageCards.map((card) => <article className="sprint-card" key={card.id}><div className="sprint-card-top"><Tag tone={card.domain === "Housekeeping" ? "coral" : card.domain === "Guest services" ? "purple" : card.domain === "Maintenance" || card.domain === "Field tech" ? "blue" : card.domain === "Owner relations" ? "green" : "neutral"}>{card.domain}</Tag><button type="button" aria-label={`More actions for ${card.title}`} onClick={() => setNotice(`${card.title} · ${card.id}`)}>•••</button></div><h3>{card.title}</h3><div className="sprint-card-owner"><Users size={13} /><span>SME: {card.sme}</span><span>·</span><span>Priority: {card.priority}</span></div><p className="sprint-card-note"><span className={card.stage === "Deployed / Measuring" ? "note-check" : "note-pending"}>{card.stage === "Deployed / Measuring" ? <CheckCircle2 size={13} /> : <Clock3 size={13} />}</span>{card.note}</p>{card.stage === "AI Drafting" ? <ProgressBar value={card.id === "SP-24" ? 82 : 45} label={card.id === "SP-24" ? "82% drafted" : "45% drafted"} /> : null}{card.stage === "SME Review" ? <div className="sprint-review-actions"><Button size="small" onClick={() => setNotice(`Reminder staged for ${card.sme}; notifications are not connected.`)}><Send size={12} />Nudge SME</Button><Link to="/studio" className="button button-secondary button-small">View review draft</Link></div> : null}<div className="sprint-card-bottom"><span>{card.id}</span>{card.stage !== "Deployed / Measuring" ? <button type="button" className="move-card-button" onClick={() => moveCard(card)}>Move to next stage <ArrowRight size={12} /></button> : <span className="live-badge"><span />Live · measuring</span>}</div></article>)}</div></section>; })}</div>
      <div className="sprint-bottom-note"><span><Lightbulb size={15} />Cards are example work items. Moves stay in this preview session only.</span><button type="button" onClick={() => { setCards(initialSprintCards); setNotice("Board restored to the sample sprint."); }}>Reset sample board <RefreshCw size={13} /></button></div>
      {newOpen ? <Modal title="Create sprint item" description="Add a work item to Sprint 4: LatAm & Field Efficiency." onClose={() => setNewOpen(false)}><form className="modal-form" onSubmit={createCard}><label className="field-label"><span>Learning build</span><input name="title" placeholder="e.g. Pool heater quick reset" required autoFocus /></label><div className="modal-two-col"><label className="field-label"><span>Domain</span><select name="domain"><option>Housekeeping</option><option>Maintenance</option><option>Field tech</option><option>Guest services</option><option>Leadership</option><option>Operations</option></select></label><label className="field-label"><span>Priority</span><select name="priority"><option>Medium</option><option>High</option><option>Urgent</option><option>Low</option></select></label></div><label className="field-label"><span>SME owner</span><select name="sme"><option>Sofia G.</option><option>Marcus L.</option><option>Elena R.</option><option>Carlos M.</option></select></label><div className="modal-footer"><Button onClick={() => setNewOpen(false)}>Cancel</Button><Button variant="primary" type="submit"><Plus size={14} />Add to backlog</Button></div></form></Modal> : null}
      {signoffsOpen ? <Modal title="SME sign-off tracker" description="Reviews currently holding up a learning build." onClose={() => setSignoffsOpen(false)}><div className="signoff-list">{cards.filter((card) => card.stage === "SME Review").map((card) => <div className="signoff-row" key={card.id}><span className="signoff-avatar">{card.sme.split(" ").map((part) => part[0]).join("")}</span><div><strong>{card.title}</strong><small>{card.sme} · review requested Oct 22</small></div><Tag tone="amber">Awaiting review</Tag><Button size="small" onClick={() => setNotice(`Reminder staged for ${card.sme}; notifications are not connected.`)}>Nudge</Button></div>)}{cards.filter((card) => card.stage === "SME Review").length === 0 ? <div className="empty-state"><CheckCircle2 size={22} /><strong>No pending reviews</strong><span>All current items are moving.</span></div> : null}</div><div className="modal-footer"><Button onClick={() => setSignoffsOpen(false)}>Close tracker</Button></div></Modal> : null}
    </div>
  );
}

export function SettingsPage() {
  const [section, setSection] = useState("Integrations & APIs");
  const [toggles, setToggles] = useState({ translation: true, offline: true, notifications: false, publicLinks: false });
  const [notice, setNotice] = useState("");
  const sections = ["Integrations & APIs", "Team & permissions", "Localization & languages", "AI prompts & models", "Mobile field access", "Notification rules"];
  const toggleSetting = (key: keyof typeof toggles) => setToggles((current) => ({ ...current, [key]: !current[key] }));

  return (
    <div className="page-stack">
      <PageHeading eyebrow="Workspace administration · Page 08" title="Settings & integrations" description="Set the standards for roles, languages, field access, and connected tools." actions={<Button variant="primary" onClick={() => setNotice("Preview settings saved for this browser session only.")}><Check size={14} />Save changes</Button>} />
      {notice ? <SavedNotice message={notice} /> : null}
      <InlineNotice>This view is a frontend preview. Connections and saved settings will be wired when your cloud setup is ready.</InlineNotice>
      <div className="settings-layout"><aside className="settings-sidebar"><span className="settings-nav-caption">WORKSPACE SETTINGS</span>{sections.map((item, index) => { const Icon = [Activity, Users, MessageCircle, Sparkles, Compass, Bell][index] ?? Settings2; return <button type="button" key={item} className={section === item ? "settings-nav-active" : ""} onClick={() => setSection(item)}><Icon size={15} />{item}<ChevronRight size={13} /></button>; })}<div className="settings-help"><span><CircleAlert size={15} /></span><strong>Need a hand?</strong><small>Ask your workspace admin about provider credentials and access.</small><button type="button" onClick={() => setNotice("Support request is not connected in this preview.")}>Contact support <ArrowUpRight size={12} /></button></div></aside>
        <div className="settings-content"><Panel title={section} subtitle={section === "Integrations & APIs" ? "Connection status for tools used by the learning team" : section === "Team & permissions" ? "Role-based access for your cross-functional team" : section === "Localization & languages" ? "Language defaults for international markets" : "Manage workspace preferences"}>
          {section === "Integrations & APIs" ? <div className="integration-list">{[{ name: "Learning management system", type: "LMS / LXP", icon: BookOpen, desc: "Sync published courses and learning completions.", state: "Not connected" }, { name: "Property & work orders", type: "PMS / TICKETS", icon: Wrench, desc: "Bring market performance and maintenance signals into view.", state: "Not connected" }, { name: "Team notifications", type: "SLACK / TEAMS", icon: MessageCircle, desc: "Send review reminders and field updates to your team.", state: "Not connected" }, { name: "AI content providers", type: "AI / MEDIA", icon: Sparkles, desc: "Power course drafting, localization, and asset creation.", state: "Owner managed" }].map((integration) => { const Icon = integration.icon; return <article className="integration-row" key={integration.name}><span className="integration-icon"><Icon size={17} /></span><div className="integration-copy"><div><strong>{integration.name}</strong><Tag tone="neutral">{integration.type}</Tag></div><p>{integration.desc}</p></div><span className="integration-status"><i />{integration.state}</span><Button size="small" onClick={() => setNotice(`${integration.name} can be connected when backend setup is ready.`)}>Configure</Button></article>; })}<div className="integration-footnote"><ShieldCheck size={15} /><span>Provider secrets are never shown in the browser. Add them through your secure cloud setup.</span></div></div> : section === "Team & permissions" ? <div className="team-settings"><div className="team-summary"><div><strong>4</strong><span>workspace roles</span></div><div><strong>38</strong><span>team members</span></div><Button onClick={() => setNotice("Invitations require the sign-in and cloud setup you will add.")}><Plus size={13} />Invite member</Button></div><div className="role-table"><div className="role-table-head"><span>ROLE</span><span>ACCESS SUMMARY</span><span>MEMBERS</span></div>{[{ role: "Learning admin", access: "Full workspace management", count: "2 members", tone: "coral" }, { role: "SME / reviewer", access: "Assigned reviews and domain content", count: "8 members", tone: "blue" }, { role: "Field learner", access: "Published field guides and checklists", count: "21 members", tone: "green" }, { role: "Leadership learner", access: "Onboarding paths and market briefings", count: "7 members", tone: "purple" }].map((row) => <div className="role-row" key={row.role}><span><Tag tone={row.tone}>{row.role}</Tag></span><span>{row.access}</span><span>{row.count}</span></div>)}</div></div> : section === "Localization & languages" ? <div className="localization-settings"><div className="setting-row"><div><strong>Default language</strong><p>First language shown to new learners.</p></div><select defaultValue="English · EN"><option>English · EN</option><option>Spanish · ES</option><option>Portuguese · PT</option></select></div><div className="setting-row"><div><strong>Supported languages</strong><p>Available across learning resources.</p></div><div className="language-pills"><span>EN · English <Check size={12} /></span><span>ES · Español <Check size={12} /></span><span>PT · Português <Check size={12} /></span><button type="button" onClick={() => setNotice("Language options are available for this preview.")}><Plus size={12} />Add language</button></div></div><div className="setting-row"><div><strong>Auto-translation suggestions</strong><p>Offer a first-pass translation when content is drafted.</p></div><button type="button" className={`toggle-switch${toggles.translation ? " toggle-on" : ""}`} aria-label="Toggle auto-translation suggestions" aria-pressed={toggles.translation} onClick={() => toggleSetting("translation")}><span /></button></div></div> : section === "Mobile field access" ? <div className="localization-settings"><div className="setting-row"><div><strong>Offline checklist availability</strong><p>Let field teams keep recently opened guides on device.</p></div><button type="button" className={`toggle-switch${toggles.offline ? " toggle-on" : ""}`} aria-label="Toggle offline checklist availability" aria-pressed={toggles.offline} onClick={() => toggleSetting("offline")}><span /></button></div><div className="setting-row"><div><strong>Photo verification</strong><p>Require proof photos for selected turnover tasks.</p></div><Tag tone="green">Enabled on 6 checklists</Tag></div><div className="setting-row"><div><strong>Field worker help links</strong><p>Surface the assigned lead and safety reporting shortcut.</p></div><Tag tone="green">Available</Tag></div></div> : section === "Notification rules" ? <div className="localization-settings"><div className="setting-row"><div><strong>SME review reminders</strong><p>Send a nudge when an assigned review is close to its due date.</p></div><button type="button" className={`toggle-switch${toggles.notifications ? " toggle-on" : ""}`} aria-label="Toggle SME review reminders" aria-pressed={toggles.notifications} onClick={() => toggleSetting("notifications")}><span /></button></div><div className="setting-row"><div><strong>Published course updates</strong><p>Notify learners when a field guide changes.</p></div><button type="button" className={`toggle-switch${toggles.publicLinks ? " toggle-on" : ""}`} aria-label="Toggle course update notices" aria-pressed={toggles.publicLinks} onClick={() => toggleSetting("publicLinks")}><span /></button></div><InlineNotice>Actual reminders require the messaging provider and cloud functions to be connected.</InlineNotice></div> : <div className="prompt-settings"><div className="model-card"><span className="model-icon"><Sparkles size={18} /></span><div><strong>Default content drafting model</strong><p>Choose the approved model once the AI gateway is configured.</p></div><Tag tone="amber">Not connected</Tag></div><div className="setting-row"><div><strong>Preferred prompt tone</strong><p>Consistent across course scripts and roleplays.</p></div><select defaultValue="Clear & field friendly"><option>Clear & field friendly</option><option>Warm & conversational</option><option>Concise & direct</option></select></div><Button onClick={() => setNotice("Prompt defaults are ready to connect to your AI setup.")}><Sparkles size={14} />Review prompt library</Button></div>}
        </Panel><div className="settings-bottom-bar"><span><span className="status-dot" />Workspace preview · no settings saved to cloud</span><button type="button" onClick={() => setNotice("Configuration log is available after cloud connections are added.")}>View activity log <ArrowUpRight size={13} /></button></div></div>
      </div>
    </div>
  );
}