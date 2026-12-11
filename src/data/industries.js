/* The industries on /case-studies: each has its own page with a film, the
   promise, four before → after outcomes, how we get there and the agents
   we build. All value, no portfolio. */
import { filmFor } from "./services.js"; // with extension: scripts/routes.mjs loads this in Node

export const INDUSTRIES = [
  {
    slug: "healthcare",
    short: "Healthcare",
    title: "Healthcare automation & agents",
    copy: "AI agents for clinics and hospitals that book appointments, send reminders, take intake and chase insurance paperwork, with staff signing off.",
    tags: ["Claude", "Voice AI", "WhatsApp", "n8n", "EHR", "Privacy"],
    includes: [
      "Appointment booking and reminder agents",
      "Patient intake forms that file themselves",
      "Insurance, credentialing and claims follow-up",
      "Front-desk FAQ and triage assistant",
      "Patient sites with the hotline one tap away",
      "Staff sign-off, audit logs and data controls",
    ],
    niches: ["Clinics", "Hospitals & ER", "Dental", "Diagnostics labs", "Physiotherapy", "Credentialing & billing"],
    film: filmFor("healthcare"),
    promise: "Answer every patient, fill every slot, and give your staff their hours back.",
    outcomes: [
      { from: "Missed calls", to: "Every call answered, day and night" },
      { from: "Re-typed forms", to: "Intake filled in before the patient arrives" },
      { from: "Empty slots", to: "Reminders and a waitlist that refill them" },
      { from: "Claims chasing", to: "Every claim tracked to payment" },
    ],
    agents: [
      { name: "Clinic receptionist", does: "Answers patient calls and WhatsApp messages, books, moves and cancels appointments around the clock.", plugsInto: ["Phone line", "WhatsApp", "Clinic calendar"] },
      { name: "Patient intake agent", does: "Collects history, insurance and consent before the visit and fills your system, so nobody re-types forms.", plugsInto: ["Forms", "EHR / clinic software", "WhatsApp"] },
      { name: "Appointment reminders", does: "Confirms each appointment on WhatsApp, reschedules on request and fills cancelled slots from the waitlist.", plugsInto: ["WhatsApp API", "Clinic calendar"] },
      { name: "Claims & credentialing helper", does: "Tracks every claim and credentialing step, chases what's missing and tells staff what needs them.", plugsInto: ["Billing system", "Email", "Dashboards"] },
      { name: "Reports follow-up", does: "Lets patients know when results are ready and books the follow-up visit in the same message.", plugsInto: ["Lab system", "WhatsApp", "Clinic calendar"] },
    ],
  },
  {
    slug: "real-estate",
    short: "Real estate",
    title: "Real estate automation & agents",
    // The live voice agent demo (a fictional agency); shown as "Try the live demo".
    demo: "https://voice.velyxlabs.in/",
    copy: "Agents that answer every portal and ad lead in minutes, qualify buyers, book site visits and keep the CRM current, plus statements and reports that build themselves.",
    tags: ["Claude", "WhatsApp", "CRM", "Voice AI", "n8n", "Dashboards"],
    includes: [
      "Instant lead replies from portals, ads and WhatsApp",
      "Buyer qualification and site-visit booking",
      "Follow-up sequences until a lead converts or opts out",
      "Listing, brochure and project-site content",
      "Owner statements and portfolio reports",
      "CRM sync and a pipeline dashboard",
    ],
    niches: ["Developers", "Brokerages", "Property managers", "Rentals", "Commercial", "Proptech"],
    film: filmFor("real-estate"),
    promise: "Reply to every lead in minutes, book more site visits, and close more of them.",
    outcomes: [
      { from: "Leads waiting hours", to: "A reply within minutes, at any hour" },
      { from: "Unqualified visits", to: "Buyers qualified before your team calls" },
      { from: "Follow-ups that stop", to: "Follow-ups that run until they buy or opt out" },
      { from: "Hand-built reports", to: "Statements and pipeline reports that build themselves" },
    ],
    agents: [
      { name: "Lead qualifier", does: "Replies to portal, ad and WhatsApp leads in minutes, asks budget, location and timeline, and scores each buyer.", plugsInto: ["Property portals", "Meta ads", "WhatsApp", "CRM"] },
      { name: "Site-visit booking agent", does: "Offers visit slots that fit the sales team's calendar, confirms on WhatsApp and sends the location pin.", plugsInto: ["WhatsApp API", "Calendar", "Maps"] },
      { name: "Listing enquiry agent", does: "Answers questions about price, size, amenities and availability from your inventory, at any hour.", plugsInto: ["Inventory sheet", "WhatsApp", "Website"] },
      { name: "CRM follow-up agent", does: "Keeps every lead moving with timed follow-ups until they book, buy or opt out, and logs it all in the CRM.", plugsInto: ["CRM", "WhatsApp", "Email"] },
      { name: "New-lead voice caller", does: "Calls fresh leads within minutes in a natural voice, qualifies them and books the visit.", plugsInto: ["Phone line", "CRM", "Calendar"] },
    ],
  },
  {
    slug: "automobile",
    short: "Automobile",
    title: "Automobile automation & agents",
    copy: "Agentic systems for dealerships and workshops: service bookings, live job tracking, estimate approvals, parts chasing and an AI inbox that answers customers first.",
    tags: ["Claude", "WhatsApp", "DMS", "Dashboards", "Forecasting", "Voice AI"],
    includes: [
      "Service booking and reminder agents",
      "Live job tracking and promised-time alerts",
      "Estimate and repair approvals by WhatsApp",
      "Parts follow-up and waiting-car alerts",
      "AI-first customer inbox with advisor takeover",
      "Workshop dashboards and demand forecasting",
    ],
    niches: ["Dealerships", "Service centres", "Independent workshops", "Used-car dealers", "Fleet operators", "EV & charging"],
    film: filmFor("automobile"),
    promise: "Fill the workshop, approve repairs faster, and deliver every car on time.",
    outcomes: [
      { from: "Bookings lost on the phone", to: "Bookings taken on call, WhatsApp and web" },
      { from: "Customers calling for status", to: "Updates sent at every stage, automatically" },
      { from: "Cars waiting on approval", to: "Repairs approved in one tap" },
      { from: "Parts delays found late", to: "Advisors alerted the moment a part slips" },
    ],
    agents: [
      { name: "Service booking agent", does: "Books services by phone, WhatsApp or website, picks the slot and sends reminders before the visit.", plugsInto: ["Phone line", "WhatsApp", "DMS"] },
      { name: "Repair-approval agent", does: "Sends the estimate with photos on WhatsApp and records the customer's approval in one tap.", plugsInto: ["WhatsApp API", "DMS", "Payments"] },
      { name: "Status & parts updates", does: "Tells customers where their car is at each stage and alerts advisors when a part is late.", plugsInto: ["DMS", "WhatsApp", "Parts system"] },
      { name: "Workshop insights agent", does: "Turns the day's jobs into a live dashboard and a morning summary of what's at risk.", plugsInto: ["DMS", "Dashboards", "Email"] },
      { name: "Feedback caller", does: "Calls or messages after delivery, collects a rating and flags unhappy customers to the manager.", plugsInto: ["Phone line", "WhatsApp", "CRM"] },
    ],
  },
];
