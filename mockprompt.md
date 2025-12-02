## Refined Sidebar Structure

Project‑scoped main sidebar:

1. Dashboard
2. Scrapers
3. Dataflow
4. Sources
5. Jobs
6. Servers
7. Incidents
8. Settings

I’ll refine each.

---

## 1. Dashboard

**Goal:** One‑glance health; zero configuration; high signal.

**Top layout (3 rows):**

1) **Global Health Summary (top strip)**  
- Big numbers:
  - Active Scrapers, Failing Scrapers, Open Incidents, Destinations with Problems.
- Small trends:
  - Success Rate (24h) vs previous period.
  - Total Records (24h) vs previous period.

2) **Scraper Health Cards (main content)**  
- Grid/table of scrapers, with the per‑scraper card you described:
  - Name + Environment badge (Testing/Production).
  - Status (Success/Failed/Idle/Unknown).
  - Last Run time.
  - Last Run Records.
  - Success Rate (24h).
  - Data Quality.
  - Accuracy Rate.
  - Next Run.
  - Click → Scraper Detail.

3) **Key Alerts & Destinations (right column or lower section)**  
- “Top Incidents” list:
  - Severity, issue type, scraper, time since first detected.
- “Destinations at Risk”:
  - Destination name, duplicate %, technical date staleness, volume drop.

---

## 2. Scrapers

### 2.1 Scrapers List Page

**Purpose:** “Table of all scrapers”, quick actions and key metrics.

**Columns (minimal set):**

- Scraper Name
- Environment (Testing/Production)
- Status (Success/Failed/Idle/Unknown)
- Last Run (time ago)
- Last Run Records
- Success Rate (24h)
- Data Quality
- Accuracy
- Owner
- Actions: View, Run Now, Pause/Resume.

**Filters:**

- Status.
- Environment.
- Project (pre‑selected from top filter).
- Source (domain).
- Destination (DB / collection / bucket).

### 2.2 Scraper Detail Page

Think: “Dashboard but per scraper”.

**Sections (top to bottom):**

1) **Header strip**
   - Name, Environment, Status, Owner.
   - Quick actions: Run Now, View Last Run, Edit Config.

2) **Health Overview (4–6 small cards)**
   - Last Run Records (delta).
   - Success Rate (last X runs or 24h).
   - Data Quality (last run).
   - Accuracy (last run).
   - Avg Duration.
   - Next Run.

3) **What Failed? / Why? (when there’s a problem)**  
   - “Current Incident” summary if any (with severity & cause).
   - Short LLM‑summary placeholder for root cause.

4) **Recent Runs (table or timeline)**  
   - Last 10 runs with:
     - Result, Started At, Duration, Records Inserted, Data Quality, Accuracy, Duplicates, Technical Date.

5) **Configuration (collapsed by default on top)**  
   - Sources (URLs).
   - Destinations (DB/collections/buckets).
   - Server(s).
   - Schedule.
   - Success/Failure criteria summary.

---

## 3. Dataflow

This is where your “cloud + database combine” idea lives.

### 3.1 Dataflow Overview Page

**Goal:** See all destinations (DB collections + buckets/folders) in one place, plus core metrics.

**Top segmentation:**

- Tabs or filters:
  - “All Destinations | Databases | Cloud Storage”.

**Destination row/card fields:**

- Destination name (e.g., DB:Collection, or Bucket/Folder).
- Type: Database / Cloud Storage.
- Source Scrapers (count + list preview).
- Last Insert Time.
- 24h Insert Count.
- Total Records.
- Last Technical Date.
- Duplicates %.
- Data Quality Score.
- Storage Size.
- Status icon (OK / Warning / Critical).

Clicking a destination → Destination Detail.

### 3.2 Destination Detail (Database/Collection or Bucket/Folder)

**For Databases/Collections:**

- Header: DB name, connection type, project, tags.
- Summary cards:
  - 24h Inserts.
  - Total Records.
  - Last Insert Time.
  - Storage Size.
  - Last Technical Date.
  - Duplicates %.
  - Data Quality.
- “Collections” list within DB:
  - Name, record count, last insert, favorite toggle.
- “Documents” viewer for a selected collection:
  - Simple table/JSON preview.

**For Cloud Storage:**

- Similar layout:
  - Bucket/Folder name.
  - File count.
  - Last upload.
  - Storage size.
  - Duplicates / anomalies (if any).
  - Linked scrapers.

Dataflow is **where metrics are calculated from**; Scraper Detail and Dashboard read from here.

---

## 4. Sources

You’re right to keep this separate.

### 4.1 Sources List Page

**Goal:** “What we’re scraping.”

Each row/card:

- Source Name (domain + short label).
- Source URL(s) (first 1–2 visible, `+N more`).
- Used By (scraper count, with hover list).
- Current Status:
  - 🟢 Accessible / 🔴 Blocked / ⚠️ Structure Changed / ⏸️ Maintenance.
- Last Checked.
- Avg Response Time.
- Last HTTP Status (200/403/500/etc.).
- Coverage Rate (% of expected pages/items).
- Last Change Detected (structure changed at time).

**Filters:**

- Status.
- Used by scraper.
- Domain.
- Tag (e.g., “court”, “marketplace”).

### 4.2 Source Detail Page (optional later)

- Source metadata.
- History of:
  - Response times.
  - HTTP status distribution.
  - Coverage rate over time.
- List of scrapers using this source and their recent success/fail.

---

## 5. Jobs

You want this as a separate page still; that works.

### 5.1 Jobs List / Runs History

**Goal:** Operational view of executions (runs) across scrapers/servers.

**Columns:**

- Run ID.
- Scraper Name.
- Environment.
- Result (Success/Failed).
- Started At.
- Duration.
- Records Inserted.
- Errors count.
- Server.
- Actions: View Logs, Re‑run.

**Filters:**

- Status.
- Scraper.
- Server.
- Environment.
- Time range.

**Top metrics/graphs:**

- Run count per status (Success/Failed).
- Avg duration per scraper/server.
- Error count over time.
- Next scheduled runs (soonest first).

---

## 6. Servers

This can stay close to current.

### 6.1 Servers List

- Server Name.
- Type (Scrapyd / SSH / Other).
- Status (Healthy / Degraded / Offline).
- Attached Scrapers (count + examples).
- Last Job.
- Avg Job Duration.
- Error rate.

Click → Server Detail:

- Scrapers running on this server.
- Recently executed Jobs (with quick filters).
- Connectivity tests, logs.

---

## 7. Incidents

This is your “problems center”.

### 7.1 Incidents List

**Columns:**

- Severity (🔴 / 🟡).
- Issue Type.
- Affected Component (Scraper / Source / Destination).
- Environment.
- First Detected.
- Last Occurrence.
- Failure Count or Impact text.
- Status (Open / Snoozed / Resolved).

**Filters:**

- Severity.
- Issue type.
- Component type.
- Environment.
- Affected scraper.

Click → Incident Detail (your Click → Diagnose → Fix flow):

1. What failed?  
   - List of failing metrics (volume, accuracy, duplicates, technical date, etc.) with red/yellow flags.

2. Why it failed?  
   - Root cause (LLM summary, later).
   - Link to logs.

3. Compare to last success.  
   - Numbers side-by-side.

4. Quick actions.  
   - Re-run, disable schedule, alert team, open source URL.

5. Historical context.  
   - Last 10 runs with ✅/❌ timeline.

---

## 8. Settings

You already have a nice conceptual list.

### 8.1 Settings Page (Project-scoped view)

**Sections:**

1. **Alert Thresholds**
   - Stale Scraper Alert (X hours).
   - Volume Drop Alert (X% of average).
   - Error Rate Alert (>X%).
   - Slow Run Alert (> X× baseline).
   - Duplicate Threshold (%).
   - Technical Date Staleness.
   - Data Quality Minimum.
   - Accuracy Thresholds for PDF/HTML.

2. **Environment Configuration**
   - Testing Run Frequency.
   - Production Run Frequency.
   - Testing Sample Review.
   - Production Sample Review strategy.

3. **Scraper Defaults**
   - Default Owner Contact.
   - Expected Records Per Run (min/max).
   - Required Fields (template).
   - Default Environment.
   - Promotion Criteria summary.

4. **Notification Settings**
   - Slack channel(s).
   - Email recipients.
   - Alert Frequency (Immediate / Hourly / Daily).
   - Severity routing (e.g., only critical to Slack).

Later, we can layer hierarchy (Org vs Project vs Scraper).


I’ll define, in words, three minimal-but-modern UIs with mock data only:
1) `Scrapers` page (table of all scrapers + key insights).  
2) `ScraperDetail` – **Final/Healthy** view (all metrics available).  
3) `ScraperDetailOnboarding` – **Guided/Hooks** view when scraper is new/missing pieces.

No backend assumptions; just what the user will *see* and why it’s useful.

---

## 1. Scrapers Page – Minimal, Insightful Table

**Layout:**

- Page header:
  - Title: “Scrapers”
  - Right: `+ New Scraper` button.
- Top filters row:
  - Search input: “Search by name or source”.
  - Dropdowns:
    - Environment: All / Testing / Production.
    - Status: All / Success / Failed / Idle / Unknown.
    - Source: All / (mock list).
  - Small pill showing current project “My first project”.

**Main content:**

- Single responsive table (or card list on mobile) with mock rows.

**Columns (each row is one scraper):**

1. **Name + Environment**
   - “Amazon Products”  
     - Chip: `Testing` (blue) or `Production` (green).
2. **Status**
   - Badge: `Success`, `Failed`, `Idle`, `Unknown` with color.
3. **Last Run**
   - “5m ago”, “2h ago”, “Not yet run”.
4. **Last Run Records**
   - “1,247 (↑ 3%)”.
5. **Success Rate (24h)**
   - “98%” with small trend arrow (↑ or ↓).
6. **Data Quality**
   - “96%” – tooltip: “Required fields complete”.
7. **Accuracy**
   - “94%” – tooltip: “Validated against sample”.
8. **Owner**
   - “Data Eng Team” / “John Doe”.
9. **Next Run**
   - “in 55m” / “Paused”.
10. **Actions**
    - `View` (go to detail page).
    - `Run now` (disabled in mock).
    - `⋯` menu (Edit, Pause, etc., non-functional for now).

**Why this is useful:**

- From a single table, user can:
  - Spot problem scrapers (Failed, low SR, low quality).
  - See which ones are due to run soon.
  - Jump into a specific scraper for diagnosis.

---

## 2. Scraper Detail – Final/Healthy State (All Metrics)

This is what user sees once everything is configured and the scraper has been running.

**Top header strip:**

- Left:
  - Scraper name: “Amazon Products”.
  - Environment chip: `Production`.
  - Status badge: `✅ Healthy` / `⚠️ Needs attention` / `❌ Failing`.
- Middle:
  - Owner: “Assigned to: Data Eng Team”.
  - Source: “amazon.com/products”.
  - Destination: “db_main.products_collection”.
- Right:
  - Buttons:
    - `Run now`.
    - `Disable schedule` / `Enable schedule`.
    - `Edit config`.

**Section 1: Health Overview Cards (top row)**

4–6 small cards, all mock data:

- **Last Run Records**
  - “1,247 records”  
  - Subtext: “↑ 3% vs previous run”.

- **Success Rate (last 10 runs)**
  - “90%”  
  - Subtext: “9 / 10 succeeded”.

- **Data Quality (last run)**
  - “96%”  
  - Subtext: “Required fields complete”.

- **Accuracy (last run)**
  - “94%”  
  - Subtext: “HTML threshold: 95% (slightly low)” – highlights risk.

- **Avg Duration**
  - “3m 12s”  
  - Subtext: “Baseline; last run: 8m (↑)”.

- **Next Run**
  - “Scheduled in 55m”.

**Section 2: What Failed / Why (only if there is an issue)**

If status is not fully green, show a panel:

- Title: “Current Issues”
- Inside:
  - Bullet style, like your doc:

    - `⚠️ Volume: 45 records (expected ~200)`  
    - `⚠️ Accuracy: 78% (threshold: 95% HTML)`  
    - `⚠️ Duplicates: 12 (26% of records)`  
    - `⚠️ Technical Date: Stale (last: 2024-01-10, expected daily)`  
    - `✅ HTTP Status: OK`  
    - `⚠️ Runtime: 8m (baseline 3m)`

- Next block: “Likely Root Cause”
  - Placeholder text:

    > “Target site returned pagination errors after page 3.  
    > CSS selector '.product-card' found 0 matches.  
    > Likely site structure changed.”

**Section 3: Recent Runs Timeline/Table**

- Title: “Recent Runs”
- Top-right: filter toggle “Last 24h | Last 7d | Last 10 runs”.
- Visualization:
  - Small horizontal timeline of 10 circles: ✅✅✅✅❌❌✅✅✅❌
- Below: table with rows:

  - Run ID.
  - Result.
  - Started at.
  - Duration.
  - Records inserted.
  - Data Quality (%).
  - Accuracy (%).
  - Duplicates count (%).
  - Technical Date.
  - Actions: `View run`, `View logs`.

**Section 4: Configuration Summary (collapsed/expandable)**

Collapsed card titled “Configuration”:

When expanded:

- **Sources:**
  - “2 source URLs” with bullets.
- **Destinations:**
  - “1 database collection: db_main.products”.
  - “1 archive bucket: s3://data-archive/products”.
- **Server:**
  - “Scrapyd: scrapyd-prod-1”.
- **Schedule:**
  - “Every 6 hours at :15”.
- **Success/Failure Criteria:**
  - Success:
    - Volume ≥ 200 records.
    - Data Quality ≥ 95%.
  - Failure:
    - Error rate > 5%.
    - Technical Date stale > 2 days.

This “Final” view is what you demo to show full power.

---

## 3. Scraper Detail – Onboarding/Hooks View (New/Misconfigured)

Same route/page, but when scraper is new or missing pieces, we show a **guided empty state** instead of all metrics.

**Top header:**

- Scraper name: “My New Scraper”.
- Environment: `Testing`.
- Status: `Not configured`.

**Hero section: guided steps row (or column on mobile):**

Title: “Let’s get this scraper ready”

Four large step cards with progression:

1. **Add Source**
   - Icon: 🌐
   - Subtitle: “Tell us what to scrape.”
   - Bullets:
     - Source URL(s).
     - Expected pages/items.
     - Domain tags.
   - Button: `Add sources` (opens placeholder modal).

2. **Add Destination**
   - Icon: 📤
   - Subtitle: “Where should data go?”
   - Bullets:
     - Choose database & collection.
     - Or connect cloud storage (bucket/folder).
   - Button: `Add destination`.

3. **Connect Server**
   - Icon: 🖥️
   - Subtitle: “Choose where this will run.”
   - Bullets:
     - Pick existing server.
     - Or add new server.
   - Button: `Select server`.

4. **Set Schedule & Rules**
   - Icon: ⏱️
   - Subtitle: “When and how is success measured?”
   - Bullets:
     - Schedule (cron/interval).
     - Expected records per run.
     - Required fields for quality.
   - Button: `Configure run rules`.

Each card can show status:

- Not started → neutral.
- Partially filled → “In progress”.
- Done → checkmark.

**Below steps: “You’ll see insights here once things run”**

- Placeholder versions of the metric cards:

  - “Last Run Records: — (run not started)”
  - “Success Rate: —”
  - “Data Quality: — (requires required fields)”
  - “Accuracy: — (requires validation config)”
  - “Avg Duration: —”
  - “Next Run: — (no schedule set)”

This clearly tells user *what they’ll get* once they complete the steps.

**Optional right-side (or bottom) help panel:**

- Title: “Why set these up?”
- Short bullets:
  - Sources → detect blocks/structure changes.
  - Destinations → see data volume & duplicates.
  - Server → track runtime & errors.
  - Rules → power incidents & alerts.

---

## What we should do next

You’re ready for JSX skeletons with mock data. To keep it smooth and copy‑pasteable:

1. Start with **Scrapers list page**:
   - One functional React component with:
     - Static array of scraper objects.
     - Simple table layout using your existing layout/shell components.
     - No API calls, just `.map`.

2. Then add **Scraper Detail**:
   - Same file or separate, with:
     - A prop like `mode: "onboarding" | "final"` or check mock flags.
     - Render the two UIs described above based on the mode.

If you confirm which file names you want to adjust (e.g. `frontend/pages/Home/Scrapers/home.jsx` and `frontend/pages/Home/Scrapers/detail.jsx`), I can draft **very minimal JSX** for each with mock data and the structure we just described.


## Prompt: Design Dataflow (Destinations) Mock UI

You are designing a **minimal, modern web UI** as a mock (no backend, only static data) for a page called **“Dataflow”** in a scraping observability platform (D360).

The Dataflow section is about **where data lands** (outputs/destinations) and the metrics we can compute from them.

Design **two UIs**:

1. **Dataflow Overview Page** – list of all destinations (DB collections + cloud storage).  
2. **Destination Detail Page** – zoomed‑in view for a single destination (database/collection or bucket/folder).

Use only mock data and placeholders; the goal is clarity and insight, not working code.

---

### 1) Dataflow Overview Page

**General requirements:**

- Clean, minimal layout.
- One main table (or responsive cards) with one row per **destination**.
- Top of page should have:
  - Title: `Dataflow`.
  - Optional short subtitle: “Where your scraped data is stored & how it behaves”.
  - A simple filter bar.

**Filter bar (top):**

- Search input: “Search by destination or scraper”.
- Dropdowns:
  - Type: All / Databases / Cloud Storage.
  - Status: All / Healthy / Warning / Critical.
- Small pill showing current project (e.g., “My first project”).

**Destination row / card fields (for each destination):**

For each destination, show at least these fields (with mock values):

1. **Destination Name**
   - If database: `db_main.products`.
   - If collection: `db_main.orders (collection)`.
   - If bucket/folder: `s3://data-archive/products/`.

2. **Type**
   - `Database`, `Collection`, or `Cloud Storage`.

3. **Used By (Scrapers)**
   - Show count and preview names:
     - Example: “3 scrapers (Amazon Products, Ebay Listings, Walmart)”.

4. **Last Insert Time**
   - Relative time: “5m ago”, “3h ago”, “2d ago”, or “Never”.

5. **24h Records**
   - “8,432 records (last 24h)”.

6. **Total Records**
   - “120,345 total”.

7. **Last Technical Date**
   - A date string like “2025‑12‑01” or “N/A”.
   - If stale, visually mark (e.g., yellow or red).

8. **Duplicates %**
   - “2.4%” or “12%”.
   - Tooltip: “Duplicates within last run” (or similar hint).

9. **Data Quality**
   - “97%” – share that it represents required fields completeness.

10. **Storage Size**
    - “2.3 GB” or “450 MB”.

11. **Status**
    - `Healthy`, `Warning`, or `Critical` with color badges.
    - Status should be visually derived from the above metrics (for mock, just hardcode a mix).

**Interactions (even if non-functional in mock):**

- Clicking a row → navigate to **Destination Detail** for that destination.
- Optional small “View” button at end of row.

**Visual feel:**

- Prioritize readability:
  - Good spacing between columns.
  - Subtle separators.
- Use color only for:
  - Status badges.
  - Stale technical date.
  - High duplicates or low data quality.

---

### 2) Destination Detail Page

This view is for a **single destination**, which can be:

- A specific database collection, or
- A specific cloud storage bucket/folder.

Use clearly labeled sections and mock data.

**Header:**

- Destination name (large): e.g., `db_main.products` or `s3://data-archive/products/`.
- Type badge: `Collection` or `Cloud Storage`.
- Under it:
  - Linked project name.
  - List of scrapers writing here (e.g., “Amazon Products, Ebay Listings”).

**Section A: Summary Cards (top row)**

Design 4–6 small metric cards, with titles and mock values:

1. **24h Inserts**
   - “8,432 records”.
   - Subtext: “↑ 15% vs previous 24h”.

2. **Total Records**
   - “120,345 records”.

3. **Last Insert**
   - “5m ago”.

4. **Last Technical Date**
   - “2025‑12‑01 (OK)” or “2025‑11‑15 (stale, 10d)”.

5. **Duplicates %**
   - “2.4%” (with color if high).

6. **Data Quality**
   - “97%” (with small caption: “Required fields complete”).

Optionally:

7. **Storage Size**
   - “2.3 GB”.

**Section B: Source Scrapers Snapshot**

- Title: `Scrapers writing to this destination`.
- Simple table listing a few scrapers:

Columns:

- Scraper Name.
- Environment (Testing/Production).
- Last Run (time).
- Records Inserted (last run).
- Data Quality (last run).
- Status.

**Section C: Trends / Graphs Area (mock)**

Even as static UI, show placeholder charts:

- Small line chart for **Records per day (last 7 days)**.
- Small bar chart for **Duplicates % per run (last 10 runs)**.
- Small line/area chart for **Technical Date recency**.

You don’t need real chart libraries in mock; simple boxes with labels “Records over time (chart placeholder)” etc. is enough.

**Section D: Documents / Files Preview**

Depending on type:

- **For Database/Collection:**
  - Panel titled “Sample Documents”.
  - Show a small table or JSON preview:
    - Columns: `_id`, `title`, `price`, `technical_date`, `created_at`.
    - 5–10 rows of mock data.

- **For Cloud Storage:**
  - Panel titled “Recent Files”.
  - Columns: filename, size, last modified, status.
  - 5–10 mock files.

**Section E: Health Notes / Issues (optional small panel)**

- Show a short text block like:

  - “No major issues detected in the last 24h.”  
  or  
  - “Warning: Duplicates above 10% on the last run. Data quality dropped from 98% to 90%.”

This panel is read-only in mock, just to convey the idea.

---

### General Design Guidelines

- Keep everything **minimal and modern**:
  - Neutral background.
  - Lots of whitespace.
  - Simple typography.
- Focus on **insights, not configuration** here:
  - Users mainly **observe** Destinations here.
  - Configuration (database connection, bucket setup) happens elsewhere.
- Use **mock values intelligently**:
  - Mix of healthy and problematic destinations.
  - Some with stale technical date.
  - Some with high duplicates.
  - Some with “Never inserted yet”.

---

You should now:

- Produce static mock UIs for:
  - `Dataflow` overview.
  - `Destination Detail`.
- Use only static/mock data.
- No backend or real API; this is purely presentational to demonstrate the future UX.

VidhanSearchLook: now we can move to create same details prompt for rest of the pages -> next should be job page 

GitHub Copilot: ## Plan: Write a reusable “Jobs page” prompt (overview + run detail)

I’ll give you one detailed prompt you can paste into any UI/code tool to mock the **Jobs** experience: a Runs/Jobs overview page plus a single Run detail page, using only static data.

---

## Prompt: Design Jobs (Runs) Mock UI

You are designing a **minimal, modern web UI** as a mock (no backend, only static data) for a page called **“Jobs”** in a scraping observability platform (D360).

The Jobs section is about **execution history of scrapers** (“runs”), their status, performance, and errors.

Design **two UIs**:

1. **Jobs Overview Page** – list of recent runs across all scrapers.  
2. **Run Detail Page** – zoomed‑in view for a single run (job event).

Use only mock data and placeholders; the goal is clarity and insight, not working code.

---

### 1) Jobs Overview Page

**General requirements:**

- Clean layout with a **table of runs**.
- This represents an “event log” of scraper executions.
- Top of page should have:
  - Title: `Jobs` (or `Runs`).
  - Optional subtitle: “Execution history across all scrapers and servers”.
  - A filter bar.

**Filter bar (top):**

Include at least:

- Search input:
  - Placeholder: “Search by scraper, run ID, or server”.
- Dropdowns:
  - Status: All / Success / Failed / Running / Pending / Cancelled.
  - Environment: All / Testing / Production.
  - Scraper: Dropdown with mock scraper names.
  - Server: Dropdown with mock servers.
- Time range selector:
  - “Last 24h | Last 7 days | Last 30 days”.

**Top summary strip (optional but recommended):**

Above the table, show 3–4 small summary cards with mock numbers:

- Total Runs (24h).
- Success Rate (24h).
- Avg Duration.
- Failed Runs (24h).

This gives quick operational insight.

**Main table: one row per run/job**

Each row represents a single run of a scraper.

**Columns (with mock values):**

1. **Run ID**
   - Example: `job_20251201_143015` or short ID `#23421`.

2. **Scraper**
   - Name: “Amazon Products”.
   - Environment badge: `Testing` / `Production`.

3. **Status**
   - Badge: `Success`, `Failed`, `Running`, `Pending`, `Cancelled`.
   - Use color to differentiate.

4. **Started At**
   - Human-friendly time: “14:30 · 5m ago”.
   - Or a date/time string.

5. **Duration**
   - “3m 12s” or “— (still running)”.

6. **Records Inserted**
   - “1,247” (delta for this run).

7. **Error Count**
   - “0”, “3”, “12”.
   - Can be `—` for Success with no errors.

8. **Server**
   - Example: `scrapyd-prod-1` or `ssh-vm-eu1`.

9. **Next Scheduled Run**
   - If relevant: “in 55m”.
   - Or `—` if ad‑hoc/manual.

10. **Actions**
    - `View run` (to open Run Detail page).
    - Optional `View logs` button/icon.
    - Optional `Re-run` button (non-functional in mock).

**Visual feel:**

- Keep rows compact but readable.
- Status, Environment, and potentially Error Count should be the most visually prominent (badges).

---

### 2) Run Detail Page

This is a detailed view of a single run/job.

**Header:**

Show core identity and status:

- Title: `Run #23421 · Amazon Products`.
- Badges:
  - Status: `Success` / `Failed` / `Running`.
  - Environment: `Testing` / `Production`.
- Subtext:
  - “Started 2025‑12‑01 14:30 · Duration 3m 12s”.
  - Show server name: “Server: scrapyd-prod-1”.

**Section A: Key Metrics (top cards)**

Design 4–6 small cards summarizing what happened in this run:

1. **Records Inserted**
   - “1,247 records”.
   - Subtext: “↑ 3% vs previous run”.

2. **Data Quality**
   - “96%”.
   - Subtext: “Required fields complete”.

3. **Accuracy**
   - “94%”.
   - Subtext: “HTML validation”.

4. **Duplicates**
   - “12 duplicates (2.4%)”.

5. **Avg Response Time**
   - “450 ms” (avg HTTP response).

6. **Errors**
   - “3 errors”.
   - Subtext: “Click to view logs” (non-functional in mock).

**Section B: Status & Timeline**

- A small horizontal timeline:

  - `Queued → Started → Running → Finished` (with timestamps).
- Highlight where failure occurred if status is Failed.
- Optionally show:
  - “Retries: 0” or “Retries: 2”.

**Section C: What Failed / Why (if Failed or Warning)**

If the run is not a clean Success, show a **problem summary**:

- Title: `What went wrong in this run`.
- Bullet list with mock issues:
  - “Volume: 45 records (expected ~200)”.
  - “HTTP errors: 15 requests returned 500 from source”.
  - “Accuracy: 78% (threshold: 95% HTML)”.
  - “Duplicates: 26% of records”.

Below this, show a **short explanation block** (“root cause” text):

- For example:

  > “The target site returned HTTP 500 starting from page 4.  
  > Crawling stopped early, leading to low volume and outdated technical dates.”

This is just static text in mock, not generated.

**Section D: Logs & Errors**

Show a logs/error panel with mock content:

- Tabs (non-functional, just visual):
  - `Summary`, `Scraper Logs`, `Server Logs`.
- In Summary tab:
  - List a few error messages:
    - “[WARN] Retrying request to https://example.com/page/4 (500)”.
    - “[ERROR] Selector '.product-card' returned 0 items”.
    - “[INFO] Job aborted after 3 consecutive errors”.
- Optionally add a simple monospace area to represent a log stream.

**Section E: HTTP Stats & Resource Usage (optional but nice)**

- Small table or list:

  - Total Requests: `1,200`.
  - 2xx: `1,050`.
  - 3xx: `10`.
  - 4xx: `100`.
  - 5xx: `40`.
  - Avg Response Time: `450 ms`.
  - Max Response Time: `2.3 s`.

- Optional CPU/Memory summary (mock):
  - CPU: “Peak 65%”.
  - Memory: “Peak 1.2 GB”.

**Section F: Context & Links**

At bottom, show links/shortcuts:

- `View scraper “Amazon Products”` (to go to Scraper Detail).
- `View destination “db_main.products”` (to go to Destination Detail in Dataflow).
- `View incidents related to this run` (non-functional in mock).

Just show them as buttons or links; no routing required in mock.

---

### General Design Guidelines

- Jobs Overview is **operational control center**:
  - Filters + Status + Error focus.
- Run Detail is **for diagnosis**:
  - Metrics + errors + timeline + logs in a structured layout.
- Use mock data to represent:
  - Healthy runs (Success, normal metrics).
  - Failing runs (low volume, high errors).
  - Long‑running jobs.

---

You should now:

- Produce static mock UIs for:
  - `Jobs` overview (runs table + summary).
  - `Run Detail` (single job analysis).
- Use only static/mock data.
- No backend or real API; this is purely presentational to demonstrate the future Jobs UX.

VidhanSearchLook: now we can move to create same details prompt for rest of the pages -> next should be source page 


GitHub Copilot: ## Prompt: Design Sources (Inputs) Mock UI

You are designing a **minimal, modern web UI** as a mock (no backend, only static data) for a section called **“Sources”** in a scraping observability platform (D360).

The Sources section is about **what we’re scraping** (websites/APIs), their health, and how they relate to scrapers.

Design **two UIs**:

1. **Sources Overview Page** – list of all sources (domains / base URLs / APIs).  
2. **Source Detail Page** – zoomed‑in view for a single source.

Use only mock data and placeholders; the goal is clarity and insight, not working code.

---

### 1) Sources Overview Page

**General requirements:**

- Clean, minimal layout.
- One main table (or responsive cards) with one row per **source**.
- Top of page should have:
  - Title: `Sources`.
  - Subtitle (optional): “What we’re scraping and how healthy those sources are”.
  - A filter/search bar.

**Filter bar (top):**

Include at least:

- Search input:  
  - Placeholder: “Search by domain, URL, or scraper”.
- Dropdowns:
  - Status: All / Accessible / Blocked / Structure Changed / Maintenance.
  - Type: All / Website / API.
- Optional chips:
  - “Used by scrapers: Any / At least 1 / None”.
- Small pill showing current project (e.g., “My first project”).

**Source row / card fields (for each source):**

Each row represents a unique source (e.g., a domain or base URL).

For each source, show at least these fields (with mock values):

1. **Source Name / URL**
   - Example:
     - Display name: `Amazon Products Site`
     - Subtext: `https://www.amazon.com/products/*`  
       or `https://api.example.com/v1/orders`.

2. **Used By**
   - “3 scrapers” with a hover tooltip listing:
     - “Amazon Products”, “Deals Aggregator”, “Price Monitor”.
   - If none: “No scrapers yet” (visually muted).

3. **Current Status**
   - Badge with one of:
     - `🟢 Accessible`
     - `🔴 Blocked`
     - `⚠️ Structure Changed`
     - `⏸️ Maintenance`
   - Color-coded.

4. **Last Checked**
   - “5m ago”, “2h ago”, “1d ago”, or “Never”.

5. **Avg Response Time**
   - “450 ms”, “1.2 s”.
   - Tooltip: “Average HTTP response time over last checks”.

6. **Last HTTP Status**
   - “200 OK”, “403 Forbidden”, “500 Internal Server Error”.
   - Use a small colored dot to indicate good/bad.

7. **Coverage Rate**
   - “92%” or “45%”.
   - Tooltip: “% of expected pages/items actually reached”.

8. **Last Change Detected**
   - “2025‑12‑01” or “No change detected recently”.
   - If structure changed recently, visually mark (e.g., ⚠️).

9. **Type**
   - `Website` or `API`.

10. **Actions**
    - `View details` (navigates to Source Detail).
    - Optional `Test now` (non-functional in mock).

**Visual feel:**

- Prioritize quick scanning:
  - Source name, Status, Coverage, Last HTTP Status should stand out.
- Use tooltips to briefly explain:
  - Coverage Rate.
  - Structure Changed.
  - Maintenance.

---

### 2) Source Detail Page

This is a detailed view for a **single source**.

**Header:**

- Big title: source display name, e.g., `Amazon Products Site`.
- Under it:
  - Full base URL or URL pattern: `https://www.amazon.com/products/*`.
- Badges:
  - Type: `Website` / `API`.
  - Current Status: `🟢 Accessible` / `🔴 Blocked` / `⚠️ Structure Changed` / `⏸️ Maintenance`.

**Section A: Summary Cards (top row)**

Use 4–6 small cards with titles and mock values:

1. **Used By**
   - “3 scrapers”.
   - Subtext: “Amazon Products · Deals Aggregator · Price Monitor”.

2. **Last Checked**
   - “5 minutes ago”.

3. **Avg Response Time**
   - “450 ms”.
   - Subtext: “Over last 50 requests”.

4. **Last HTTP Status**
   - “200 OK”.
   - Subtext: “20x 200, 2x 404, 0x 500 (last 24h)”.

5. **Coverage Rate**
   - “92% of expected pages”.
   - Subtext: “Target: 95%”.

6. **Last Change Detected**
   - “2025‑11‑30 (structure changed)”.
   - Subtext: “Selectors impacted: product title, price”.

**Section B: Scrapers Using This Source**

- Title: `Scrapers using this source`.
- Table with mock rows:

Columns:

- Scraper Name.
- Environment (Testing / Production).
- Last Run (time).
- Result (Success / Failed).
- Records Inserted (last run).
- Data Quality.
- Accuracy.
- Status.

This gives context of where issues might appear.

**Section C: Availability & Response Time (Graphs area)**

Even with no real charts, visually reserve space for them with clear labels:

- Small line chart placeholder:
  - Title: “Availability (last 7 days)”.
  - Legend: `% of checks that succeeded`.

- Another small line/bar chart placeholder:
  - Title: “Response time (ms) over last 24h”.
  - Note: “Peaks may indicate throttling or slowness”.

- Both can just be grey boxes labeled “chart placeholder”.

**Section D: Structure & Change History**

Panel showing:

- Current notes:
  - “CSS selectors in use: `.product-card`, `.product-title`, `.price`.”
  - “Last structure change detected: 2025‑11‑30.”
- Change history (mock list):
  - `2025‑11‑30` – “Product card layout changed; price selector broke.”
  - `2025‑10‑15` – “Pagination pattern changed (page= → p=).”

This visually legitimizes the “Structure Changed” status.

**Section E: HTTP & Error Summary**

Present a small HTTP summary:

- “HTTP Status (last 24h):”
  - 200: 150
  - 301/302: 5
  - 403: 10
  - 404: 3
  - 500: 2

- “Error highlights” (mock list):
  - “[WARN] 403 Forbidden from /products?page=5 (possible block)”.
  - “[ERROR] Timeout after 10s to /products?page=8”.
  - “[INFO] Retry succeeded on second attempt”.

**Section F: Notes / Maintenance (optional)**

- Panel titled “Maintenance & Notes”:
  - Text like:
    - “Planned maintenance every Sunday 01:00–02:00 UTC.”
    - “High risk of blocking; use rotating proxies.”

This hints at user/business knowledge about the source.

---

### General Design Guidelines

- Sources is about **inputs and upstream risk**, not data itself.
  - Focus on **accessibility**, **responsiveness**, **coverage**, and **structure changes**.
- Use mock data to show:
  - Healthy source: accessible, good coverage, stable structure.
  - Problematic source: blocked (403/429), low coverage, recent structure change.
- Don’t wire any real actions:
  - Buttons like “Test now” or “View in browser” can be present but non-functional.

---

You should now:

- Produce static mock UIs for:
  - `Sources` overview page (table of sources).
  - `Source Detail` page (health, scrapers, HTTP stats, change history).
- Use only static/mock data.
- This is purely presentational to demonstrate the future “Inputs / Sources” UX.

VidhanSearchLook: now we can move to create same details prompt for rest of the pages -> next should be incident page


GitHub Copilot: ## Prompt: Design Incidents (Active Problems) Mock UI

You are designing a **minimal, modern web UI** as a mock (no backend, only static data) for a section called **“Incidents”** in a scraping observability platform (D360).

The Incidents section is about **active problems**: repeated failures, stale data, anomalies, blocked sources, bad data quality, etc.

Design **two UIs**:

1. **Incidents Overview Page** – list of all active incidents.  
2. **Incident Detail Page** – deep-dive into a single incident with “Click → Diagnose → Fix” flow.

Use only mock data and placeholders; the goal is clarity and insight, not working code.

---

### 1) Incidents Overview Page

**General requirements:**

- Clean layout focused on **open problems**.
- One main table (or list) with one row per **incident**.
- Top of page should have:
  - Title: `Incidents`.
  - Subtitle: “Active problems across scrapers, sources, and destinations”.
  - A filter bar and a small summary.

**Top summary strip:**

Show 3–4 small cards with mock values:

- Open Incidents: “12”.
- Critical: “3”.
- Warnings: “9”.
- Most affected scrapers: “2” (e.g., “Amazon Products, Court Cases MX”).

**Filter bar (top):**

Include:

- Search input:
  - Placeholder: “Search by scraper, source, or issue type”.
- Dropdowns:
  - Severity: All / 🔴 Critical / 🟡 Warning.
  - Issue Type:
    - Repeated Failure
    - Stale Data
    - Volume Anomaly
    - Source Blocked
    - Duplicate Spike
    - Stale Technical Date
    - Data Quality Drop
    - Accuracy Drop
  - Component Type: All / Scraper / Source / Destination.
  - Environment: All / Testing / Production.
- Optional chip: “Only unresolved” (on by default).

**Incident row / card fields (for each incident):**

Each row is one incident.

Show at least these fields (mock values):

1. **Severity**
   - Badge:
     - `🔴 Critical` (red).
     - `🟡 Warning` (yellow).

2. **Issue Type**
   - Text: “Repeated Failure”, “Volume Anomaly”, “Data Quality Drop”, etc.

3. **Affected Component**
   - For example:
     - “Scraper: Amazon Products”.
     - “Source: amazon.com/products”.
     - “Destination: db_main.products”.

4. **Environment**
   - Badge: `🧪 Testing` or `✅ Production`.

5. **First Detected**
   - “2h ago”, “2025‑12‑01 10:30”.

6. **Last Seen / Updated**
   - “5m ago”, “30m ago”.

7. **Failure Count / Context**
   - “5 consecutive failed runs”.
   - Or “80% drop in volume vs baseline”.
   - Or “Duplicates 18% (threshold 5%)”.

8. **Business Impact (short)**
   - “No data for 4 hours”.
   - “Technical date not updating”.
   - “Data quality below 80%”.

9. **Status**
   - `Open`, `Snoozed`, `Resolved` (for mock, mostly `Open`).

10. **Actions**
    - Buttons/icons:
      - `Investigate` (go to Incident Detail).
      - `Snooze`.
      - `Mark Resolved`.
    - These are non-functional in mock.

**Visual feel:**

- Rows should quickly communicate:
  - Severity level.
  - Type of problem.
  - What it’s affecting.
  - How bad it is for the business.

---

### 2) Incident Detail Page

This page follows your **Click → Diagnose → Fix** flow for a single incident.

**Header:**

- Title: e.g., `Duplicate Spike on db_main.products`.
- Badges:
  - Severity: `🔴 Critical` / `🟡 Warning`.
  - Issue Type: `Duplicate Spike`, `Stale Technical Date`, etc.
  - Environment: `🧪 Testing` / `✅ Production`.
- Subtext:
  - “Affected: Scraper Amazon Products → Destination db_main.products”.
  - “First detected: 2025‑12‑01 10:30 · Last seen: 5m ago”.

---

#### Section A: STEP 1 – What Failed?

Panel clearly listing the **symptoms**.

Show a bullet list (mock data):

- `❌ Data Insertion Failed`
- `⚠️ Volume: 45 records (expected ~200)`
- `⚠️ Accuracy: 78% (threshold: 95% HTML)`
- `⚠️ Duplicates: 12 (26% of records)`
- `⚠️ Technical Date: Stale (last: 2024‑01‑10, expected daily)`
- `✅ HTTP Status: OK`
- `⚠️ Runtime: 8m (baseline 3m)`

Make this section:

- Visually grouped.
- Each line with an icon (❌/⚠️/✅), metric name, observed value, and expectation.

---

#### Section B: STEP 2 – Why It Failed (Root Cause)

Panel titled `Why it failed`.

Inside, show a **root cause explanation** block with mock text:

- Icon: 🔍
- Example text:

  > “Target site returned pagination errors after page 3.  
  > CSS selector '.product-card' found 0 matches.  
  > Likely site structure changed, causing low volume and stale technical dates.”

This is just static text in mock, but should look like an AI/analysis summary.

---

#### Section C: STEP 3 – Compare to Last Success

Panel titled `Compare to last successful run`.

Use a two-column comparison with mock data:

- Left: `Last Successful Run: 4 hours ago`
  - Records: 198
  - Accuracy: 96%
  - Duplicates: 0
  - Technical Date: 2024‑01‑14
  - Runtime: 2.8m
  - Errors: 0

- Right: `This Run (problematic)`
  - Records: 45
  - Accuracy: 78%
  - Duplicates: 12 (26%)
  - Technical Date: 2024‑01‑10
  - Runtime: 8m
  - Errors: 5

Below, show three action links/buttons (non-functional):

- `[View Diff]`
- `[View Logs]`
- `[View Sample Data]`

---

#### Section D: STEP 4 – Quick Actions

Panel titled `Quick actions`.

Show a vertical list of buttons (mock):

- `⚡ Re-run scraper now`
- `📜 View full error logs`
- `📣 Alert team via Slack`
- `⏸️ Disable scheduler`
- `🌐 View site in browser (with proxy)`
- `🧪 Demote to Testing` (only if environment is Production)

These are just buttons visually; they do nothing in mock.

---

#### Section E: STEP 5 – Historical Context

Panel titled `Historical context`.

Include:

1. **Last 10 Runs Overview**
   - A horizontal strip of icons:
     - `✅✅✅✅❌❌✅✅✅❌`
   - Under it:
     - “Success Rate: 70% (trending down)”.

2. **Common Recent Issues**
   - Short bullet list (mock):
     - “Pagination errors (3x)”.
     - “Timeout errors (2x)”.
     - “Accuracy drops (2x)”.

3. **Small timeline/chart placeholder**
   - “Volume per run (last 10 runs)” – placeholder chart box.
   - “Error count per run (last 10 runs)” – another small box.

---

### 3) Optional: Incident Metadata & Controls

You can include a small sidebar or bottom block with:

- Incident ID: `INC-2025-0012`.
- Owner: “Data Eng Team”.
- Status: `Open` with options to change to `Snoozed` or `Resolved`.
- Notification history (mock):
  - “Slack: #data-alerts · sent 2h ago”.
  - “Email: on-call@company.com · sent 1h ago”.

---

### General Design Guidelines

- Incidents Overview is your **alert list**:
  - Emphasize severity, type, and business impact.
- Incident Detail is your **investigation workspace**:
  - Follows the **STEP 1–5**:
    - What failed → Why → Compare → Quick actions → Historical context.
- Use mock incidents to cover different types:
  - Repeated Failure.
  - Stale Data.
  - Volume Anomaly.
  - Source Blocked.
  - Duplicate Spike.
  - Stale Technical Date.
  - Data Quality Drop.
  - Accuracy Drop.

---

You should now:

- Produce static mock UIs for:
  - `Incidents` overview page (table of active problems).
  - `Incident Detail` page (diagnose & fix flow).
- Use only static/mock data.
- This is purely presentational to demonstrate the future Incidents/Alerts UX.

VidhanSearchLook: now we can move to create same details prompt for rest of the pages -> next should be settings page ,  also user should know meaning of each setting they are chagning and easy to confgure 


GitHub Copilot: ## Prompt: Design Settings (Thresholds & Config) Mock UI

You are designing a **minimal, modern web UI** as a mock (no backend, only static data) for a section called **“Settings”** in a scraping observability platform (D360).

The Settings section is about **alert thresholds, environments, scraper defaults, and notifications**.  
Key requirement: for every setting, the **user should clearly understand what it means and how changing it affects the system**. Use short helper texts, examples, and sensible defaults.

Design **one main Settings UI**, with clearly separated sections:

1. **Alert Thresholds**  
2. **Environment Configuration (Testing vs Production)**  
3. **Scraper Defaults / Configuration**  
4. **Notification Settings**

Use only mock data and placeholders; the goal is clarity and education, not working code.

---

### General Layout

- Top of page:
  - Title: `Settings`.
  - Subtitle: “Configure thresholds, environments, and alerts for this project”.
  - Badge or label showing scope: e.g., `Project: My first project` (you can hint that some settings might be org-level in text).

- Content:
  - Organize settings into **collapsed/expandable sections**:
    - `Alert Thresholds`
    - `Environment`
    - `Scraper Defaults`
    - `Notifications`
  - For each setting:
    - Show:
      - Label.
      - Input control (number input, dropdown, toggle, etc.).
      - **One-line explanation in plain language**.
      - Optional “Example” line.

---

### Section 1: Alert Thresholds

Goal: user sets when incidents/alerts should fire. Each row: setting + explanation.

Include mock controls for:

1. **Stale Scraper Alert**
   - Control: number input + unit dropdown:
     - “No run in [ 6 ] [ hours ]”.
   - Description:
     - “If a scraper does not run for longer than this, we raise a ‘Stale Scraper’ incident.”
   - Example:
     - “Example: 6 hours = alert if scraper hasn’t run since 09:00.”

2. **Volume Drop Alert**
   - Control: number input:
     - “Alert if insert count < [ 70 ]% of average.”
   - Description:
     - “Compares each run’s records to the recent average. Alerts when volume is much lower.”
   - Example:
     - “Example: if average is 1,000 and we get 600 (60%), this triggers.”

3. **Error Rate Alert**
   - Control: number input:
     - “Alert if > [ 5 ]% of requests fail.”
   - Description:
     - “Based on HTTP and scraper errors during a run.”
   - Example:
     - “Example: 50 errors out of 800 requests (6.25%) would trigger.”

4. **Slow Run Alert**
   - Control: number input:
     - “Alert if runtime > [ 2 ]x normal baseline.”
   - Description:
     - “Baseline is the usual average duration for that scraper.”
   - Example:
     - “Example: baseline 3m → alert if run takes > 6m.”

5. **Duplicate Threshold**
   - Control: number input:
     - “Alert if > [ 5 ]% duplicates in a run.”
   - Description:
     - “Duplicates are records sharing the same key (e.g., ID, URL).”
   - Example:
     - “Example: 15 duplicates out of 100 records → 15%.”

6. **Technical Date Staleness**
   - Control: number input + unit:
     - “Alert if technical date not updated in [ 2 ] [ days ].”
   - Description:
     - “Technical date is the date inside the data (e.g., court date, publish date).”
   - Example:
     - “Example: if latest record’s date is older than 2 days, we alert.”

7. **Data Quality Minimum**
   - Control: number input:
     - “Alert if Data Quality < [ 95 ]%.”
   - Description:
     - “Data Quality = % of records where all required fields are filled.”
   - Example:
     - “Example: if only 90% of records contain mandatory fields, we trigger an incident.”

8. **Accuracy Thresholds**
   - Separated by source type:
     - PDF sources: “Alert if Accuracy < [ 85 ]%.”
     - HTML sources: “Alert if Accuracy < [ 95 ]%.”
   - Description:
     - “Accuracy is how often scraped data matches the source (checked on samples).”
   - Example:
     - “Example: for HTML pages, less than 95% correct values triggers ‘Accuracy Drop’.”

Optional hint (read‑only text block):

- “These settings might have defaults defined at organization level; project admins can adjust within allowed ranges.”

---

### Section 2: Environment Configuration (Testing vs Production)

Goal: explain differences and let user tune run frequency and review depth.

Subheading: `Environment rules (Testing vs Production)`

1. **Testing Run Frequency**
   - Control: cron-like or simple interval:
     - “Run Testing scrapers every [ 2 ] [ hours ].”
   - Description:
     - “Shorter intervals help you catch issues quickly while configuring.”

2. **Production Run Frequency**
   - Control: interval:
     - “Run Production scrapers every [ 6 ] [ hours ].”
   - Description:
     - “Typical schedule for stable scrapers in production.”

3. **Testing Sample Review**
   - Control: dropdown:
     - “Testing sample review: [ 100% of records ]”.
     - Other options: 50%, custom.
   - Description:
     - “In Testing, you usually want to manually spot‑check all or most records.”

4. **Production Sample Review**
   - Control: dropdown with pre‑defined options:
     - “[ 5% @ 95% confidence ]” or “[ 8% @ 99% confidence ]”.
   - Description:
     - “In Production, we validate a smaller random sample but with statistical guarantees.”
   - Example:
     - “Example: 5% @ 95% CL means: we check 5% of records; if no issues, we’re 95% confident data is OK.”

Include an **info box** explaining Testing vs Production in plain language:

- “Testing = more frequent, more manual review, safe to experiment.”  
- “Production = normal frequency, samples instead of full review, stricter incident alerts.”

---

### Section 3: Scraper Defaults / Configuration

These are default values for new scrapers in this project (can be overridden per scraper).

Subheading: `Scraper defaults`

1. **Default Owner Contact**
   - Control: input + dropdown:
     - Text input for name/label.
     - Dropdown for team/user (mock).
   - Description:
     - “The person or team responsible for this scraper. Used in incidents and alerts.”

2. **Expected Records Per Run**
   - Control:
     - “Expected min: [ 100 ] records.”
     - “Expected max: [ 500 ] records.”
   - Description:
     - “We use this range to detect volume anomalies.”
   - Example:
     - “Example: if a run inserts 20 records, that’s far below the minimum (100).”

3. **Required Fields (for Data Quality)**
   - Control:
     - List of field names with checkboxes (mock):
       - `_id`, `actor`, `demandado`, `expediente`, `fecha`, `juzgado`, etc.
   - Description:
     - “We consider a record ‘complete’ only if all required fields are present and non‑empty.”
   - Example:
     - “If 90 out of 100 records have all required fields, Data Quality = 90%.”

4. **Default Environment for New Scrapers**
   - Control: radio buttons:
     - `🧪 Testing` (default).
     - `✅ Production`.
   - Description:
     - “New scrapers usually start in Testing.”

5. **Promotion Criteria (Testing → Production)**
   - Controls (group of inputs):
     - “Minimum days in Testing: [ 7 ] days.”
     - “Minimum Success Rate: [ 95 ]% (last X runs).”
     - “Minimum Data Quality: [ 95 ]%.”
   - Description:
     - “These are the conditions we recommend before promoting a scraper to Production.”
   - Example:
     - “Example: at least 7 days in Testing and 10 clean runs with SR ≥ 95%.”

---

### Section 4: Notification Settings

Goal: control **where** and **how often** alerts go.

Subheading: `Notifications`

1. **Slack Channel**
   - Control:
     - Input: “Slack Webhook URL” (mock string).
     - Input: “Channel name or label” (e.g., `#data-alerts`).
   - Description:
     - “Where D360 sends real‑time alerts in Slack (Critical and important Warnings).”
   - Example:
     - “Example: send Critical and high‑priority incidents to #data-alerts.”

2. **Email Recipients**
   - Control:
     - Multi-email input or tag list (mock).
     - Option toggles:
       - “Send: Critical only / Critical + Warnings / All alerts”.
   - Description:
     - “Who receives incident notifications by email, and for which severity levels.”

3. **Alert Frequency**
   - Control: radio buttons:
     - `Immediate` – “Send each alert as soon as it happens.”
     - `Hourly Digest` – “Group alerts from the last hour into a single email/message.”
     - `Daily Summary` – “One summary per day with all incidents.”
   - Description:
     - “Controls how noisy alerts are. You can be more aggressive in Testing, more summarized in Production.”

4. **Notification Rules by Environment (optional)**

Simple mock table:

- Row: Testing
  - Channels: Slack: On, Email: On.
- Row: Production
  - Channels: Slack: On, Email: On.
- Hint:
  - “In Testing, you might accept more frequent alerts; in Production, you may want only high‑severity ones.”

---

### UX Clarity Requirements

For **every** setting:

- Show:
  - A concise label.
  - Friendlier **description** right under it explaining:
    - What this controls.
    - When it triggers.
  - Optional **example** line: “Example: …”.
- Group settings logically.
- Use simple language:
  - Avoid pure technical jargon.
  - Explain things like “technical date”, “data quality”, “duplicates”, “accuracy”.

---

You should now:

- Produce a static mock `Settings` page with:
  - Sections: Alert Thresholds, Environment, Scraper Defaults, Notifications.
  - For each setting: label + control + explanation + example.
- Use only static/mock values.
- No backend or real saving; this is purely to demonstrate how easy and clear configuration will be for users.

VidhanSearchLook: now we can move to create same details prompt for rest of the pages -> next should our final and most important page that is dashboard page 
see man now you know about each things that we have to show to user 
so in the prompt please user the best tabel (can be tab in table where we can chagne the table for differnt purpose ) , best graph and chart for best presentation of usefull data that we already calcualte in all other pages 


GitHub Copilot: ## Prompt: Design Dashboard (Global Health) Mock UI

You are designing a **minimal, modern web UI** as a mock (no backend, only static data) for the main **“Dashboard”** of a scraping observability platform (D360).

This is the **home page**. It pulls together insights from:

- Scrapers (status, success, data quality, accuracy, runs).
- Dataflow / Destinations (volumes, duplicates, technical date, storage).
- Sources (health, blocked, structure changes).
- Jobs (recent runs).
- Incidents (active problems).
- Settings/thresholds (only as context, not editable here).

Design **one Dashboard UI** with:

1. **Top-level summary cards**.  
2. **A main “Scraper Health” area** with an advanced table and tabs.  
3. **Charts/graphs for trends and anomalies.**  
4. **Panels for Incidents and Destinations/Sources highlights.**

Use only static data and placeholders. Aim for **practical, insight-dense presentation**.

---

### 1) Top Summary Strip

At the very top, show 4–6 summary cards with mock numbers:

1. **Scrapers**
   - “24 scrapers · 18 Healthy · 4 Warning · 2 Failing”.
2. **Runs (24h)**
   - “312 runs · 92% Success Rate”.
3. **Records (24h)**
   - “485,210 records inserted · +12% vs yesterday”.
4. **Incidents**
   - “3 Critical · 7 Warning”.
5. **Data Quality**
   - “Avg Data Quality: 96%”.
6. **Accuracy**
   - “Avg Accuracy: 93% (HTML) / 88% (PDF)”.

Each card:

- Title.
- Big number.
- Small subtitle with trend (↑ or ↓).

---

### 2) Main Scraper Health Area (Table with Tabs)

This is the core: a **Scraper table with tabs** to change the focus.

#### Layout:

- Section title: `Scraper Health`.
- Below title: tabs:

  - `Overview`
  - `Data Quality`
  - `Reliability`
  - `Performance`

Each tab reuses **the same list of scrapers**, but shows different columns/metrics.

##### Common columns (always shown):

- Scraper Name.
- Environment (Testing / Production).
- Status (Success / Failed / Idle / Unknown).
- Last Run (time ago).
- Next Run.

Then per-tab:

---

**Tab: Overview**

Focus: high-level health, like the per-scraper card from your doc.

Columns:

- Last Run Records.
- Success Rate (24h).
- Data Quality (last run).
- Accuracy (last run).
- Owner.

This tab should feel like a “compressed collection of scraper cards”.

---

**Tab: Data Quality**

Focus: field completeness & data issues.

Columns:

- Data Quality (last run).
- Data Quality (avg last 10 runs).
- Required Fields count (e.g., “12 fields”).
- Fields frequently missing (short text like `materia, acuerdos`).
- Duplicates % (last run).
- Technical Date freshness (e.g., “OK” / “Stale 3d”).

---

**Tab: Reliability**

Focus: failures, incidents, and SR over runs.

Columns:

- Success Rate (last 10 runs).
- Failures (last 10 runs) (e.g., “3/10 failed”).
- Open Incidents count related to this scraper.
- Stale Scraper risk (e.g., “Last run 12h ago, threshold 6h”).
- Error Rate (last run) in %.

---

**Tab: Performance**

Focus: runtime and response times.

Columns:

- Avg Duration (last 10 runs).
- Last Run Duration (and diff vs baseline).
- Avg Response Time (ms).
- Max Response Time (ms).
- Avg Requests per Run.

---

**Interactions (mock only):**

- Clicking scraper name → Scraper Detail page.
- Filters above table (optional):
  - Status, Environment, Owner, Project.

---

### 3) Charts & Graphs – Trends & Anomalies

On the right side (or in a separate row), add visual trend panels.

1. **Runs & Success Rate Over Time**
   - Line chart with 2 series:
     - `Runs per hour` (bars or line).
     - `Success Rate` (line).
   - X-axis: last 24h (or last 7 days).
   - Highlights:
     - Show a small marker/icon where incidents spiked.

2. **Records Volume by Destination (Top N)**
   - Horizontal bar chart:
     - Y-axis: destination names (e.g., `db_main.products`, `db_main.orders`, `s3://archive/cases`).
     - X-axis: records inserted in last 24h.
   - Color bars by status (Healthy/Warning/Critical).

3. **Data Quality & Accuracy Distribution**
   - Simple dual donut or two side-by-side donut charts:
     - Data Quality:
       - > 95%, 90–95%, < 90%.
     - Accuracy:
       - Meeting thresholds vs below thresholds.
   - Use these to show how many scrapers are “clean” vs “needing attention”.

All charts can be just **labeled boxes with legends** for the mock.

---

### 4) Incidents Panel

Section: `Active Incidents` (summarized).

**Layout:**

- A small table or list with 4–6 top incidents:

Columns:

- Severity (icon).
- Issue Type.
- Affected Component (Scraper/Source/Destination).
- Business Impact (short text).
- First Detected (time).
- `Investigate` link.

Examples:

- `🔴 Repeated Failure · Scraper: Court Cases MX · No data for 4 hours · First seen 2h ago`.
- `🟡 Volume Anomaly · Destination: db_main.orders · 70% drop vs baseline · First seen 30m ago`.

This panel is like a teaser; the full view lives in the Incidents page.

---

### 5) Destinations & Sources Highlights

Two side-by-side mini-panels:

#### A. `Destinations at Risk`

Table with 3–5 rows:

Columns:

- Destination Name.
- Issue (e.g., “Duplicates 12%”, “Technical date stale 5d”).
- Data Quality.
- Last Insert Time.

Use color to show risk (e.g., red for Duplicates high, orange for staleness).

#### B. `Sources at Risk`

Table with 3–5 rows:

Columns:

- Source (domain or short name).
- Status (`Blocked`, `Structure Changed`, `Slow`).
- Last HTTP Status (e.g., `403`, `500`).
- Coverage Rate.

Both panels link (mock) to full Dataflow and Sources pages.

---

### 6) Recent Runs Snapshot

Small strip or panel: `Recent Runs`.

- A compact list of the **last 5 runs** overall:

Columns:

- Run ID.
- Scraper.
- Result.
- Duration.
- Records.
- `View` link.

This is a quick operational sanity check.

---

### 7) Optional: Testing vs Production Summary

Small stacked bar or two cards:

- `Testing`:
  - “10 scrapers · 60 runs (24h) · Avg SR 88% · 2 incidents”.
- `Production`:
  - “14 scrapers · 252 runs (24h) · Avg SR 95% · 3 incidents”.

Emphasize:

- Testing = where experiments happen.
- Production = where business is impacted most.

---

### General Design Guidelines

- Dashboard = **one glance**:
  - Whether things are **OK**.
  - Where the **biggest problems** are.
  - What to **click next** (Scraper, Incident, Destination, Source).
- Use **consistent metrics** that you already defined:
  - Last Run Records, SR (24h / last X runs), Data Quality, Accuracy, Duplicates, Technical Date, Volume, Error Rate.
- Use **tabs inside the Scraper table** to avoid a crazy-wide table while still exposing different angles.
- For mock:
  - Fill with a mix of:
    - Mostly healthy scrapers.
    - A few with low Data Quality / Accuracy.
    - A few destinations/sources “at risk”.
    - Several incidents.

---

You should now:

- Produce a static mock `Dashboard` page with:
  - Top summary strip.
  - Scraper Health table with tabs (Overview, Data Quality, Reliability, Performance).
  - Trend charts (runs/success, volume by destination, quality/accuracy distribution).
  - Panels for Active Incidents, Destinations at Risk, Sources at Risk, Recent Runs.
- Use only static/mock values.
- No backend or real API; this is purely presentational to demonstrate the future global-health UX of D360.