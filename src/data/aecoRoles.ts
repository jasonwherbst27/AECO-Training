export type RoleCategory =
  | 'leadership-pm'
  | 'design-technical'
  | 'construction-admin'
  | 'external-partners';

export type AecoPhaseCode = 'PD' | 'SD' | 'DD' | 'CD' | 'BN' | 'CA' | 'OP';

export interface PhaseEngagement {
  phase: AecoPhaseCode;
  intensity: 0 | 1 | 2 | 3; // 0 = Minimal, 1 = Support, 2 = Active, 3 = Lead
  focus: string;
}

export interface RoleTrainingModule {
  id: string;
  title: string;
  durationMinutes: number;
  summary: string;
  keyTakeaways: string[];
  checklist: string[];
  standardReferences: string[];
}

export interface RoleScenario {
  id: string;
  roleId: string;
  roleTitle: string;
  phase: AecoPhaseCode;
  situation: string;
  question: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    rationale: string;
  }[];
}

export interface AecoRole {
  id: string;
  code: string;
  title: string;
  category: RoleCategory;
  categoryLabel: string;
  firmSide: 'Internal Firm Role' | 'External AECO Partner';
  headline: string;
  overview: string;
  estimatedMinutes: number;
  primaryPhases: AecoPhaseCode[];
  keyArtifacts: string[];
  owns: string[];
  doesNotOwn: string[];
  phaseEngagement: PhaseEngagement[];
  modules: RoleTrainingModule[];
  scenarios: RoleScenario[];
}

export const AECO_PHASES: { code: AecoPhaseCode; name: string; shortName: string; summary: string }[] = [
  { code: 'PD', name: 'Pre-Design & Programming', shortName: 'Pre-Design', summary: 'Feasibility, zoning, Owner Project Requirements (OPR), and site analysis.' },
  { code: 'SD', name: 'Schematic Design', shortName: 'Schematic', summary: 'Spatial diagrams, massing, conceptual systems, and preliminary cost alignment.' },
  { code: 'DD', name: 'Design Development', shortName: 'Design Dev', summary: 'System integration, structural/MEP sizing, material selections, and outline specs.' },
  { code: 'CD', name: 'Construction Documents', shortName: 'Const. Docs', summary: 'Permittable drawings, CSI MasterFormat Project Manual, and final QA/QC.' },
  { code: 'BN', name: 'Bidding & Negotiation', shortName: 'Bidding', summary: 'Addenda, bidder questions, substitution evaluation, and GMP/bid leveling.' },
  { code: 'CA', name: 'Construction Administration', shortName: 'Const. Admin', summary: 'Field observation, RFIs, submittals, change management, and pay certification.' },
  { code: 'OP', name: 'Commissioning & Operations', shortName: 'Operations', summary: 'Functional testing, O&M manuals, COBie/as-built handover, and post-occupancy.' },
];

export const ROLE_CATEGORIES: { id: 'all' | RoleCategory; label: string }[] = [
  { id: 'all', label: 'All Roles' },
  { id: 'leadership-pm', label: 'Leadership & PM' },
  { id: 'design-technical', label: 'Design & Technical' },
  { id: 'construction-admin', label: 'Construction Admin' },
  { id: 'external-partners', label: 'External AECO Partners' },
];

export const AECO_ROLES: AecoRole[] = [
  {
    id: 'project-manager',
    code: 'PM',
    title: 'Project Manager',
    category: 'leadership-pm',
    categoryLabel: 'Leadership & PM',
    firmSide: 'Internal Firm Role',
    headline: 'Manages scope, schedule, fee health, consultant coordination, and client communication across each phase.',
    overview:
      'The Project Manager runs daily execution for the architecture team and its sub-consultants. Working from the Owner-Architect Agreement, the PM turns client goals into a realistic work plan, flags scope creep early, and keeps every discipline on schedule through closeout.',
    estimatedMinutes: 45,
    primaryPhases: ['PD', 'SD', 'DD', 'CD', 'BN', 'CA'],
    keyArtifacts: [
      'Project Work Plan & Responsibility Matrix',
      'AIA B101 / Owner-Architect Agreement Summary',
      'Master Milestone Schedule & Deliverable Log',
      'Consultant Agreements (AIA C401) & Fee Burn Tracker',
      'Additional Service Requests (ASR) & Meeting Minutes',
    ],
    owns: [
      'Scope, schedule, and internal labor budget tracking across all design and CA phases',
      'Prime-to-consultant coordination, invoicing verification, and deliverable alignment',
      'Formal client communication, milestone sign-offs, and Additional Service Proposals',
      'Risk identification, staffing forecasts, and transition handoffs between studio and CA',
    ],
    doesNotOwn: [
      'Directing contractor labor, site safety programs, or construction sequencing',
      'Stamping technical engineering calculations owned by Structural or MEP consultants',
      'Unilaterally waiving contract fees or modifying legal indemnity language without Principal sign-off',
    ],
    phaseEngagement: [
      { phase: 'PD', intensity: 3, focus: 'Draft work plan, align fee & schedule, execute consultant agreements.' },
      { phase: 'SD', intensity: 3, focus: 'Lead client meetings, track design schedule, secure written SD sign-off.' },
      { phase: 'DD', intensity: 3, focus: 'Manage cost estimate reconciliation and interdisciplinary coordination milestones.' },
      { phase: 'CD', intensity: 3, focus: 'Enforce QA/QC gate reviews, AHJ permit tracking, and deliverable readiness.' },
      { phase: 'BN', intensity: 2, focus: 'Coordinate addendum issuance, bid analysis, and owner award support.' },
      { phase: 'CA', intensity: 2, focus: 'Monitor CA fee burn, review Owner Change Orders, support high-risk escalations.' },
      { phase: 'OP', intensity: 1, focus: 'Finalize closeout deliverables, lessons-learned debrief, and 11-month walkthrough.' },
    ],
    modules: [
      {
        id: 'pm-1',
        title: '01. Contractual Scope, Fee Architecture & Work Planning',
        durationMinutes: 12,
        summary:
          'Translate the Owner-Architect Agreement into an actionable studio Work Plan before the first line is drawn.',
        keyTakeaways: [
          'Break total architectural fee into phase allocations (typically SD 15%, DD 20%, CD 40%, BN 5%, CA 20%) minus profit target and contingency.',
          'Define explicit deliverable checklists for every phase milestone so the client and team share one definition of "complete."',
          'Establish consultant scope boundaries in writing via AIA C401 (or equivalent) before authorizing engineering work.',
        ],
        checklist: [
          'Confirm executed Owner-Architect Agreement and verify insurance/indemnity requirements',
          'Distribute a 1-page Scope & Exclusions Brief to every studio team member',
          'Map earned-value burn milestones against scheduled client review dates',
          'Secure written phase sign-off before advancing studio labor into the next phase',
        ],
        standardReferences: ['AIA B101', 'AIA C401', 'Project Work Plan'],
      },
      {
        id: 'pm-2',
        title: '02. Consultant Coordination & Schedule Control',
        durationMinutes: 12,
        summary:
          'Run disciplined multi-discipline coordination cadences so structural, MEPFP, civil, and specialty models converge cleanly.',
        keyTakeaways: [
          'Lock a backward-planned milestone schedule from permit/GMP dates, reserving explicit buffer days for internal QA/QC.',
          'Hold recurring discipline coordination meetings with action-item owners and firm due dates, never open-ended discussions.',
          'Require synchronized background freezes (model locks) prior to major cost estimating and milestone submissions.',
        ],
        checklist: [
          'Publish master deliverable calendar with model-freeze dates 2 weeks ahead of every issue',
          'Track consultant deliverable completeness prior to approving monthly sub-consultant invoices',
          'Document every client-driven delay in writing with its exact schedule impact',
        ],
        standardReferences: ['BIM Execution Plan', 'Consultant Responsibility Matrix'],
      },
      {
        id: 'pm-3',
        title: '03. Scope Creep, Additional Services & Client Risk',
        durationMinutes: 11,
        summary:
          'Protect studio profitability and schedule integrity by identifying out-of-scope requests early and issuing timely ASRs.',
        keyTakeaways: [
          'Under standard AECO contracts, performing additional services without prior written owner authorization forfeits compensation rights.',
          'Distinguish normal design refinement (Basic Services) from redesign after phase approval, program expansion, or accelerated phasing (Additional Services).',
          'Present Additional Service Requests objectively with clear options: scope adjustment, schedule impact, and fee adjustment.',
        ],
        checklist: [
          'Audit every client meeting minutes log for unbudgeted program or schedule shifts',
          'Notify the Owner in writing before incurring labor on out-of-scope redesigns',
          'Maintain a live Decision Log linking Owner approvals to dates and cost impacts',
        ],
        standardReferences: ['AIA B101 Article 4', 'Decision Log', 'ASR Protocol'],
      },
      {
        id: 'pm-4',
        title: '04. Studio-to-CA Handoff & Construction Oversight',
        durationMinutes: 10,
        summary:
          'Bridge the gap between Construction Documents and Construction Administration so critical design intent survives field execution.',
        keyTakeaways: [
          'Conduct a formal Pre-CA Handoff Workshop bringing PM, PA, Design Architect, and CA together to review high-risk details and delegated designs.',
          'Monitor RFI volume and submittal turnaround metrics during CA to spot contractor coordination failures early.',
          'Align with the CA lead on change order merit evaluations and Owner budget contingency health.',
        ],
        checklist: [
          'Deliver an organized Conformed Set and Submittal Register prior to construction mobilization',
          'Brief the CA lead on all value-engineering alternates accepted during bidding',
          'Review CA labor burn monthly against actual construction duration (flagging GC schedule extensions)',
        ],
        standardReferences: ['Conformed Set', 'CA Handoff Checklist', 'AIA A201'],
      },
      {
        id: 'pm-5',
        title: '05. Firm Financial Health: Utilization, Multiplier & Earned Value',
        durationMinutes: 12,
        summary:
          'Read the studio financial metrics that keep a design practice profitable across multi-year projects.',
        keyTakeaways: [
          'Utilization rate measures billable hours divided by total available hours; healthy production staff typically target 75% to 85%, while principals and PMs run lower due to business development and firm operations.',
          'Net multiplier equals net operating revenue divided by direct labor cost. Tracking project-level effective multiplier catches fee erosion early while there is still time to adjust staffing or request an Additional Service.',
          'Compare Earned Value (percent of drawing/deliverable work physically complete) against Fee Burn (percent of fee spent) every two weeks. Spending 60% of the CD fee when drawings are only 35% complete signals a looming write-off.',
        ],
        checklist: [
          'Audit Work-in-Progress (WIP) and unbilled hours monthly before invoicing so over-budget phases do not hide on the books',
          'Reconcile Earned Value against Fee Burn by discipline at every 25%, 50%, and 75% milestone',
          'Review Aged Accounts Receivable (AR) past 60 days with accounting and follow up with the Owner before the next deliverable release',
        ],
        standardReferences: ['AIA Practice Management', 'Earned Value (EV)', 'Net Multiplier / WIP'],
      },
    ],
    scenarios: [
      {
        id: 'scen-pm-1',
        roleId: 'project-manager',
        roleTitle: 'Project Manager',
        phase: 'CD',
        situation:
          'At 75% Construction Documents, six weeks after written DD approval, the Owner requests replacing a central stair with a two-story open atrium and relocating the main mechanical shaft.',
        question: 'What is the proper first sequence of actions for the Project Manager?',
        options: [
          {
            id: 'a',
            label: 'Direct the Project Architect and MEP consultant to start redesigning immediately to keep the client happy.',
            isCorrect: false,
            rationale:
              'Starting major out-of-scope redesign without written authorization risks uncompensated labor, invalidates permit timelines, and violates AIA B101 notice rules.',
          },
          {
            id: 'b',
            label: 'Pause the affected area, document the request as a potential Additional Service, gather consultant fee/schedule impacts, and obtain written Owner authorization before executing redesign.',
            isCorrect: true,
            rationale:
              'Correct. Under standard Owner-Architect agreements, major redesign after phase approval requires written notice of fee, schedule, and construction cost impacts plus written Owner sign-off prior to proceeding.',
          },
          {
            id: 'c',
            label: 'Refuse the change outright because DD has already been signed off.',
            isCorrect: false,
            rationale:
              'Owners have the right to request program modifications; the PM’s role is to quantify impacts and structure an Additional Service Agreement rather than flatly refusing.',
          },
        ],
      },
      {
        id: 'scen-pm-2',
        roleId: 'project-manager',
        roleTitle: 'Project Manager',
        phase: 'CD',
        situation:
          'Halfway through Construction Documents, your accounting report shows the studio has burned 68% of the CD phase fee, yet the Project Architect estimates the sheet set is only 45% complete because the team has been re-studying lobby ceiling options.',
        question: 'What is the strongest financial and project management response?',
        options: [
          {
            id: 'a',
            label: 'Wait until the 90% CD check set to see if the team catches up and write off any overage at the end of the phase.',
            isCorrect: false,
            rationale:
              'Ignoring a 23-point gap between fee burn and earned value guarantees a large WIP write-off and late-phase overtime crunch.',
          },
          {
            id: 'b',
            label: 'Freeze optional lobby redesign immediately, check whether the extra studies were Owner-requested Additional Services, rebalance staffing to lower-rate production staff for routine sheets, and tighten weekly earned-value tracking.',
            isCorrect: true,
            rationale:
              'Correct. Catching fee burn versus earned value mid-phase lets the PM stop scope creep, bill legitimate Additional Services, and adjust team mix before the budget collapses.',
          },
          {
            id: 'c',
            label: 'Tell staff to charge extra lobby hours to general studio overhead so the project multiplier looks better.',
            isCorrect: false,
            rationale:
              'Hiding project labor in overhead falsifies project cost history, masks real fee loss, and damages firm-wide utilization tracking.',
          },
        ],
      },
    ],
  },
  {
    id: 'construction-administrator',
    code: 'CA',
    title: 'Construction Administrator',
    category: 'construction-admin',
    categoryLabel: 'Construction Admin',
    firmSide: 'Internal Firm Role',
    headline: 'Field interpreter of the Contract Documents, managing RFIs, submittals, site observation, pay applications, and closeout.',
    overview:
      'The Construction Administrator represents the architecture firm during active construction. Under AIA A201 General Conditions, the CA interprets design intent, manages field documentation, observes work for general conformance, certifies Contractor Applications for Payment, and keeps the firm clear of contractor means, methods, and jobsite safety liability.',
    estimatedMinutes: 50,
    primaryPhases: ['BN', 'CA', 'OP'],
    keyArtifacts: [
      'Field Observation Reports & Photo Logs',
      'RFI Log & Formal Written Responses',
      'Submittal Register & Action Stamps',
      'Architect’s Supplemental Instructions (ASI) & Proposal Requests (PR)',
      'AIA G702/G703 Pay Applications & G704 Substantial Completion',
    ],
    owns: [
      'Managing RFI triage, routing to technical disciplines, and issuing timely formal responses',
      'Reviewing shop drawings and product data for conformance with design intent',
      'Conducting periodic site observations and issuing objective Field Observation Reports',
      'Attending OAC meetings, certifying Pay Applications, and administering Punch List & Substantial Completion',
    ],
    doesNotOwn: [
      'Supervising construction workers, dictating means/methods, or directing jobsite safety',
      'Stopping construction work on site (only the Owner holds contractual authority to stop work)',
      'Approving contractor cost proposals or signing Change Orders on behalf of the Owner',
    ],
    phaseEngagement: [
      { phase: 'PD', intensity: 0, focus: 'Not actively engaged.' },
      { phase: 'SD', intensity: 0, focus: 'Optional constructability check on complex sites.' },
      { phase: 'DD', intensity: 1, focus: 'Review Division 01 general requirements and phasing assumptions.' },
      { phase: 'CD', intensity: 2, focus: 'Conduct constructability & Division 01/submittal QA/QC review.' },
      { phase: 'BN', intensity: 3, focus: 'Manage pre-bid walkthroughs, bidder questions, addenda, and substitutions.' },
      { phase: 'CA', intensity: 3, focus: 'Full-time administration of RFIs, submittals, field reports, OAC, pay apps, and changes.' },
      { phase: 'OP', intensity: 2, focus: 'Verify punch list completion, warranty/O&M packages, and Certificate of Final Payment.' },
    ],
    modules: [
      {
        id: 'ca-1',
        title: '01. Field Observation vs. Inspection & Standard of Care',
        durationMinutes: 14,
        summary:
          'Understand the legal and practical boundary between architectural observation and contractor supervision.',
        keyTakeaways: [
          'Architects "observe" work at intervals appropriate to construction progress to become generally familiar with progress and quality, never "inspect" exhaustively or "supervise."',
          'Write Field Observation Reports in objective, factual language referencing specific drawing sheets and CSI spec sections, never prescribing how the contractor must fix a deficiency.',
          'Never direct subcontractors directly in the field; route all contractual observations through the General Contractor’s superintendent or PM.',
        ],
        checklist: [
          'Review upcoming critical mockups, concrete pours, and enclosure milestones before every site visit',
          'Document non-conforming work with dated photos and exact Contract Document citations',
          'Exclude safety directives from reports; if an imminent life-safety hazard is witnessed, notify the GC superintendent verbally and alert the Owner in writing',
        ],
        standardReferences: ['AIA A201 §4.2', 'Field Report Protocol'],
      },
      {
        id: 'ca-2',
        title: '02. RFI Triage, Routing & Contractual Clarity',
        durationMinutes: 12,
        summary:
          'Keep field crews moving while filtering improper RFIs, protecting cost/schedule clarity, and coordinating consultants.',
        keyTakeaways: [
          'Verify whether an incoming RFI is a genuine Contract Document ambiguity, a missing detail, or a contractor coordination issue already answered in the drawings/specs.',
          'Never use an RFI response to authorize cost or schedule changes. If a clarification alters scope, issue an ASI (no cost/time) or a PR/CCD leading to a formal Change Order.',
          'Track contractual turnaround SLAs rigorously (typically 5–10 business days) and log consultant handoff dates.',
        ],
        checklist: [
          'Log incoming RFI date, CSI section, affected sheets, and requested response date immediately',
          'Confirm the GC proposed a solution or confirmed field dimensions before routing to engineers',
          'State explicitly in responses whether the clarification involves no change in Contract Sum or Contract Time',
        ],
        standardReferences: ['CSI MasterFormat', 'RFI Log', 'ASI / PR'],
      },
      {
        id: 'ca-3',
        title: '03. Submittal Review Action Language & Delegated Design',
        durationMinutes: 12,
        summary:
          'Execute legally sound shop drawing and product data reviews without assuming contractor fabrication liability.',
        keyTakeaways: [
          'Architects review submittals strictly for "limited purpose of checking for conformance with information given and the design concept expressed in the Contract Documents."',
          'Confirm the General Contractor has reviewed and stamped the submittal first; reject unreviewed pass-through submittals.',
          'For delegated design (e.g., curtain wall, cold-formed framing, fire suppression), verify that the submittal carries the seal of a licensed engineer retained by the contractor.',
        ],
        checklist: [
          'Verify GC review stamp and explicit callout of any deviations from the Contract Documents',
          'Use precise action stamps: No Exceptions Taken / Make Corrections Noted / Revise and Resubmit / Rejected',
          'Cross-check finish samples and mockups against approved interior/exterior material boards',
        ],
        standardReferences: ['AIA A201 §3.12', 'CSI Division 01 33 00'],
      },
      {
        id: 'ca-4',
        title: '04. Change Management, Pay Applications & Closeout',
        durationMinutes: 12,
        summary:
          'Administer financial instruments including G702/G703 Pay Apps, PRs, CCDs, Change Orders, and Substantial Completion.',
        keyTakeaways: [
          'Review Pencil Copies of AIA G702/G703 against actual observed percentage complete on site and verify stored-materials documentation before certifying.',
          'Distinguish the four change instruments cleanly: ASI (no cost/time), PR (pricing inquiry), CCD (directed work when price is unsettled), and Change Order (executed bilateral contract modification).',
          'Issue AIA G704 Certificate of Substantial Completion only when the building can be legally occupied/utilized for its intended purpose, accompanied by a prioritized Punch List.',
        ],
        checklist: [
          'Audit Schedule of Values (G703) line items against site observation notes before certifying payment',
          'Verify statutory lien waivers, certified payroll (if public), and updated as-built redlines monthly',
          'Confirm AHJ Certificate of Occupancy, commissioning completion, and O&M delivery before Final Payment',
        ],
        standardReferences: ['AIA G702/G703', 'AIA G701', 'AIA G704'],
      },
      {
        id: 'ca-5',
        title: '05. Renovations, Public Rules & Construction Claims Basics',
        durationMinutes: 14,
        summary:
          'Handle occupied-campus renovations, public-sector compliance rules, lender draw checks, and early warning signs of construction claims.',
        keyTakeaways: [
          'Occupied renovations (especially hospitals, labs, and universities) require strict Infection Control Risk Assessment (ICRA) barriers, negative air pressure monitoring, formal 14-day Utility Shutdown Requests with a Method of Procedure (MOP), and phased swing-space handoffs.',
          'Public projects add mandatory statutory rules: Davis-Bacon or state prevailing wage certified payrolls, MWBE/DBE/SBE participation tracking, open-bid "or equal" substitution laws, and Buy America (BABA) domestic sourcing documentation. Private financed jobs often add a third-party Construction Lender Draw Inspector.',
          'Recognize common claim triggers before they escalate: Constructive Change (informal direction that alters scope without a Change Order), Constructive Acceleration (denying a valid excusable time extension while holding the original finish date), Concurrent Delay, and Extended General Conditions.',
        ],
        checklist: [
          'Verify Phase I/II ESA findings and hazmat abatement clearance certificates before demolition begins in existing buildings',
          'Require written Utility Shutdown Requests and approved MOPs at least 10 to 14 days ahead of any campus power, water, or med-gas tie-in',
          'Log all formal delay notices, weather impacts, and unresolved PCOs chronologically to maintain a clean claims-defense record',
        ],
        standardReferences: ['ICRA / MOP', 'Davis-Bacon / BABA', 'AIA A201 Art. 15 (Claims)'],
      },
    ],
    scenarios: [
      {
        id: 'scen-ca-1',
        roleId: 'construction-administrator',
        roleTitle: 'Construction Administrator',
        phase: 'CA',
        situation:
          'During deep excavation near an adjacent historic building, the General Contractor sends an urgent RFI asking the Architect to specify the exact temporary shoring bracing layout and excavation sequence.',
        question: 'How should the Construction Administrator respond?',
        options: [
          {
            id: 'a',
            label: 'Sketch a shoring bracing layout quickly with the Structural Engineer so excavation is not delayed.',
            isCorrect: false,
            rationale:
              'Temporary shoring and excavation sequencing are contractor means, methods, and site safety responsibilities. Designing them shifts enormous professional liability onto the design team.',
          },
          {
            id: 'b',
            label: 'Respond in writing referencing AIA A201 and Division 01/31 specs: temporary shoring and sequencing are contractor means and methods requiring a Contractor-retained licensed geotechnical/structural engineer per delegated design requirements.',
            isCorrect: true,
            rationale:
              'Correct. Under AECO standard of care, temporary construction means, methods, techniques, and safety precautions belong solely to the Contractor. Directing them to the delegated design specification protects both safety and contractual clarity.',
          },
          {
            id: 'c',
            label: 'Issue a Stop Work Order on site until the excavation stabilizes.',
            isCorrect: false,
            rationale:
              'Under AIA A201, the Architect does not have contractual authority to stop the work. Only the Owner can issue a Stop Work Order.',
          },
        ],
      },
      {
        id: 'scen-ca-2',
        roleId: 'construction-administrator',
        roleTitle: 'Construction Administrator',
        phase: 'CA',
        situation:
          'A subcontractor submits aluminum storefront shop drawings directly to the CA via email without the General Contractor’s review stamp, noting in small text a thinner glazing profile than specified.',
        question: 'What is the proper CA action?',
        options: [
          {
            id: 'a',
            label: 'Mark it "Make Corrections Noted" and send it directly back to the subcontractor to save three days.',
            isCorrect: false,
            rationale:
              'Bypassing the GC breaks contractual privity, and approving a non-conforming glazing substitution via shop drawing bypasses formal substitution procedures.',
          },
          {
            id: 'b',
            label: 'Return the submittal without review through the General Contractor, requiring GC coordination review/stamp and a formal Substitution Request if the contractor seeks to deviate from specified glazing.',
            isCorrect: true,
            rationale:
              'Correct. Per AIA A201 §3.12, the GC must review, verify field dimensions, and explicitly flag deviations before transmitting submittals to the Architect. Substitutions cannot be smuggled through shop drawings.',
          },
          {
            id: 'c',
            label: 'Accept the thinner glazing profile if it looks similar visually.',
            isCorrect: false,
            rationale:
              'Glazing profile thickness affects structural wind load, thermal U-value, and acoustic performance; deviations require formal Substitution Review.',
          },
        ],
      },
      {
        id: 'scen-ca-3',
        roleId: 'construction-administrator',
        roleTitle: 'Construction Administrator',
        phase: 'CA',
        situation:
          'On a live hospital wing renovation, the Contractor asks on Thursday afternoon to shut down the domestic cold-water riser on Friday morning to tie in a new surgical prep suite, without an approved Method of Procedure (MOP) or Hospital Infection Control sign-off.',
        question: 'How should the Construction Administrator handle this request?',
        options: [
          {
            id: 'a',
            label: 'Approve the Friday shutdown verbally so the plumbing trade does not lose a day on the schedule.',
            isCorrect: false,
            rationale:
              'Unplanned water shutdowns in an active hospital can endanger patients, disrupt sterile processing, and violate facility safety protocols.',
          },
          {
            id: 'b',
            label: 'Deny the short-notice shutdown in writing, point to the contract’s 14-day Utility Shutdown & MOP procedure, and coordinate with Facilities and Infection Control to schedule an approved off-hours window with ICRA containment verified.',
            isCorrect: true,
            rationale:
              'Correct. Occupied hospital renovations require advance written shutdown notice, a reviewed MOP showing valves, backup contingencies, and water-flushing steps, plus Facility/ICRA approval before any tie-in.',
          },
          {
            id: 'c',
            label: 'Let the plumbing foreman coordinate directly with the hospital floor nurse on Friday morning.',
            isCorrect: false,
            rationale:
              'Clinical nursing staff do not control campus utility isolation valves or facility risk sign-offs; all shutdowns must route formally through Hospital Facilities Engineering.',
          },
        ],
      },
    ],
  },
  {
    id: 'principal-in-charge',
    code: 'PIC',
    title: 'Principal-in-Charge',
    category: 'leadership-pm',
    categoryLabel: 'Leadership & PM',
    firmSide: 'Internal Firm Role',
    headline: 'Executive sponsor responsible for contractual risk, firm standard of care, fee strategy, and executive client relationships.',
    overview:
      'The Principal-in-Charge holds ultimate legal, financial, and quality accountability for the project on behalf of the architecture firm. While the PM manages daily execution, the PIC negotiates the Owner-Architect Agreement, secures executive alignment with the client, allocates senior talent, signs and seals the Contract Documents (or oversees the Architect of Record), and intervenes during high-stakes disputes or claims.',
    estimatedMinutes: 30,
    primaryPhases: ['PD', 'SD', 'CD', 'CA'],
    keyArtifacts: [
      'Executed Owner-Architect Agreement & Risk Review Memo',
      'Go / No-Go & Fee Proposal Authorization',
      'Executive QA/QC Sign-Off & Architect-of-Record Seal',
      'Dispute Resolution & Claims Escalation Records',
    ],
    owns: [
      'Contract negotiation, limitation of liability, standard of care clauses, and insurance alignment',
      'Executive client relationship, design/business alignment, and firm resource commitment',
      'Final legal accountability for signing and sealing permit/construction sets (as Architect of Record)',
      'Mediating major escalations, fee disputes, or professional liability notifications',
    ],
    doesNotOwn: [
      'Day-to-day CAD/BIM modeling, redline drafting, or routine RFI log maintenance',
      'Direct supervision of field construction personnel',
    ],
    phaseEngagement: [
      { phase: 'PD', intensity: 3, focus: 'Lead proposal, contract negotiation, risk review, and studio kickoff.' },
      { phase: 'SD', intensity: 2, focus: 'Executive client presentations and alignment on vision/budget.' },
      { phase: 'DD', intensity: 1, focus: 'Milestone executive check-ins and fee burn governance.' },
      { phase: 'CD', intensity: 2, focus: 'Senior QA/QC audit, risk sign-off, and professional seal authorization.' },
      { phase: 'BN', intensity: 1, focus: 'Support Owner during GMP negotiation or major value-engineering pivots.' },
      { phase: 'CA', intensity: 2, focus: 'Executive OAC attendance as needed; lead claim or major change escalations.' },
      { phase: 'OP', intensity: 1, focus: 'Post-occupancy executive debrief and client retention.' },
    ],
    modules: [
      {
        id: 'pic-1',
        title: '01. Contract Risk, Standard of Care & Insurability',
        durationMinutes: 10,
        summary:
          'Negotiate Owner-Architect Agreements that align with professional liability coverage and statutory standard of care.',
        keyTakeaways: [
          'Reject "highest standard of care," "error-free documents," or "warrant/guarantee" contract language. Professional liability policies cover negligence relative to the prevailing standard of care, not contractual warranties.',
          'Ensure indemnity clauses are strictly tied to proven negligent acts, errors, or omissions without uninsurable upfront "duty to defend" obligations.',
          'Verify mutual waiver of consequential damages and clear ownership/licensing of Instruments of Service.',
        ],
        checklist: [
          'Have legal counsel and E&O broker review any non-standard Owner contract draft',
          'Confirm alignment between Owner contract flow-down terms and sub-consultant AIA C401 agreements',
          'Establish project-specific fee contingency and escalation protocols before kickoff',
        ],
        standardReferences: ['AIA B101', 'Standard of Care', 'E&O Policy Alignment'],
      },
      {
        id: 'pic-2',
        title: '02. Responsible Control, Sealing & Firm QA/QC Governance',
        durationMinutes: 10,
        summary:
          'Uphold licensing board "responsible control" mandates and independent peer review prior to permit issuance.',
        keyTakeaways: [
          'Signing and sealing drawings requires genuine "responsible control," meaning active oversight and technical review throughout document preparation.',
          'Enforce an independent Senior QA/QC review at 50% DD and 80% CD by a seasoned architect outside the daily project team.',
          'Maintain clear written records of Owner decisions when the Owner declines recommended testing, geotechnical studies, or code-adjacent upgrades.',
        ],
        checklist: [
          'Confirm state licensure and firm registration status in the project jurisdiction at Pre-Design',
          'Mandate documented QA/QC comment resolution before sealing permit or bid sets',
          'Verify consultant seals match the exact scope and jurisdiction of their engineering work',
        ],
        standardReferences: ['NCARB Responsible Control', 'QA/QC Gate Review'],
      },
      {
        id: 'pic-3',
        title: '03. Dispute Prevention & Claims Escalation',
        durationMinutes: 10,
        summary:
          'Recognize early warning signs of troubled projects and protect the firm through calm, documented executive resolution.',
        keyTakeaways: [
          'Chronic adversarial RFIs, contractor schedule slippage, and delayed Owner decisions are leading indicators of future delay or E&O claims.',
          'Notify your professional liability insurer promptly upon receiving a formal demand or credible threat of a claim, and never admit liability unilaterally.',
          'Use tiered dispute resolution (executive negotiation -> mediation -> arbitration/litigation) to preserve relationships and contain legal costs.',
        ],
        checklist: [
          'Review red-flag project health indicators (RFI spikes, fee overrun, GC hostility) monthly with PMs',
          'Coach studio and CA staff to keep all emails factual, neutral, and discoverable-safe',
          'Step in early at the executive level when OAC discussions turn adversarial',
        ],
        standardReferences: ['AIA B101 Article 8', 'Dispute Resolution Ladder'],
      },
    ],
    scenarios: [
      {
        id: 'scen-pic-1',
        roleId: 'principal-in-charge',
        roleTitle: 'Principal-in-Charge',
        phase: 'PD',
        situation:
          'A prospective corporate client sends a custom Owner-Architect contract requiring the Architect to "warrant that the Construction Documents are 100% free of errors, omissions, and coordination conflicts" and to "defend and indemnify the Owner from all claims arising out of the project."',
        question: 'Why must the Principal-in-Charge negotiate revisions before signing?',
        options: [
          {
            id: 'a',
            label: 'The clause is standard boilerplate and can be signed if the firm carries a $2M E&O policy.',
            isCorrect: false,
            rationale:
              'Standard E&O insurance expressly excludes contractual warranties of perfection and uninsurable broad-form duty-to-defend clauses.',
          },
          {
            id: 'b',
            label: 'Warranties of perfection and broad-form duty-to-defend clauses push liability past the legal standard of care and are typically uninsurable under professional liability policies.',
            isCorrect: true,
            rationale:
              'Correct. Replacing warranties with prevailing professional standard-of-care language and limiting indemnity to proportionate negligence keeps the firm insurable and legally sound.',
          },
          {
            id: 'c',
            label: 'Simply add a 2% fee markup to self-insure the warranty.',
            isCorrect: false,
            rationale:
              'A 2% fee markup cannot cover catastrophic construction claim exposure created by an uninsurable perfection warranty.',
          },
        ],
      },
    ],
  },
  {
    id: 'design-architect',
    code: 'DA',
    title: 'Design Architect / Design Director',
    category: 'design-technical',
    categoryLabel: 'Design & Technical',
    firmSide: 'Internal Firm Role',
    headline: 'Author of the architectural concept, spatial experience, site integration, and material narrative from programming through completion.',
    overview:
      'The Design Architect translates the Owner’s program, site context, cultural aspirations, and environmental performance goals into a coherent architectural vision. Early in the project, they lead massing, spatial planning, daylighting, and facade expression; in later phases, they partner closely with the Project Architect and CA team to protect design intent during detailing, value engineering, and material mockups.',
    estimatedMinutes: 30,
    primaryPhases: ['PD', 'SD', 'DD', 'CA'],
    keyArtifacts: [
      'Site & Zoning Massing Studies',
      'Program Stacking & Spatial Adjacency Diagrams',
      'Schematic & DD Design Presentation Decks',
      'Material & Finish Palettes / Mockup Criteria',
    ],
    owns: [
      'Conceptual massing, spatial planning, daylighting, and architectural expression',
      'Guiding design review board, civic approval, and Owner vision presentations',
      'Curating exterior/interior material palettes and aesthetic criteria for mockups',
      'Collaborating on Value Engineering (VE) alternatives that preserve core design intent',
    ],
    doesNotOwn: [
      'Contractual fee administration or billing schedules',
      'Final structural sizing, code egress calculations, or MEP equipment engineering',
    ],
    phaseEngagement: [
      { phase: 'PD', intensity: 3, focus: 'Lead visioning workshops, site analysis, and program interpretation.' },
      { phase: 'SD', intensity: 3, focus: 'Develop massing options, floor plan concepts, and architectural identity.' },
      { phase: 'DD', intensity: 2, focus: 'Refine facade proportions, interior key spaces, and material selections.' },
      { phase: 'CD', intensity: 1, focus: 'Review critical architectural details and finish schedules for design alignment.' },
      { phase: 'BN', intensity: 1, focus: 'Evaluate aesthetic impacts of proposed substitutions and VE options.' },
      { phase: 'CA', intensity: 1, focus: 'Inspect visual mockups, stone/metal samples, and key interior architectural spaces.' },
      { phase: 'OP', intensity: 1, focus: 'Conduct post-occupancy spatial evaluation and architectural photography.' },
    ],
    modules: [
      {
        id: 'da-1',
        title: '01. Programming, Site Context & Zoning Envelope',
        durationMinutes: 10,
        summary:
          'Anchor design concepts in verified site constraints, solar orientation, and zoning realities before proposing form.',
        keyTakeaways: [
          'Validate FAR, setbacks, height limits, easements, and solar/wind paths before committing to massing options.',
          'Distinguish Net Assignable Area (NSF) from Gross Building Area (GSF) using realistic efficiency factors so conceptual footprints fit the client’s budget.',
          'Present 2 or 3 distinct, buildable concept options with clear cost and site trade-offs.',
        ],
        checklist: [
          'Verify zoning envelope and site survey boundaries with the Project Architect',
          'Reconcile program area table against target Gross Square Footage at every SD iteration',
          'Test passive daylighting, glare, and thermal envelope ratios during massing',
        ],
        standardReferences: ['Program Area Summary', 'Zoning Analysis', 'SD Narrative'],
      },
      {
        id: 'da-2',
        title: '02. Translating Design Intent into Technical Documentation',
        durationMinutes: 10,
        summary:
          'Collaborate effectively with the Project Architect, Spec Writer, and engineers so concepts remain buildable on budget.',
        keyTakeaways: [
          'Identify the 5–7 "signature architectural moments" early so structural, MEP, and budget allocations protect them during DD and CD.',
          'Align glazing ratios, structural spans, and custom cladding assemblies with cost estimates before SD sign-off.',
          'Document visual criteria explicitly (joint alignment, reveal widths, finish sheen, mockup viewing distance) so contractors can price them accurately.',
        ],
        checklist: [
          'Co-lead DD kickoff with the Project Architect to map high-priority architectural details',
          'Review MEP diffuser, sprinkler, and lighting grid integration on Reflected Ceiling Plans',
          'Confirm every selected material has verified lead times, weathering data, and code ratings',
        ],
        standardReferences: ['Basis of Design', 'Reflected Ceiling Plan', 'Finish Schedule'],
      },
      {
        id: 'da-3',
        title: '03. Value Engineering & Physical Mockups',
        durationMinutes: 10,
        summary:
          'Handle cost cuts and field substitutions without gutting the core design.',
        keyTakeaways: [
          'Design-led VE trims high-cost, low-impact items first while keeping the spaces and surfaces people actually touch and see.',
          'Require standalone physical mockups (exterior enclosure, masonry/cladding, typical interior bay) in Division 01 before bulk material fabrication.',
          'Check proposed substitutions across four factors: appearance, durability, long-term maintenance, and warranty terms.',
        ],
        checklist: [
          'Maintain a prioritized list of VE alternates with visual and lifecycle evaluations',
          'Attend exterior facade and interior finish mockup reviews alongside the CA and GC',
          'Document approved visual sample panels as the permanent jobsite benchmark',
        ],
        standardReferences: ['CSI Division 01 43 39 (Mockups)', 'VE Log'],
      },
    ],
    scenarios: [
      {
        id: 'scen-da-1',
        roleId: 'design-architect',
        roleTitle: 'Design Architect',
        phase: 'DD',
        situation:
          'The 50% DD cost estimate comes back 11% over the Owner’s construction budget. The GC proposes eliminating the custom terracotta rainscreen on all four elevations and replacing it with standard EIFS.',
        question: 'How should the Design Architect respond in partnership with the PM and PA?',
        options: [
          {
            id: 'a',
            label: 'Insist on keeping the full terracotta facade and tell the Owner to increase their budget.',
            isCorrect: false,
            rationale:
              'Ignoring the Owner’s established construction budget damages trust and risks a stalled project or adversarial redesign at bidding.',
          },
          {
            id: 'b',
            label: 'Lead a targeted design-VE study: simplify panel modularity, concentrate terracotta on primary public facades, pair durable architectural precast or metal panels on secondary elevations, and evaluate lifecycle durability.',
            isCorrect: true,
            rationale:
              'Correct. Design-led VE preserves the core civic identity and long-term envelope durability while achieving real cost reductions through smarter modularity and strategic material placement.',
          },
          {
            id: 'c',
            label: 'Accept the EIFS swap immediately without reviewing durability or code compliance.',
            isCorrect: false,
            rationale:
              'Swapping a ventilated rainscreen for EIFS impacts envelope moisture performance, impact durability, maintenance lifecycle, and architectural character without exploring balanced options.',
          },
        ],
      },
    ],
  },
  {
    id: 'project-architect',
    code: 'PA',
    title: 'Project Architect',
    category: 'design-technical',
    categoryLabel: 'Design & Technical',
    firmSide: 'Internal Firm Role',
    headline: 'Technical leader driving building code compliance, envelope performance, detailing, and interdisciplinary drawing set quality.',
    overview:
      'The Project Architect leads the technical delivery of the project. Turning design concepts into a permittable, constructible, watertight building, the PA handles building code and accessibility compliance, develops wall sections and exterior envelope details, coordinates structural and MEPFP systems, directs production staff, and answers complex technical RFIs during construction.',
    estimatedMinutes: 40,
    primaryPhases: ['SD', 'DD', 'CD', 'CA'],
    keyArtifacts: [
      'Building Code & Life Safety Analysis Sheets (G-Series)',
      'Exterior Envelope & Waterproofing Wall Sections',
      'Coordinated Construction Document Drawing Set',
      'Interdisciplinary Redline & QA/QC Checksets',
    ],
    owns: [
      'Building code, fire/life-safety, egress, and accessibility (ADA/ANSI) compliance across the architectural set',
      'Technical assembly detailing: building envelope control layers (water, air, thermal, vapor), acoustics, and constructability',
      'Coordinating architectural drawings with Structural, MEPFP, Civil, and Specifications',
      'Answering complex technical RFIs and reviewing critical envelope/detail submittals during CA',
    ],
    doesNotOwn: [
      'Client billing, fee projections, or prime contract negotiations (owned by PM/PIC)',
      'Engineering calculations for structural framing or HVAC loads (owned by licensed engineers)',
    ],
    phaseEngagement: [
      { phase: 'PD', intensity: 1, focus: 'Preliminary zoning, occupancy classification, and site constraints check.' },
      { phase: 'SD', intensity: 2, focus: 'Establish code summary, structural grid feasibility, and core/egress layout.' },
      { phase: 'DD', intensity: 3, focus: 'Develop wall sections, assembly types, shaft sizing, and system integration.' },
      { phase: 'CD', intensity: 3, focus: 'Lead drawing production, detail library, spec alignment, and AHJ permit resolution.' },
      { phase: 'BN', intensity: 2, focus: 'Prepare technical addendum drawings and evaluate technical equivalence of substitutions.' },
      { phase: 'CA', intensity: 2, focus: 'Support CA on complex detail RFIs, envelope shop drawings, and field sketches (SKs).' },
      { phase: 'OP', intensity: 0, focus: 'Consulted if envelope or post-occupancy technical issues arise.' },
    ],
    modules: [
      {
        id: 'pa-1',
        title: '01. Building Code, Life Safety & Accessibility',
        durationMinutes: 14,
        summary:
          'Lock occupancy groups, construction type, egress paths, and accessibility clearances early to prevent costly CD rework.',
        keyTakeaways: [
          'Confirm adopted code editions (IBC, IECC, IFC, NFPA, ADA/ANSI A117.1) and local AHJ amendments during Schematic Design.',
          'Validate occupancy separations, fire-rated shaft continuity, maximum travel distances, and exit discharge before locking DD floor plans.',
          'Embed accessibility clearances (door maneuvering, turning radii, plumbing reach ranges, accessible routes) directly into standard studio families and details.',
        ],
        checklist: [
          'Complete a dedicated Life Safety Plan showing occupant loads, egress widths, and fire-barrier ratings',
          'Schedule a preliminary pre-application meeting with the local Building Official for complex or mixed-use projects',
          'Cross-check door hardware schedules against egress panic hardware and fire-rating rules',
        ],
        standardReferences: ['IBC', 'NFPA 101', 'ADA / ANSI A117.1', 'G-Series Life Safety'],
      },
      {
        id: 'pa-2',
        title: '02. Building Envelope & Control Layer Continuity',
        durationMinutes: 14,
        summary:
          'Detail roofs, walls, openings, and foundations with unbroken water, air, vapor, and thermal control layers.',
        keyTakeaways: [
          'Perform the "Red Pen Test" on every exterior wall section and detail: trace water shedding, air barrier, and continuous insulation without interruption from footing to parapet.',
          'Resolve 3D transitions (window heads/sills, slab edge thermal breaks, roof-to-wall intersections, and expansion joints) before issuing CDs.',
          'Align architectural detail callouts strictly with the Specifications Writer’s Division 07 products and warranties.',
        ],
        checklist: [
          'Trace continuous air/water/thermal barriers on every typical and atypical wall section',
          'Verify flashing end-dams, weep paths, and positive drainage slopes at sills, parapets, and plazas',
          'Coordinate slab-edge deflection joints and structural clip thermal breaks with Structural Engineer',
        ],
        standardReferences: ['ASHRAE 90.1 / IECC', 'CSI Division 07', 'Control Layer Audit'],
      },
      {
        id: 'pa-3',
        title: '03. Cross-Discipline Coordination & Drawing QA/QC',
        durationMinutes: 12,
        summary:
          'Eliminate field RFIs by running systematic overlay checks across Architecture, Structure, MEPFP, and Specs.',
        keyTakeaways: [
          'Verify ceiling plenum depth by stacking structural beam depth + fireproofing + largest main duct + sprinkler branch + recessed light housing + slope.',
          'Ensure drawing terminology matches Specification section titles verbatim, and never specify conflicting material names or performance criteria on drawings.',
          'Use structured redline checksets (Plans -> Sections -> Enlarged Details -> Schedules -> Specs) prior to Permit and Bid issuance.',
        ],
        checklist: [
          'Overlay Structural grid, beam depths, and column sizes against Architectural plans and RCPs',
          'Verify electrical/telecom room clearances, mechanical shaft sizes, and roof equipment curbs with MEPFP',
          'Reconcile Door, Window, Finish, and Partition Schedules against plan tags and Project Manual',
        ],
        standardReferences: ['National CAD Standard / UDS', 'QA/QC Checkset'],
      },
    ],
    scenarios: [
      {
        id: 'scen-pa-1',
        roleId: 'project-architect',
        roleTitle: 'Project Architect',
        phase: 'CD',
        situation:
          'During 80% CD coordination, you notice a 24-inch deep steel transfer girder drops through the main corridor ceiling where the Mechanical Engineer routed an 18-inch supply trunk, leaving only 7’-2” clear height in a required 8’-0” corridor.',
        question: 'What is the most effective Project Architect action?',
        options: [
          {
            id: 'a',
            label: 'Leave it for the General Contractor to figure out during shop drawing coordination in the field.',
            isCorrect: false,
            rationale:
              'Deferring a known major headroom clash to construction almost guarantees expensive field RFIs, schedule delays, and change orders.',
          },
          {
            id: 'b',
            label: 'Convene a rapid coordination session with Structural and Mechanical to resolve the conflict before CD issue, evaluating beam web penetrations, split oval ductwork, or localized soffit geometry.',
            isCorrect: true,
            rationale:
              'Correct. Resolving major structural/MEP spatial conflicts during CDs protects required ceiling heights and prevents avoidable construction change orders.',
          },
          {
            id: 'c',
            label: 'Quietly lower the corridor ceiling height to 7’-2” on the Reflected Ceiling Plan.',
            isCorrect: false,
            rationale:
              'Lowering a primary corridor below 7’-6” (or program minimum 8’-0”) can violate IBC ceiling height minimums and compromise design intent without Owner awareness.',
          },
        ],
      },
    ],
  },
  {
    id: 'bim-vdc-manager',
    code: 'BIM',
    title: 'BIM / VDC Manager',
    category: 'design-technical',
    categoryLabel: 'Design & Technical',
    firmSide: 'Internal Firm Role',
    headline: 'Leads digital delivery, managing the BIM Execution Plan, shared cloud model hub, model health, and COBie/FM handover.',
    overview:
      'The BIM / VDC (Virtual Design & Construction) Manager sets up and maintains the digital project structure. Working under U.S. standards (AIA E203/G202, BIMForum LOD, and NBIMS-US), they write the BIM Execution Plan (BEP), manage the shared project cloud repository, enforce Level of Development (LOD) milestones, run federated clash detection across disciplines, and prepare clean model data for construction and Facility Management (COBie/FM).',
    estimatedMinutes: 35,
    primaryPhases: ['PD', 'SD', 'DD', 'CD', 'CA', 'OP'],
    keyArtifacts: [
      'BIM Execution Plan (BEP) & AIA G202 Model Element Table',
      'Shared Project Portal Folder & Naming Protocol (NCS)',
      'Federated Coordination & Clash Detection Reports',
      'Model Health Audits & COBie Asset Data Schema',
    ],
    owns: [
      'Authoring and maintaining the project BIM Execution Plan (BEP) and shared coordinate system',
      'Administering shared cloud model folders (Work-in-Progress, Coordination Exchange, Milestone Issue, and Record Archive)',
      'Running regular federated model clash detection and issue-tracking meetings across disciplines',
      'Enforcing model health, content libraries, and Owner digital handover requirements (COBie / CMMS)',
    ],
    doesNotOwn: [
      'Making architectural aesthetic or building code decisions (owned by Design Architect / PA)',
      'Assuming contractual responsibility for contractor fabrication detailing unless expressly contracted',
    ],
    phaseEngagement: [
      { phase: 'PD', intensity: 3, focus: 'Align Owner BIM requirements, write BEP, configure cloud hub, and lock shared coordinates.' },
      { phase: 'SD', intensity: 2, focus: 'Set up model structure, worksets, and conceptual massing data workflows.' },
      { phase: 'DD', intensity: 3, focus: 'Run bi-weekly federated clash detection and LOD 300 verification.' },
      { phase: 'CD', intensity: 3, focus: 'Audit sheet extraction, schedules, model health, and permit/bid publishing.' },
      { phase: 'BN', intensity: 1, focus: 'Prepare legal Digital Data Reliance disclaimer and share reference models.' },
      { phase: 'CA', intensity: 2, focus: 'Coordinate with GC VDC team on trade coordination models and field updates.' },
      { phase: 'OP', intensity: 3, focus: 'Validate final as-built models and COBie asset handover for Facility Management.' },
    ],
    modules: [
      {
        id: 'bim-1',
        title: '01. BIM Execution Planning (BEP) & Shared Coordinates',
        durationMinutes: 12,
        summary:
          'Prevent downstream digital chaos by locking coordinates, authoring versions, and LOD responsibilities on day one.',
        keyTakeaways: [
          'Translate the Owner’s BIM Standards and AIA E203/G202 Digital Data Exhibit into a concise, project-specific BIM Execution Plan signed by all disciplines.',
          'Establish a single verified Survey Point, Project Base Point, and True North rotation across Civil, Structural, Architectural, and MEP models before modeling begins.',
          'Define Model Element Author (MEA) ownership by phase (LOD 100 -> 200 -> 300 -> 350 -> 400 -> 500) so no element is modeled twice or orphaned.',
        ],
        checklist: [
          'Verify identical authoring software release and coordinate origin across all consultants',
          'Publish a 1-page Model Element Ownership & LOD Matrix (AIA G202) inside the BEP',
          'Establish standard file naming conventions aligned with the U.S. National CAD Standard (NCS) and NBIMS-US',
        ],
        standardReferences: ['NBIMS-US', 'BIMForum LOD Spec', 'AIA E203 / G202'],
      },
      {
        id: 'bim-2',
        title: '02. Shared Model Exchanges & Federated Clash Detection',
        durationMinutes: 12,
        summary:
          'Manage model maturity cleanly inside a shared project hub and run structured, priority-ranked interdisciplinary clash resolution.',
        keyTakeaways: [
          'Separate models into four clear folder zones inside the shared project portal: Work-in-Progress (private studio files), Coordination Exchange (weekly shared links), Published Milestone (Permit/Bid/IFC), and Closeout Archive.',
          'Prioritize clash matrices by discipline hierarchy: Gravity Piping & Main Ducts -> Structural Framing -> Pressure Piping & Conduit -> Partitions & Ceilings.',
          'Group clashes by spatial zone and system before sending reports to engineers. Raw 4,000-row clash dumps get ignored.',
        ],
        checklist: [
          'Schedule weekly or bi-weekly model publishes into the shared coordination folder',
          'Track clash closure velocity per discipline prior to DD and CD milestone freezes',
          'Require digital reliance disclaimers (AIA E203/C106) whenever sharing design models with bidders/GCs',
        ],
        standardReferences: ['AIA G201 / G202', 'Federated Clash Matrix', 'AIA C106'],
      },
      {
        id: 'bim-3',
        title: '03. Design-to-Operations Handover (COBie & Asset Data)',
        durationMinutes: 11,
        summary:
          'Hand over usable model data to Facility Management without bloated geometry.',
        keyTakeaways: [
          'Facility Managers rarely need nut-and-bolt fabrication geometry; they need accurate room/space IDs, maintainable equipment schedules, serial numbers, and warranty links.',
          'Define required COBie / CMMS parameters during DD so design and construction teams fill in asset fields progressively as the project moves forward.',
          'Coordinate with the GC’s VDC team and Commissioning Agent to merge verified field as-built updates into the final Operations model.',
        ],
        checklist: [
          'Confirm maintainable asset categories (AHUs, pumps, switchgear, doors, finishes) with the Owner’s FM team',
          'Validate room naming/numbering consistency across Architectural plans, MEP schedules, and wayfinding',
          'Audit final COBie spreadsheet / IFC export completeness prior to Substantial Completion',
        ],
        standardReferences: ['NBIMS-US COBie', 'GSA BIM Guide', 'buildingSMART IFC'],
      },
    ],
    scenarios: [
      {
        id: 'scen-bim-1',
        roleId: 'bim-vdc-manager',
        roleTitle: 'BIM / VDC Manager',
        phase: 'DD',
        situation:
          'Two weeks before 100% DD issuance, the MEP consultant links their model into the shared project hub and every duct appears 140 feet east and 12 feet below the architectural building shell.',
        question: 'What is the root cause and proper BIM Manager resolution?',
        options: [
          {
            id: 'a',
            label: 'Manually drag and move the linked MEP model inside the architectural file until it looks visually aligned.',
            isCorrect: false,
            rationale:
              'Manually eyeballing linked files destroys coordinate integrity across consultants and causes catastrophic misalignment during GC field layout and clash detection.',
          },
          {
            id: 'b',
            label: 'Audit the Survey Point, Project Base Point, and elevation datum in the MEP model against the BEP control file, re-acquire shared coordinates properly, and verify with a grid/level control check.',
            isCorrect: true,
            rationale:
              'Correct. Coordinate drift stems from mismatched base points or sea-level vs. project-zero datums. Correcting shared coordinates at the source preserves precision across all federated models.',
          },
          {
            id: 'c',
            label: 'Export 2D CAD backgrounds instead and abandon 3D model coordination.',
            isCorrect: false,
            rationale:
              'Falling back to 2D eliminates 3D clash detection and violates the project’s BIM Execution Plan deliverables.',
          },
        ],
      },
    ],
  },
  {
    id: 'specifications-writer',
    code: 'SPEC',
    title: 'Specifications Writer',
    category: 'design-technical',
    categoryLabel: 'Design & Technical',
    firmSide: 'Internal Firm Role',
    headline: 'Writes and coordinates the Project Manual: material quality, execution standards, warranties, and CSI MasterFormat alignment.',
    overview:
      'The Specifications Writer authors the written half of the Contract Documents: the Project Manual. While drawings establish geometry, locations, and quantities, specifications establish qualitative standards, reference codes, submittals, testing, execution requirements, and warranties. A sharp Spec Writer eliminates ambiguity, prevents drawing-to-spec conflicts, and protects the firm from vague "or equal" substitution battles.',
    estimatedMinutes: 30,
    primaryPhases: ['SD', 'DD', 'CD', 'BN', 'CA'],
    keyArtifacts: [
      'Preliminary Project Description (UniFormat) & Outline Specs',
      'Full CSI MasterFormat Project Manual (Divisions 00–49)',
      'Submittal & Warranty Requirements Matrix',
      'Substitution Evaluation Guidelines & Addenda',
    ],
    owns: [
      'Structuring and authoring the Project Manual (Division 01 General Requirements + Technical Divisions)',
      'Coordinating material terminology, reference standards (ASTM, UL, NFPA), and performance criteria with the PA',
      'Defining clear submittal, mockup, quality assurance, and warranty requirements',
      'Advising the CA and PA on technical equivalence for bidder or contractor Substitution Requests',
    ],
    doesNotOwn: [
      'Authoring Owner legal procurement forms or insurance terms (Division 00 belongs to the Owner’s legal counsel)',
      'Drawing geometric layouts or structural sizing',
    ],
    phaseEngagement: [
      { phase: 'PD', intensity: 0, focus: 'Optional review of Owner campus standards.' },
      { phase: 'SD', intensity: 1, focus: 'Prepare UniFormat Basis of Design / Preliminary Project Description.' },
      { phase: 'DD', intensity: 2, focus: 'Author CSI MasterFormat Outline Specifications and draft Division 01.' },
      { phase: 'CD', intensity: 3, focus: 'Complete full 3-part Project Manual and coordinate sheet keynotes.' },
      { phase: 'BN', intensity: 3, focus: 'Issue specification addenda and evaluate pre-bid substitution requests.' },
      { phase: 'CA', intensity: 2, focus: 'Advise CA on post-award substitutions, test reports, and warranty compliance.' },
      { phase: 'OP', intensity: 0, focus: 'Not actively engaged unless warranty dispute arises.' },
    ],
    modules: [
      {
        id: 'spec-1',
        title: '01. CSI MasterFormat, SectionFormat & Drawing Coordination',
        durationMinutes: 10,
        summary:
          'Apply the "say it once, in the right place" rule so drawings and specifications reinforce rather than contradict each other.',
        keyTakeaways: [
          'Drawings show shape, dimension, location, and assembly relationships; Specifications define quality, standards, products, testing, and workmanship.',
          'Structure every technical section using CSI SectionFormat: Part 1 (General), Part 2 (Products), Part 3 (Execution).',
          'Never write proprietary manufacturer names or detailed installation instructions on architectural drawings; reference generic terms matching the Project Manual.',
        ],
        checklist: [
          'Coordinate Division 00 (Owner legal/bidding docs) with Owner counsel, and never author legal indemnity clauses as an architect',
          'Audit drawing keynotes and schedules against spec section numbers prior to 90% CD',
          'Verify consultant spec sections (Divisions 03, 05, 21–28, 31–33) follow unified Division 01 administrative rules',
        ],
        standardReferences: ['CSI MasterFormat', 'CSI SectionFormat', 'AIA A201 §1.2'],
      },
      {
        id: 'spec-2',
        title: '02. Specifying Methods: Performance, Prescriptive & Substitutions',
        durationMinutes: 10,
        summary:
          'Choose the right specification method for public vs. private projects and defend design quality during substitution review.',
        keyTakeaways: [
          'Understand the four specification methods: Descriptive, Performance, Reference Standard, and Proprietary (note public projects usually mandate open competitive bidding with 3 named manufacturers or "or equal").',
          'For Delegated Design systems (curtain wall, trusses, stairs), specify clear Performance Criteria (wind load, deflection, thermal U-value) without dictating internal engineering.',
          'Require formal Substitution Request Forms proving equal performance, code compliance, warranty parity, and zero added coordination cost.',
        ],
        checklist: [
          'Confirm whether the project is public (anti-sole-source rules) or private before naming manufacturers',
          'List explicit performance criteria and required PE stamps for every delegated design section',
          'Establish a strict pre-bid cutoff deadline for Substitution Requests in Division 00/01',
        ],
        standardReferences: ['CSI Division 01 25 00', 'Delegated Design Spec'],
      },
      {
        id: 'spec-3',
        title: '03. Division 01 General Requirements as the CA Playbook',
        durationMinutes: 10,
        summary:
          'Write a clear, practical Division 01 that gives the Construction Administrator solid contract footing during construction.',
        keyTakeaways: [
          'Division 01 governs every technical trade: submittal procedures, mockup rules, testing & inspection, temporary facilities, O&M manuals, and closeout.',
          'Align Division 01 submittal review timelines, electronic format rules, and progress meeting requirements with the Owner-Contractor Agreement.',
          'Prevent "spec bloat" by editing master spec templates ruthlessly and deleting unused paragraphs and products not actually in the project.',
        ],
        checklist: [
          'Review Division 01 draft directly with the Construction Administrator before 75% CD',
          'Extract a clean master Submittal Register directly from Part 1 of all spec sections',
          'Confirm closeout requirements (as-builts, attic stock, owner training, COBie) in Section 01 77 00',
        ],
        standardReferences: ['CSI Division 01', 'Section 01 33 00', 'Section 01 77 00'],
      },
    ],
    scenarios: [
      {
        id: 'scen-spec-1',
        roleId: 'specifications-writer',
        roleTitle: 'Specifications Writer',
        phase: 'CD',
        situation:
          'A junior designer writes "Install XYZ Brand Acoustic Panel Model 400 with stainless clips at 16" o.c." directly on an interior elevation sheet, while Section 09 84 33 specifies three competitive manufacturers and requires 12" o.c. seismic clips.',
        question: 'What is the proper corrective action during CD QA/QC?',
        options: [
          {
            id: 'a',
            label: 'Leave both in place because AIA A201 says drawings and specs are complementary.',
            isCorrect: false,
            rationale:
              'Known contradictions between drawings and specs trigger bidder confusion, RFIs, and contractor change order claims.',
          },
          {
            id: 'b',
            label: 'Replace the proprietary drawing note with a generic reference ("Acoustic Wall Panel: See Section 09 84 33") and verify seismic clip spacing in the specification and structural notes.',
            isCorrect: true,
            rationale:
              'Correct. Following the "say it once" principle keeps proprietary product data and attachment criteria cleanly governed in the Project Manual while drawings show extent and layout.',
          },
          {
            id: 'c',
            label: 'Delete Section 09 84 33 from the Project Manual so the drawing controls.',
            isCorrect: false,
            rationale:
              'Removing the spec strips out fire-rating standards, NRC acoustic performance, submittals, and warranties.',
          },
        ],
      },
    ],
  },
  {
    id: 'job-captain',
    code: 'JC',
    title: 'Architectural Designer / Job Captain',
    category: 'design-technical',
    categoryLabel: 'Design & Technical',
    firmSide: 'Internal Firm Role',
    headline: 'Produces coordinated BIM models, drawing sets, schedules, and redline revisions across studio phases.',
    overview:
      'Architectural Designers and Job Captains carry the bulk of studio documentation inside an architecture firm. Working directly with the Project Architect and Design Architect, they build the BIM model, assemble permit and construction sets, maintain door/window/finish schedules, pick up technical redlines, check consultant underlays, and assist with RFIs and submittals during CA.',
    estimatedMinutes: 30,
    primaryPhases: ['SD', 'DD', 'CD', 'CA'],
    keyArtifacts: [
      'Architectural BIM Model & Sheet Sets (A-Series)',
      'Door, Window, Room & Finish Schedules',
      'Enlarged Plans, Elevations & Interior Sections',
      'Redline Verification Sets & Sketch Clarifications (SKs)',
    ],
    owns: [
      'Modeling architectural geometry accurately to firm BIM standards and phase LOD requirements',
      'Assembling clean, legible, cross-referenced drawing sheets and schedules',
      'Executing QA/QC redlines thoroughly and verifying consultant underlay alignment',
      'Assisting with preliminary submittal checks and drafting ASI/RFI clarification sketches under PA/CA direction',
    ],
    doesNotOwn: [
      'Approving design changes directly with the Owner or contractor without PM/PA review',
      'Issuing official RFI responses or contract modifications unilaterally',
    ],
    phaseEngagement: [
      { phase: 'PD', intensity: 1, focus: 'Build existing conditions / site context models and program diagrams.' },
      { phase: 'SD', intensity: 3, focus: 'Produce massing studies, plans, renderings, and presentation boards.' },
      { phase: 'DD', intensity: 3, focus: 'Develop detailed floor plans, elevations, RCPs, and preliminary schedules.' },
      { phase: 'CD', intensity: 3, focus: 'Full-scale documentation, detail drafting, sheet coordination, and redline pickup.' },
      { phase: 'BN', intensity: 1, focus: 'Cloud and issue addendum sheets under PA direction.' },
      { phase: 'CA', intensity: 2, focus: 'Draft clarification sketches (SKs), log shop drawings, and attend site walks.' },
      { phase: 'OP', intensity: 1, focus: 'Incorporate record drawing updates as contracted.' },
    ],
    modules: [
      {
        id: 'jc-1',
        title: '01. Sheet Set Organization & Graphic Clarity',
        durationMinutes: 10,
        summary:
          'Build readable, contractor-friendly drawing sets that communicate intent without clutter or broken callouts.',
        keyTakeaways: [
          'Follow the National CAD Standard / Uniform Drawing System (G-General, A-Architectural, I-Interiors) with consistent scales, north arrows, and key plans.',
          'Never leave orphan callout tags, overlapping dimensions, or unverified "TBD" notes in an issued set.',
          'Dimension to fixed structural gridlines or face-of-stud, never creating redundant dimension strings that conflict with tolerances.',
        ],
        checklist: [
          'Run a complete callout and sheet-index cross-check before every milestone PDF export',
          'Check lineweights and print legibility at half-size (11x17) since field crews frequently read half-size sets',
          'Verify all schedules (Doors, Finishes, Partitions) dynamically pull from verified model data',
        ],
        standardReferences: ['Uniform Drawing System (UDS)', 'Sheet Index QA'],
      },
      {
        id: 'jc-2',
        title: '02. Consultant Underlay Checks & Redline Discipline',
        durationMinutes: 10,
        summary:
          'Spot coordination clashes while modeling and turn QA/QC redlines into clean, buildable documents.',
        keyTakeaways: [
          'Keep Structural and MEP models linked live while detailing plans and RCPs to catch column intrusions, floor penetrations, and ceiling grid clashes as you model.',
          'Highlight completed redlines systematically (e.g., yellow = picked up, blue = question for PA) so no review mark is ever dropped.',
          'Raise questions immediately when a redline appears to conflict with code, ADA clearances, or another discipline.',
        ],
        checklist: [
          'Overlay structural column grids and shear walls against every floor plan and enlarged restroom/stair plan',
          'Confirm recessed fixtures, access panels, and soffits fit within actual modeled wall and ceiling cavities',
          'Return marked-up backcheck sets to the Project Architect for final verification',
        ],
        standardReferences: ['Redline Backcheck Protocol', 'Underlay Coordination'],
      },
      {
        id: 'jc-3',
        title: '03. Supporting CA: Sketches (SKs) & Shop Drawing Reviews',
        durationMinutes: 10,
        summary:
          'Build field fluency by seeing how studio drawings hold up during fabrication and installation.',
        keyTakeaways: [
          'When drafting an ASI or RFI sketch (SK), cloud every single change, include sheet/detail reference numbers, date it clearly, and keep the live BIM model synced.',
          'When assisting on shop drawing checks, verify dimensions, profiles, anchor clearances, finish codes, and adjacent trade interfaces against the Contract Documents.',
          'Attend site observation walks with the CA whenever possible, because seeing how your own details get built sharpens how you detail the next project.',
        ],
        checklist: [
          'Log every issued SK number sequentially and cross-reference its parent RFI or ASI',
          'Compare shop drawing hardware sets and swing directions door-by-door against the Door Schedule',
          'Flag any field discrepancy to the PA/CA immediately rather than emailing the contractor directly',
        ],
        standardReferences: ['SK Revision Control', 'Shop Drawing Checklist'],
      },
      {
        id: 'jc-4',
        title: '04. Drawing & Sheet Literacy for AECO Teams',
        durationMinutes: 12,
        summary:
          'Learn how a large construction drawing set is organized so newcomers can find any dimension, detail, revision, or schedule in seconds.',
        keyTakeaways: [
          'Every sheet follows the National CAD Standard (NCS) discipline prefix: G (General/Code), C (Civil), L (Landscape), A (Architectural), I (Interiors), S (Structural), M (Mechanical), E (Electrical), P (Plumbing), and FP (Fire Protection).',
          'Read the Title Block before reading the drawing: check the sheet number, issue purpose (Permit, Bid, IFC), revision delta table, north arrow, and graphic scale. Never scale dimensions off a half-size PDF with a ruler; rely on written dimensions and check for NTS (Not to Scale) diagrams.',
          'Trace details from macro to micro: structural gridlines locate columns and partitions, Match Lines split oversized floor plates across multiple sheets, Section and Detail Callout Bubbles give the detail number on top and target sheet number on the bottom (for example 4 / A502), and Revision Clouds with numbered triangles (deltas) isolate every post-issue change.',
        ],
        checklist: [
          'Verify every sheet Title Block shows the current issue date, revision delta, and matching entry on the G001 Sheet Index',
          'Cross-check every section cut, enlarged plan callout, and detail bubble so zero broken sheet references ship out',
          'Confirm keynotes, legends, match lines, and finish/door/window schedules match plan tags one-for-one',
        ],
        standardReferences: ['U.S. National CAD Standard (NCS)', 'AIA CAD Layer Guidelines', 'CSI UDS'],
      },
    ],
    scenarios: [
      {
        id: 'scen-jc-1',
        roleId: 'job-captain',
        roleTitle: 'Architectural Designer / Job Captain',
        phase: 'CD',
        situation:
          'While picking up a redline to shift a corridor wall by 6 inches to enlarge a conference room, you realize the shift narrows the corridor’s accessible door latch-side clearance below the 18-inch ADA minimum.',
        question: 'What should you do next?',
        options: [
          {
            id: 'a',
            label: 'Follow the redline literally because the senior architect drew it.',
            isCorrect: false,
            rationale:
              'Blindly executing a redline that introduces a code/ADA violation embeds a serious error into the permit set.',
          },
          {
            id: 'b',
            label: 'Flag the 18-inch latch-side clearance conflict immediately to the Project Architect with two quick layout options (shifting the door frame or adjusting the conference room wall step).',
            isCorrect: true,
            rationale:
              'Correct. Catching code issues early and bringing practical options to the PA saves the team from permit rejections and costly field rework.',
          },
          {
            id: 'c',
            label: 'Ignore the redline without telling anyone.',
            isCorrect: false,
            rationale:
              'Silently dropping a redline leaves the design intent unresolved and breaks studio QA/QC trust.',
          },
        ],
      },
      {
        id: 'scen-jc-2',
        roleId: 'job-captain',
        roleTitle: 'Architectural Designer / Job Captain',
        phase: 'CA',
        situation:
          'A junior team member opens a half-size printed PDF of Floor Plan A102, sees a section bubble reading "3 / A301" inside a revision cloud marked with Delta 2, and uses an architect’s scale ruler directly on the print to answer a contractor’s clearance question.',
        question: 'What two drawing-literacy habits must be corrected immediately?',
        options: [
          {
            id: 'a',
            label: 'Never scale a printed or PDF drawing with a ruler (half-size prints distort scale; verify written dimensions or model data), and check the Title Block revision table for Delta 2 plus Detail 3 on Sheet A301 before answering.',
            isCorrect: true,
            rationale:
              'Correct. Scaling off prints causes field layout errors, and checking the Revision Delta table plus the referenced section detail confirms whether the geometry already changed in Addendum or Bulletin 2.',
          },
          {
            id: 'b',
            label: 'Ask the contractor to look at sheet S301 instead because section bubbles always point to structural drawings.',
            isCorrect: false,
            rationale:
              'A301 is an Architectural building section sheet (A prefix), not a Structural sheet (S prefix).',
          },
          {
            id: 'c',
            label: 'Ignore the revision cloud because deltas only track internal studio markups.',
            isCorrect: false,
            rationale:
              'Revision clouds and numbered deltas formally identify post-issue changes in Addenda, Bulletins, ASIs, and Permit Revisions.',
          },
        ],
      },
    ],
  },
  {
    id: 'owner-representative',
    code: 'OWN',
    title: 'Owner / Owner’s Representative',
    category: 'external-partners',
    categoryLabel: 'External AECO Partners',
    firmSide: 'External AECO Partner',
    headline: 'Project sponsor defining business requirements, capital funding, delivery method, and lifecycle operational outcomes.',
    overview:
      'Every AECO project begins and ends with the Owner (often assisted by an Owner’s Representative or Development Manager on complex capital projects). Understanding the Owner’s responsibilities under standard agreements (providing site surveys, geotechnical reports, timely approvals, funding verification, and clear Owner’s Project Requirements) helps architecture firms manage expectations and avoid project bottlenecks.',
    estimatedMinutes: 25,
    primaryPhases: ['PD', 'SD', 'DD', 'BN', 'CA', 'OP'],
    keyArtifacts: [
      'Owner’s Project Requirements (OPR) & Capital Budget',
      'ALTA Site Survey, Geotechnical & Environmental Reports',
      'Prime Contracts (Design & Construction) and Delivery Method Selection',
      'Executed Phase Approvals, Change Orders & Certificate of Occupancy',
    ],
    owns: [
      'Establishing program goals, project budget, delivery method (DBB, CMAR, Design-Build, IPD), and schedule',
      'Furnishing legal site surveys, geotechnical investigations, hazardous material reports, and structural testing',
      'Rendering timely written phase approvals, Change Order executions, and Contractor payments',
      'Operating and maintaining the completed facility post-handover',
    ],
    doesNotOwn: [
      'Professional architectural/engineering design seals or contractor field means & methods',
    ],
    phaseEngagement: [
      { phase: 'PD', intensity: 3, focus: 'Define OPR, capital budget, delivery model, and procure design/precon teams.' },
      { phase: 'SD', intensity: 3, focus: 'Approve conceptual direction, program area, and preliminary cost alignment.' },
      { phase: 'DD', intensity: 2, focus: 'Approve major building systems, finishes, and updated cost reconciliation.' },
      { phase: 'CD', intensity: 1, focus: 'Review Division 00 procurement terms and authorize permit/bid release.' },
      { phase: 'BN', intensity: 3, focus: 'Approve GMP/bid award and execute Owner-Contractor Agreement.' },
      { phase: 'CA', intensity: 2, focus: 'Attend OAC meetings, execute Change Orders, fund certified Pay Apps.' },
      { phase: 'OP', intensity: 3, focus: 'Take beneficial occupancy, onboard FM team, and track warranty performance.' },
    ],
    modules: [
      {
        id: 'own-1',
        title: '01. Project Delivery Methods & Contractual Relationships',
        durationMinutes: 12,
        summary:
          'Understand how the Owner’s chosen delivery model reshapes risk, contracts, and communication across the AECO team.',
        keyTakeaways: [
          'Design-Bid-Build (DBB): Sequential design then low-bid construction; separate Owner contracts with Architect and GC.',
          'CM at Risk (CMAR): Construction Manager joins early during SD/DD for preconstruction estimating and constructability, later locking a Guaranteed Maximum Price (GMP).',
          'Design-Build (DB): Single contract between Owner and Design-Builder; the Architect often works as a sub-consultant to the Contractor (requiring heightened awareness of who the legal client is).',
        ],
        checklist: [
          'Verify the exact project delivery method and contract family (AIA, ConsensusDocs, EJCDC) at kickoff',
          'Map formal lines of contractual communication, especially when an Owner’s Rep acts as intermediary',
          'Confirm who holds direct contracts for geotechnical, environmental, and special inspection testing',
        ],
        standardReferences: ['DBB / CMAR / Design-Build / IPD', 'AIA B101 Article 5'],
      },
      {
        id: 'own-2',
        title: '02. Owner-Furnished Information & Decision Governance',
        durationMinutes: 13,
        summary:
          'Recognize what information the Owner must furnish so the architecture team does not absorb hidden site or legal risk.',
        keyTakeaways: [
          'Under AIA B101 Article 5, the Owner furnishes boundary/topographic surveys, geotechnical reports, legal descriptions, and environmental assessments, and the Architect is entitled to rely on their accuracy.',
          'Confirm the Owner’s designated representative who holds binding authority to approve design milestones and Change Orders.',
          'Establish realistic Owner review windows in the master schedule so stakeholder feedback loops do not stall permit submissions.',
        ],
        checklist: [
          'Request ALTA survey, geotech report, and existing as-built drawings during Pre-Design',
          'Document a single authorized Owner Decision-Maker in the Project Work Plan',
          'Present cost, schedule, and operational lifecycle impacts clearly at every decision gate',
        ],
        standardReferences: ['AIA B101 §5.1–5.11', 'OPR Document'],
      },
    ],
    scenarios: [
      {
        id: 'scen-own-1',
        roleId: 'owner-representative',
        roleTitle: 'Owner / Owner’s Representative',
        phase: 'PD',
        situation:
          'An Owner wants to save $18,000 during Pre-Design by skipping a site geotechnical investigation and asking the Architect and Structural Engineer to "just assume standard soil bearing capacity."',
        question: 'How should the architecture firm address this Owner request?',
        options: [
          {
            id: 'a',
            label: 'Agree verbally and assume 3,000 psf soil bearing to keep the project moving.',
            isCorrect: false,
            rationale:
              'Unverified soil assumptions expose the project to severe foundation redesign, structural settlement, and litigation.',
          },
          {
            id: 'b',
            label: 'Explain in writing why a geotechnical report is an Owner-furnished prerequisite under standard agreements, detailing the foundation cost and structural risks of proceeding without soil borings.',
            isCorrect: true,
            rationale:
              'Correct. Educating the Owner on their Article 5 responsibilities, and documenting the risk clearly in writing, protects both the building’s safety and the design team’s standard of care.',
          },
          {
            id: 'c',
            label: 'Pay for the geotechnical borings out of the architectural design fee.',
            isCorrect: false,
            rationale:
              'Subsurface investigations carry distinct liability and belong under direct Owner contract with a licensed geotechnical firm.',
          },
        ],
      },
    ],
  },
  {
    id: 'structural-mep-consultants',
    code: 'ENG',
    title: 'Structural & MEPFP Consultants',
    category: 'external-partners',
    categoryLabel: 'External AECO Partners',
    firmSide: 'External AECO Partner',
    headline: 'Licensed engineering partners designing gravity/lateral structures, mechanical, electrical, plumbing, and fire protection systems.',
    overview:
      'Architecture firms work closely with a group of consulting engineers: Structural, Mechanical, Electrical, Plumbing, Fire Protection (MEPFP), Civil, Landscape, Acoustic, and Envelope specialists. Typically contracted under the Architect via AIA C401 (or directly by the Owner), these engineers write the Basis of Design, size core systems, produce stamped engineering drawings and specs, and review trade submittals during CA.',
    estimatedMinutes: 30,
    primaryPhases: ['SD', 'DD', 'CD', 'CA'],
    keyArtifacts: [
      'Engineering Basis of Design (BOD) Narratives',
      'Structural Framing, Foundation & Lateral Systems (S-Series)',
      'MEPFP Plans, Risers, Schedules & Energy Models (M/E/P/FP)',
      'Engineering RFI Responses, Submittal Reviews & Structural Observation Reports',
    ],
    owns: [
      'Engineering calculations, code compliance, and professional PE seals for their respective disciplines',
      'Sizing structural grids, floor-to-floor clearances, mechanical rooms, electrical closets, and risers',
      'Reviewing discipline-specific RFIs, shop drawings, and deferred engineering submittals during CA',
      'Performing required structural observations or MEP site inspections at critical milestones',
    ],
    doesNotOwn: [
      'Direct contractual authority over the General Contractor or Owner budget allocation',
      'Architectural space planning or aesthetic finish selection',
    ],
    phaseEngagement: [
      { phase: 'PD', intensity: 1, focus: 'Assess utility capacity, structural framing options, and site civil feasibility.' },
      { phase: 'SD', intensity: 2, focus: 'Author Basis of Design, framing system comparison, and preliminary shaft/room sizing.' },
      { phase: 'DD', intensity: 3, focus: 'Size all primary beams, ducts, panels, risers, and run energy/load models.' },
      { phase: 'CD', intensity: 3, focus: 'Complete stamped calculations, drawings, CSI technical specs, and clash resolution.' },
      { phase: 'BN', intensity: 2, focus: 'Answer engineering bidder questions and evaluate equipment substitutions.' },
      { phase: 'CA', intensity: 2, focus: 'Review trade shop drawings, answer technical RFIs, conduct milestone site walks.' },
      { phase: 'OP', intensity: 1, focus: 'Support Commissioning Agent during functional performance testing.' },
    ],
    modules: [
      {
        id: 'eng-1',
        title: '01. Integrating Structural & MEPFP Systems Early',
        durationMinutes: 15,
        summary:
          'Prevent late-stage architectural compromises by locking structural grids, shafts, and MEP spaces during SD and DD.',
        keyTakeaways: [
          'Lock floor-to-floor heights early by summing finish floor + structural slab/beam depth + MEP trunk zone + ceiling assembly.',
          'Allocate generous, accessible mechanical, electrical, telecom (IDF/MDF), and fire pump rooms early, since shrinking MEP rooms in CD causes cascading code clearance violations (e.g., NEC working clearances).',
          'Clarify who designs "delegated" vs. "engineered" systems (e.g., fire sprinkler layouts are frequently performance-specified for NICET/PE contractor layout).',
        ],
        checklist: [
          'Hold a joint SD Basis of Design alignment session across Architecture, Structural, and MEPFP',
          'Confirm NEC electrical room clearances, double-door equipment removal paths, and acoustic isolation',
          'Verify Civil site utility invert elevations match Plumbing exit depths before DD sign-off',
        ],
        standardReferences: ['AIA C401', 'Basis of Design (BOD)', 'NEC / ASHRAE'],
      },
      {
        id: 'eng-2',
        title: '02. Managing Consultant Handoffs During Bidding & CA',
        durationMinutes: 15,
        summary:
          'Coordinate technical RFIs, shop drawings, and site visits smoothly across the prime-consultant relationship.',
        keyTakeaways: [
          'Route all engineering RFIs and submittals through the Architect’s CA log so the prime design firm maintains complete visibility and cross-discipline alignment.',
          'Check architectural impacts of every engineering RFI response (e.g., an added structural brace or enlarged duct soffit that impacts a door or window).',
          'Schedule required consultant site visits well ahead of concrete pours, steel erection, and above-ceiling cover-up.',
        ],
        checklist: [
          'Assign clear consultant turnaround targets (e.g., 5 business days inside a 10-day overall SLA)',
          'Cross-check consultant submittal comments for architectural conflicts before returning to the GC',
          'Verify Special Inspection reports (IBC Chapter 17) are distributed to both the Structural Engineer and AHJ',
        ],
        standardReferences: ['IBC Chapter 17', 'Consultant RFI Routing'],
      },
    ],
    scenarios: [
      {
        id: 'scen-eng-1',
        roleId: 'structural-mep-consultants',
        roleTitle: 'Structural & MEPFP Consultants',
        phase: 'CA',
        situation:
          'The Mechanical Engineer replies directly to a Mechanical Subcontractor’s RFI by approving a 6-inch larger rooftop unit and shifting its curb 4 feet closer to the roof parapet, without copying the Architect.',
        question: 'Why is bypassing the Architect’s CA channel risky in this scenario?',
        options: [
          {
            id: 'a',
            label: 'It is fine because HVAC equipment is purely a mechanical issue.',
            isCorrect: false,
            rationale:
              'Shifting and enlarging rooftop equipment affects structural roof framing, architectural sightlines/parapet screening, acoustic transfer, and roof warranty flashing.',
          },
          {
            id: 'b',
            label: 'Enlarging and relocating rooftop equipment directly affects structural roof framing loads, parapet sightline screening, electrical feeder sizing, and roof flashing, requiring coordinated review through the Architect/CA.',
            isCorrect: true,
            rationale:
              'Correct. In AECO delivery, no discipline operates in isolation. Routing technical responses through the CA ensures Structural, Electrical, and Architectural impacts are verified before field execution.',
          },
          {
            id: 'c',
            label: 'Only the General Contractor needs to know about rooftop unit sizes.',
            isCorrect: false,
            rationale:
              'Structural load capacity and zoning visual screening compliance cannot be verified by the GC alone.',
          },
        ],
      },
    ],
  },
  {
    id: 'general-contractor',
    code: 'GC',
    title: 'General Contractor / Construction Manager',
    category: 'external-partners',
    categoryLabel: 'External AECO Partners',
    firmSide: 'External AECO Partner',
    headline: 'Builder owning construction means and methods, trade buyout, master schedule, jobsite safety, and physical delivery.',
    overview:
      'The General Contractor (GC) or Construction Manager (CM) builds the project from the Contract Documents. Working under a direct contract with the Owner (such as AIA A101/A102/A133 + A201), the GC owns jobsite safety, construction means and methods, subcontractor buyout, critical-path scheduling, quality control, submittal coordination, and warranty work.',
    estimatedMinutes: 30,
    primaryPhases: ['SD', 'DD', 'BN', 'CA', 'OP'],
    keyArtifacts: [
      'Preconstruction Cost Estimates & Constructability Reviews (CMAR)',
      'Master Critical Path Schedule (CPM) & Logistics Plan',
      'Trade Submittal Packages, RFIs & Change Order Proposals (PCOs)',
      'Applications for Payment (G702/G703), As-Builts & O&M Closeout Package',
    ],
    owns: [
      'Sole responsibility for construction means, methods, techniques, sequences, and jobsite safety',
      'Subcontractor bidding, buyout, field supervision, and trade-to-trade coordination (including MEP clash sign-off)',
      'Reviewing and stamping every subcontractor submittal for field verification before sending to the Architect',
      'Maintaining accurate field record drawings (as-builts) and executing punch list and warranty corrections',
    ],
    doesNotOwn: [
      'Unilaterally altering architectural design intent or waiving building code requirements',
      'Certifying their own Applications for Payment without Architect/Owner review',
    ],
    phaseEngagement: [
      { phase: 'PD', intensity: 1, focus: 'Early market/escalation advice (if engaged under CMAR/Design-Build).' },
      { phase: 'SD', intensity: 2, focus: 'Order-of-magnitude estimating and site logistics feasibility (CMAR).' },
      { phase: 'DD', intensity: 2, focus: 'Detailed cost reconciliation, long-lead procurement planning, VE options.' },
      { phase: 'CD', intensity: 2, focus: 'Constructability review, early bid packages, and GMP preparation.' },
      { phase: 'BN', intensity: 3, focus: 'Trade buyout, bid leveling, and executing Construction Contract.' },
      { phase: 'CA', intensity: 3, focus: 'Full construction execution, trade coordination, safety, RFIs, submittals, billing.' },
      { phase: 'OP', intensity: 2, focus: 'Punch list completion, commissioning support, O&M turnover, 1-year warranty.' },
    ],
    modules: [
      {
        id: 'gc-1',
        title: '01. Means, Methods, Safety & Subcontractor Coordination',
        durationMinutes: 15,
        summary:
          'Clarify the bright legal line between the Design Team’s Contract Documents and the Contractor’s execution obligations.',
        keyTakeaways: [
          'Under AIA A201 Article 3, the Contractor is solely responsible for construction means, methods, sequencing, temporary shoring, and OSHA jobsite safety.',
          'The Contractor must review the Contract Documents carefully and report discovered errors or inconsistencies promptly via RFI rather than building known defects.',
          'During construction, the GC leads multi-trade BIM/shop drawing coordination (LOD 400) so ducts, pipes, and conduits fit within the design tolerances.',
        ],
        checklist: [
          'Hold a collaborative Pre-Construction Kickoff aligning RFI, submittal, and OAC protocols',
          'Confirm the GC maintains a realistic Submittal Schedule prioritized by long-lead procurement items',
          'Verify trade coordination sign-offs are completed prior to above-ceiling rough-in',
        ],
        standardReferences: ['AIA A201 Article 3', 'CPM Schedule', 'LOD 400 Trade Coordination'],
      },
      {
        id: 'gc-2',
        title: '02. Constructive OAC Partnerships & Cost Transparency',
        durationMinutes: 15,
        summary:
          'Collaborate with the GC during Preconstruction and OAC meetings to solve field problems before they escalate into claims.',
        keyTakeaways: [
          'Early CMAR involvement catches long-lead bottlenecks (switchgear, chillers, glazing) months before permit issuance.',
          'Evaluate Proposed Change Orders (PCOs) objectively by checking unit quantities, labor hours, agreed markups, and verifiable critical-path schedule impact.',
          'Fast, clear RFI answers from the design team usually lead to straight, fair pricing from the builder.',
        ],
        checklist: [
          'Review a 3-week look-ahead schedule at every OAC meeting to anticipate upcoming mockups and inspections',
          'Require itemized labor, material, equipment, and subcontractor backup on all PCOs',
          'Track Notice-to-Proceed and Substantial Completion dates against approved weather/change extensions',
        ],
        standardReferences: ['OAC Agenda', 'AIA G701 Change Order', '3-Week Look-Ahead'],
      },
    ],
    scenarios: [
      {
        id: 'scen-gc-1',
        roleId: 'general-contractor',
        roleTitle: 'General Contractor / Construction Manager',
        phase: 'CA',
        situation:
          'At a weekly OAC meeting, the GC submits a lump-sum $64,000 Change Order Proposal with a single line reading "Additional framing and electrical per ASI-07" and requests a 14-day schedule extension, without backup.',
        question: 'How should the Architect/CA and Owner’s Rep evaluate this proposal?',
        options: [
          {
            id: 'a',
            label: 'Approve it immediately to maintain goodwill on site.',
            isCorrect: false,
            rationale:
              'Unverified lump-sum proposals violate contract cost substantiation rules and expose the Owner to arbitrary overcharges.',
          },
          {
            id: 'b',
            label: 'Request an itemized breakdown of labor, material quantities, subcontractor quotes, and contractual overhead/profit markups per AIA A201, plus a fragnet demonstrating actual critical-path schedule impact.',
            isCorrect: true,
            rationale:
              'Correct. Standard General Conditions require verifiable cost substantiation and proof that a change affects the critical path (not float) before granting time extensions.',
          },
          {
            id: 'c',
            label: 'Reject any cost associated with ASI-07 permanently without reviewing actual scope changes.',
            isCorrect: false,
            rationale:
              'If ASI-07 inadvertently added measurable scope beyond the Contract Documents, the Contractor has a contractual right to fair, documented compensation.',
          },
        ],
      },
    ],
  },
  {
    id: 'commissioning-fm',
    code: 'CxA/FM',
    title: 'Commissioning Agent & Facility Manager',
    category: 'external-partners',
    categoryLabel: 'External AECO Partners',
    firmSide: 'External AECO Partner',
    headline: 'Verify that building systems perform as designed and hand operations teams clean data for day-one maintenance.',
    overview:
      'The "O" in AECO (Operations) represents roughly 75–80% of a building’s total lifecycle cost. The independent Commissioning Agent (CxA) verifies that HVAC, lighting, controls, and building envelope assemblies actually perform according to the Owner’s Project Requirements (OPR), while the Facility Manager (FM) takes the keys at handover to operate, maintain, and optimize the asset for decades.',
    estimatedMinutes: 25,
    primaryPhases: ['PD', 'DD', 'CD', 'CA', 'OP'],
    keyArtifacts: [
      'Commissioning Plan & Design Review Logs',
      'Pre-Functional Checklists & Functional Performance Tests (FPT)',
      'Systems Manual, O&M Manuals & Training Videos',
      'COBie Asset Register, CMMS Data & 10-Month Warranty Review',
    ],
    owns: [
      'Verifying that design documents and installed building systems satisfy the OPR and Basis of Design',
      'Witnessing functional performance testing (heating, cooling, economizer, fire/smoke, envelope blower-door/water tests)',
      'Validating O&M manuals, operator training, and digital asset data (COBie/CMMS) for long-term maintenance',
      'Leading seasonal testing and 10-month pre-warranty-expiration reviews during Operations',
    ],
    doesNotOwn: [
      'Designing architectural or engineering systems or directing contractor corrective labor',
    ],
    phaseEngagement: [
      { phase: 'PD', intensity: 2, focus: 'Help Owner formalize measurable OPR performance targets and FM maintainability standards.' },
      { phase: 'SD', intensity: 1, focus: 'Review conceptual maintainability, metering, and energy goals.' },
      { phase: 'DD', intensity: 2, focus: 'Perform Cx design review on BOD, controls sequences, and equipment access.' },
      { phase: 'CD', intensity: 2, focus: 'Review Commissioning specs (Div 01 91 00), envelope testing, and COBie schema.' },
      { phase: 'BN', intensity: 0, focus: 'Clarify commissioning responsibilities for bidders if requested.' },
      { phase: 'CA', intensity: 3, focus: 'Review controls submittals, witness start-ups, execute Functional Performance Tests.' },
      { phase: 'OP', intensity: 3, focus: 'Finalize Systems Manual, train FM staff, run seasonal and 10-month warranty tests.' },
    ],
    modules: [
      {
        id: 'cx-1',
        title: '01. Whole-Building & Envelope Commissioning',
        durationMinutes: 12,
        summary:
          'Engage Commissioning early, from OPR through seasonal testing, to prevent day-one comfort, moisture, and energy failures.',
        keyTakeaways: [
          'Commissioning starts in Pre-Design and continues through seasonal testing so systems are verified against the OPR at every stage.',
          'Building Enclosure Commissioning (BECx) tests air-barrier continuity, window water penetration (AAMA/ASTM), and thermal bridging before interior drywall closes up the wall.',
          'Include explicit commissioning participation requirements in CSI Division 01 91 00 and Divisions 07, 22, 23, and 26 so contractors price testing time fairly.',
        ],
        checklist: [
          'Incorporate CxA DD/CD design review comments on equipment maintenance clearances and sequence of operations',
          'Schedule envelope water/air mockup tests early enough to fix detailing before full facade production',
          'Track Commissioning Issues Log items to closure alongside the architectural Punch List',
        ],
        standardReferences: ['ASHRAE Guideline 0', 'ASTM E2813 (BECx)', 'CSI 01 91 00'],
      },
      {
        id: 'cx-2',
        title: '02. Turnover Readiness, Digital Handover & Lifecycle Operations',
        durationMinutes: 13,
        summary:
          'Deliver structured O&M data, verified asset registers, and recorded operator training at turnover.',
        keyTakeaways: [
          'Involve the Facility Manager during DD/CD to check valve access, filter replacement clearances, roof tie-offs, and standardized consumables.',
          'Ensure O&M manuals, warranties, Test & Balance (TAB) reports, and COBie asset spreadsheets are delivered and verified BEFORE final retainage release.',
          'Conduct a 10-to-11 month post-occupancy walkthrough before the Contractor’s standard 1-year correction period expires.',
        ],
        checklist: [
          'Verify recorded Owner/FM training sessions on BMS controls, life-safety, and specialty finishes',
          'Confirm asset tags in the field match the COBie / CMMS handover schedule',
          'Calendar the 10-month warranty walkthrough and opposite-season HVAC functional test',
        ],
        standardReferences: ['NBIMS-US COBie', 'ASHRAE Guideline 1.4 (Systems Manual)', 'AIA A201 §12.2'],
      },
    ],
    scenarios: [
      {
        id: 'scen-cx-1',
        roleId: 'commissioning-fm',
        roleTitle: 'Commissioning Agent & Facility Manager',
        phase: 'OP',
        situation:
          'The building achieves Substantial Completion in July during peak summer cooling. All cooling sequences pass Functional Performance Testing, and the Contractor asks to close out commissioning completely.',
        question: 'What critical AECO Operations best practice should the CxA and Architect uphold?',
        options: [
          {
            id: 'a',
            label: 'Sign off on full commissioning completion because summer cooling worked properly.',
            isCorrect: false,
            rationale:
              'Heating coils, freeze stats, economizer winter modes, and dehumidification transitions cannot be accurately verified under peak summer loads alone.',
          },
          {
            id: 'b',
            label: 'Accept seasonal deferral for winter heating/economizer tests, schedule opposite-season Functional Performance Testing, and conduct a 10-month pre-warranty review before the 1-year correction period expires.',
            isCorrect: true,
            rationale:
              'Correct. Deferred seasonal testing and a 10-month warranty walkthrough ensure building systems perform across the full climate cycle while contractual remedies remain active.',
          },
          {
            id: 'c',
            label: 'Delay Certificate of Occupancy until January so heating can be tested first.',
            isCorrect: false,
            rationale:
              'Holding up Owner occupancy for six months is unnecessary when contracts explicitly provide for deferred seasonal commissioning.',
          },
        ],
      },
    ],
  },

  // 13. INTERIOR DESIGNER / FF&E PLANNER
  {
    id: 'interior-designer',
    code: 'ID',
    title: 'Interior Designer / FF&E Planner',
    category: 'design-technical',
    categoryLabel: 'Design & Technical',
    firmSide: 'Internal Firm Role',
    headline: 'Leads interior architecture, finish palettes, custom millwork, accessibility clearances, and furniture/equipment (FF&E) procurement.',
    overview:
      'On large commercial, healthcare, hospitality, and higher-education buildings, Interior Designers run a parallel technical workstream (I-series sheets) tightly tied to core-and-shell architecture, lighting, acoustics, and Owner procurement. They separate what the General Contractor builds under the construction contract from Owner-Furnished (OFOI / OFCI) furniture and equipment.',
    estimatedMinutes: 30,
    primaryPhases: ['SD', 'DD', 'CD', 'CA'],
    keyArtifacts: [
      'I-Series Interior Elevations & Enlarged Plans',
      'Room Finish & Material Schedules',
      'Custom Millwork & Casework Details',
      'FF&E Specification Book & Procurement Matrix',
      'OFCI / OFOI Responsibility Matrix',
    ],
    owns: [
      'Interior material palettes, durability ratings, flame-spread compliance, and Room Finish Schedules',
      'Interior elevations, reception/feature millwork detailing, and reflected ceiling alignment with lighting and diffusers',
      'Furniture, Fixtures & Equipment (FF&E) layouts, power/data floor-box coordination, and Owner procurement packages',
      'Finish sample review, stone/wood mockups, and interior punch walks during CA',
    ],
    doesNotOwn: [
      'Primary base-building structural framing or exterior envelope waterproofing',
      'MEP engineering load calculations (provides equipment heat loads and outlet counts to MEP)',
      'Commercial purchasing contracts for Owner-procured furniture unless explicitly retained as procurement agent',
    ],
    phaseEngagement: [
      { phase: 'PD', intensity: 1, focus: 'Workplace strategy, space standards & test fits' },
      { phase: 'SD', intensity: 2, focus: 'Interior blocking, finish concepts & mood boards' },
      { phase: 'DD', intensity: 3, focus: 'Finish schedules, RCP alignment, millwork & FF&E budget' },
      { phase: 'CD', intensity: 3, focus: 'I-series sheets, Div 09/12 specs & OFCI matrix' },
      { phase: 'BN', intensity: 1, focus: 'Finish alternates, millwork bidder questions & VE' },
      { phase: 'CA', intensity: 2, focus: 'Finish/millwork submittals, mockups & FF&E install' },
      { phase: 'OP', intensity: 1, focus: 'Move-in punch list & post-occupancy adjustments' },
    ],
    modules: [
      {
        id: 'id-1',
        title: '01. Interior Architecture, Finish Schedules & Millwork Detailing',
        durationMinutes: 10,
        summary:
          'Turn conceptual finish palettes into clear, buildable I-series drawings and Division 09/12 specifications.',
        keyTakeaways: [
          'Every material code (PT-1, CPT-2, WD-3, PLAM-1) must align across the Finish Legend, Room Finish Schedule, Interior Elevations, and CSI Division 09 specifications with zero orphan codes.',
          'Coordinate architectural millwork (AWI Quality Standards: Economy, Custom, Premium) early with blocking inside stud walls, countertop stone slab weights, and under-counter ADA knee clearances.',
          'Verify flame-spread and smoke-developed ratings (ASTM E84 Class A/B/C), slip resistance (DCOF for wet tile), and cleanability/chemical resistance in healthcare or lab environments.',
        ],
        checklist: [
          'Cross-check every finish tag on interior plans against the Material Legend and Division 09 specs',
          'Show concealed in-wall wood or steel backing/blocking locations for heavy wall-hung casework and monitors',
          'Coordinate recessed floor transitions where carpet tile meets stone, terrazzo, or resilient flooring',
        ],
        standardReferences: ['AWI Architectural Woodwork Standards', 'CSI Division 09 & 12', 'ASTM E84'],
      },
      {
        id: 'id-2',
        title: '02. Reflected Ceiling Plans, Lighting, Acoustics & Accessibility',
        durationMinutes: 10,
        summary:
          'Coordinate the ceiling plane, acoustic privacy, and accessible clearances where interior design meets MEP engineering.',
        keyTakeaways: [
          'The Reflected Ceiling Plan (RCP) is the primary clash zone for interiors: align light fixtures, linear air diffusers, fire sprinklers, exit signs, speakers, and ceiling-grid seams intentionally.',
          'Acoustic privacy requires matching wall partition STC ratings, door perimeter seals/drop seals, and ceiling NRC/CAC ratings so sound does not flank over partial-height walls through open return plenums.',
          'Verify ADA/ANSI A117.1 reach ranges, 60-inch turning circles, accessible reception counter heights (36 inches max), and protruding-object limits (4 inches max projection along circulation paths).',
        ],
        checklist: [
          'Overlay MEP diffuser and sprinkler layouts onto architectural RCPs before 50% CD freeze',
          'Check wall-to-deck acoustic isolation around conference rooms, exam rooms, and HR offices',
          'Confirm all wall-mounted sconces, signage, and drinking fountains meet 4-inch protruding-object rules',
        ],
        standardReferences: ['ADA / ANSI A117.1', 'NRC / STC / CAC Acoustics', 'NCS I-Series Sheets'],
      },
      {
        id: 'id-3',
        title: '03. FF&E Procurement & OFCI / OFOI Coordination',
        durationMinutes: 10,
        summary:
          'Prevent costly gap-scope fights between the General Contractor and the Owner’s furniture/equipment vendors.',
        keyTakeaways: [
          'Define every piece of furniture and equipment in a Responsibility Matrix using four clear codes: CFCI (Contractor Furnished, Contractor Installed), OFCI (Owner Furnished, Contractor Installed), OFOI (Owner Furnished, Owner Installed), and NIC (Not in Contract).',
          'Long-lead furniture systems, custom lighting, and lab/medical equipment often require 16 to 28 weeks; procurement must start months before Substantial Completion while still coordinating power/data rough-ins.',
          'Require early cut sheets for OFCI items (such as owner-bought appliances, AV displays, or sterilizers) during DD/CD so the GC includes proper plumbing rough-ins, dedicated circuits, and structural backing in the base bid.',
        ],
        checklist: [
          'Publish a single OFCI/OFOI/CFCI Equipment & Furniture Responsibility Matrix in Division 01',
          'Verify floor-box power and low-voltage locations against conference table legs and workstation spines',
          'Coordinate freight elevator dimensions, loading dock clearances, and post-CO furniture delivery staging with the GC and Owner',
        ],
        standardReferences: ['OFCI / OFOI / CFCI Matrix', 'FF&E Procurement Schedule', 'CSI Division 11 & 12'],
      },
    ],
    scenarios: [
      {
        id: 'scen-id-1',
        roleId: 'interior-designer',
        roleTitle: 'Interior Designer / FF&E Planner',
        phase: 'CD',
        situation:
          'The Owner decides to buy 40 commercial coffee brewers and under-counter ice makers directly from a vendor (OFCI) to save markup, and asks to drop them from the architectural drawings.',
        question: 'What must the Interior Designer and Project Architect do before issuing Construction Documents?',
        options: [
          {
            id: 'a',
            label: 'Remove the equipment completely from the drawings since the Owner is buying them directly.',
            isCorrect: false,
            rationale:
              'Removing OFCI equipment leaves out water lines, floor drains, dedicated electrical circuits, and cabinet ventilation, triggering expensive wall-opening Change Orders during CA.',
          },
          {
            id: 'b',
            label: 'Keep the equipment shown dashed/tagged as OFCI on plans and elevations, obtain exact vendor cut sheets for MEP rough-ins, and log delivery and installation duties clearly in the Responsibility Matrix.',
            isCorrect: true,
            rationale:
              'Correct. OFCI items are bought by the Owner but roughed-in and installed by the Contractor. Drawings and specs must still detail all utility connections, clearances, and delivery dates.',
          },
          {
            id: 'c',
            label: 'Let the Owner’s vendor coordinate rough-ins with the plumber during construction.',
            isCorrect: false,
            rationale:
              'Unpriced rough-ins discovered during construction become Change Orders and delay casework fabrication.',
          },
        ],
      },
    ],
  },

  // 14. PROJECT DOCUMENT CONTROLLER / PIM COORDINATOR
  {
    id: 'document-controller',
    code: 'DC',
    title: 'Document Controller / PIM Coordinator',
    category: 'leadership-pm',
    categoryLabel: 'Leadership & PM',
    firmSide: 'Internal Firm Role',
    headline: 'Maintains Project Information Management (PIM), formal transmittals, drawing issue registers, email filing, and legal record retention.',
    overview:
      'Large projects generate tens of thousands of drawings, emails, submittals, sketches, and meeting records across dozens of companies. The Document Controller (or PIM Coordinator) manages the shared record system for the project team so every issued sheet is traceable, project emails are filed out of personal inboxes, action items close on time, and the firm holds a complete legal archive.',
    estimatedMinutes: 30,
    primaryPhases: ['PD', 'SD', 'DD', 'CD', 'BN', 'CA', 'OP'],
    keyArtifacts: [
      'Project Information Management (PIM) Plan',
      'Formal Transmittal Log & Receipts',
      'Drawing Issue Register & Revision Matrix',
      'Project Email Archive & Action-Item Log',
      'Closeout Archive & Legal Hold Record',
    ],
    owns: [
      'Folder structure, U.S. National CAD Standard (NCS) file naming conventions, and shared project portal access permissions',
      'Issuing and logging formal Transmittals for every milestone set, Addendum, Bulletin, ASI, and model transfer',
      'Maintaining the Master Drawing Issue Register showing every sheet’s current revision, date, and distribution history',
      'Project email filing hygiene, Action-Item Log follow-up, and statutory archive retention at closeout',
    ],
    doesNotOwn: [
      'Technical engineering calculations or architectural detailing decisions',
      'Contractual approval of Change Orders or Pay Applications (tracks and routes them cleanly)',
      'Legal advice on claim merits (preserves the factual record for Principals and legal counsel)',
    ],
    phaseEngagement: [
      { phase: 'PD', intensity: 2, focus: 'Set up PIM directory, naming rules & project email archive' },
      { phase: 'SD', intensity: 2, focus: 'Log milestone transmittals & client sign-off records' },
      { phase: 'DD', intensity: 2, focus: 'Track consultant model/drawing exchanges & review comments' },
      { phase: 'CD', intensity: 3, focus: 'Control Permit, Bid & Addendum drawing issue registers' },
      { phase: 'BN', intensity: 3, focus: 'Verify Conformed IFC baseline & formal distribution receipts' },
      { phase: 'CA', intensity: 3, focus: 'Log RFIs, submittals, ASIs, email records & action items' },
      { phase: 'OP', intensity: 3, focus: 'Compile final closeout archive & legal record retention' },
    ],
    modules: [
      {
        id: 'dc-1',
        title: '01. Project Information Management (PIM) & Project Email Filing',
        durationMinutes: 10,
        summary:
          'Keep critical project decisions accessible to the whole team instead of trapped inside individual email inboxes.',
        keyTakeaways: [
          'Project Information Management (PIM) covers every non-model project record: emails, transmittals, meeting minutes, field photos, RFIs, submittals, contracts, and PDF sets.',
          'Email is still where thousands of informal AECO decisions happen. Filing project emails weekly (or automatically by project number) into a shared searchable project record prevents catastrophic knowledge loss when staff leave or a dispute arises five years later.',
          'Enforce consistent file naming (ProjectCode-Originator-Discipline-Sheet-Revision) so nobody uploads "Final_FINAL_v3_revised.pdf" into a bid or permit folder.',
        ],
        checklist: [
          'Establish standard project folder taxonomy and file-naming rules during Pre-Design kickoff',
          'File all scope, cost, code, and Owner-direction emails into the shared project archive within 48 hours',
          'Audit external user permissions monthly so departed subcontractors or bidders lose shared portal access promptly',
        ],
        standardReferences: ['AIA G201 (Digital Data Protocol)', 'Project Information Management (PIM)', 'U.S. National CAD Standard (NCS)'],
      },
      {
        id: 'dc-2',
        title: '02. Formal Transmittals & Master Drawing Issue Registers',
        durationMinutes: 10,
        summary:
          'Create an indisputable audit trail of exactly which drawings and files were sent to whom, when, and for what purpose.',
        keyTakeaways: [
          'A Formal Transmittal is the official shipping receipt of AECO practice: it records sender, recipients, date, exact file list with revision numbers, and purpose (For Review, For Permit, For Construction, For Record).',
          'The Master Drawing Issue Register is a matrix listing every sheet row against every issuance column (50% DD, Permit Set, Bid Set, Addendum 1, IFC, ASI-04), making it effortless to prove which sheet revision was current on any date.',
          'Never slip revised sheets into a shared folder silently. Every revision must carry a numbered delta, revision cloud, updated sheet index, and formal transmittal.',
        ],
        checklist: [
          'Issue a numbered Transmittal with every external drawing, spec, or BIM file exchange',
          'Update the Master Drawing Issue Register before releasing any Addendum, Bulletin, or Conformed Set',
          'Verify download or receipt confirmations on critical Permit, Bid, and IFC distributions',
        ],
        standardReferences: ['AIA G810 (Transmittal)', 'Drawing Issue Register', 'Revision Control'],
      },
      {
        id: 'dc-3',
        title: '03. Action-Item Tracking & Legal Record Retention',
        durationMinutes: 10,
        summary:
          'Close open team commitments reliably and archive project records for statutes of repose and E&O defense.',
        keyTakeaways: [
          'An Action-Item Log turns loose meeting discussions into accountable tasks with one named owner, one due date, and explicit closure evidence.',
          'Every state enforces a Statute of Repose (commonly 7 to 12 years after Substantial Completion) during which design and construction claims can be filed. Firms must retain complete, read-only project archives for at least that full window.',
          'If a claim, lien, or formal dispute notice arrives, immediately issue a Legal Hold freezing any automatic email deletion or file purging across all staff accounts.',
        ],
        checklist: [
          'Review open and overdue Action Items weekly with the PM and CA before OAC meetings',
          'Assemble a read-only Project Closeout Archive (contracts, IFC set, all RFIs, submittals, COs, field reports, emails, CO) at project completion',
          'Verify firm retention schedules match state Statute of Repose rules and E&O insurer requirements',
        ],
        standardReferences: ['Action-Item Log', 'Statute of Repose', 'E&O Record Retention'],
      },
    ],
    scenarios: [
      {
        id: 'scen-dc-1',
        roleId: 'document-controller',
        roleTitle: 'Document Controller / PIM Coordinator',
        phase: 'CA',
        situation:
          'Two years after Substantial Completion, a waterproofing leak triggers a claim. The Contractor asserts they never received ASI-07 revising the parapet flashing detail, and the Project Architect who sent it has since left the firm.',
        question: 'Which PIM practice determines whether the firm can prove timely issuance of ASI-07?',
        options: [
          {
            id: 'a',
            label: 'Rely on asking the former employee if they remember emailing the sketch.',
            isCorrect: false,
            rationale:
              'Personal recollection years later carries almost no evidentiary weight in a construction dispute.',
          },
          {
            id: 'b',
            label: 'Retrieve the archived numbered Transmittal for ASI-07, its delivery/download receipt, the Master Drawing Issue Register entry, and the filed project email thread from the read-only Closeout Archive.',
            isCorrect: true,
            rationale:
              'Correct. A complete PIM archive with formal transmittals, issue registers, and shared project email filing protects the firm long after individual staff move on.',
          },
          {
            id: 'c',
            label: 'Delete old draft folders so only the original Bid Set remains on the server.',
            isCorrect: false,
            rationale:
              'Purging project records during a potential dispute violates Legal Hold obligations and destroys the firm’s own defense.',
          },
        ],
      },
    ],
  },

  // 15. COST ESTIMATOR / PRECONSTRUCTION ESTIMATOR
  {
    id: 'cost-estimator',
    code: 'EST',
    title: 'Cost Estimator / Preconstruction Estimator',
    category: 'external-partners',
    categoryLabel: 'External AECO Partners',
    firmSide: 'External AECO Partner',
    headline: 'Quantifies building scope into structured cost models, escalation allowances, bid leveling sheets, and fair-value PCO audits.',
    overview:
      'Whether working as an independent U.S. cost consultant retained by the Owner, an in-house preconstruction estimator inside a CMAR firm, or a sub-consultant to the Architect, the Cost Estimator translates evolving drawings into real market pricing. Accurate estimating keeps design teams from drawing buildings the Owner cannot afford to build.',
    estimatedMinutes: 24,
    primaryPhases: ['PD', 'SD', 'DD', 'CD', 'BN', 'CA'],
    keyArtifacts: [
      'UniFormat II Conceptual Cost Model (ROM / SD)',
      'CSI MasterFormat Trade Estimate (DD / CD)',
      'Escalation & Design Contingency Forecast',
      'Trade Bid Leveling Sheet',
      'Independent PCO Fair-Value Audit',
    ],
    owns: [
      'Quantity takeoffs (concrete cubic yards, steel tonnage, curtain wall SF, MEP fixture counts) from drawings and BIM',
      'Aligning cost breakdowns from early UniFormat building systems to detailed CSI MasterFormat trade divisions',
      'Modeling market escalation to the midpoint of construction, design contingency, and general conditions/general requirements',
      'Reconciling competing estimates (Architect estimator vs. CMAR) line by line and auditing contractor Change Order pricing',
    ],
    doesNotOwn: [
      'Architectural design aesthetics or code compliance decisions',
      'Guaranteed fixed-price construction bids (estimates forecast market cost; contractors bind actual bid prices)',
      'Approving Owner budget transfers without Owner authorization',
    ],
    phaseEngagement: [
      { phase: 'PD', intensity: 2, focus: 'Benchmarking $/SF & Rough Order of Magnitude (ROM) budgets' },
      { phase: 'SD', intensity: 3, focus: 'UniFormat systems estimate & design contingency sizing' },
      { phase: 'DD', intensity: 3, focus: 'MasterFormat estimate, CMAR reconciliation & VE pricing' },
      { phase: 'CD', intensity: 2, focus: 'Pre-bid check estimate & bid alternate valuation' },
      { phase: 'BN', intensity: 3, focus: 'Bid leveling, scope-gap detection & GMP audit' },
      { phase: 'CA', intensity: 2, focus: 'Independent PCO / Change Order fair-value checks' },
      { phase: 'OP', intensity: 0, focus: 'Final cost benchmarking for future projects' },
    ],
    modules: [
      {
        id: 'est-1',
        title: '01. UniFormat to MasterFormat Estimating, Contingency & Escalation',
        durationMinutes: 12,
        summary:
          'Understand how project cost estimates mature from early program benchmarks to bid-ready trade breakdowns.',
        keyTakeaways: [
          'In Pre-Design and SD, estimators use ASTM UniFormat II (building systems such as Substructure, Shell, Interiors, Services) because exact trade details do not exist yet. By DD and CD, estimates transition to CSI MasterFormat (50 trade divisions) so numbers match subcontractor bids.',
          'Three distinct contingencies must never be confused: Design Contingency (shrinks from ~15% in SD to 0% at 100% CD as details lock in), Construction/Owner Contingency (held for unforeseen field issues and Owner changes), and CMAR Bidding Contingency (for buyout variance).',
          'Always carry Market Escalation calculated from the estimate date to the Midpoint of Construction, especially on multi-year projects subject to material and labor inflation.',
        ],
        checklist: [
          'Confirm every milestone estimate clearly states its Cost Basis Date and Midpoint of Construction escalation rate',
          'Reconcile Architect/Owner estimate vs. CMAR estimate side-by-side by system before proposing Value Engineering',
          'Separate Hard Construction Cost from Soft Costs (design fees, permits, FF&E, land, financing) in every Owner budget summary',
        ],
        standardReferences: ['ASTM UniFormat II', 'CSI MasterFormat', 'AACE Cost Estimate Classes'],
      },
      {
        id: 'est-2',
        title: '02. Bid Leveling, Value Engineering & Change Order Auditing',
        durationMinutes: 12,
        summary:
          'Compare competing contractor bids on an apples-to-apples basis and audit field PCOs for fair market pricing.',
        keyTakeaways: [
          'The lowest raw subcontractor bid is often missing key scope (such as hoisting, BIM modeling, temporary heat, or specialty waterproofing). Bid Leveling adds "plug numbers" for missing exclusions so every bidder is compared on identical scope.',
          'Effective Value Engineering evaluates life-cycle value (first cost plus energy, maintenance, and replacement cost) rather than blindly cutting durability.',
          'When auditing a CA Proposed Change Order (PCO), check unit labor hours, material waste factors, crew rates against prevailing-wage/union schedules, credit deductions for deleted scope, and strict adherence to contract overhead/profit markup caps.',
        ],
        checklist: [
          'Build a line-by-line Bid Leveling matrix calling out every bidder’s exclusions, alternates, and allowances',
          'Verify additive Change Orders include full deductive credits for any replaced base-contract work',
          'Audit subcontractor labor burden, equipment rental rates, and tiered OH&P markups against contract caps',
        ],
        standardReferences: ['Bid Leveling Matrix', 'Life-Cycle Cost Analysis (LCCA)', 'AIA A201 Art. 7 Pricing'],
      },
    ],
    scenarios: [
      {
        id: 'scen-est-1',
        roleId: 'cost-estimator',
        roleTitle: 'Cost Estimator / Preconstruction Estimator',
        phase: 'BN',
        situation:
          'Three glazing subcontractors bid the curtain wall package: Bidder A is $4.1M, Bidder B is $4.6M, and Bidder C is $4.7M. Reviewing the fine print, Bidder A excluded perimeter thermal-break anchors, field water testing, and delegated PE engineering stamps.',
        question: 'What is the proper estimating and procurement action?',
        options: [
          {
            id: 'a',
            label: 'Award immediately to Bidder A to capture $500,000 in apparent savings.',
            isCorrect: false,
            rationale:
              'Awarding an incomplete bid creates immediate buyout gaps and Change Orders once construction begins.',
          },
          {
            id: 'b',
            label: 'Prepare a Bid Leveling sheet adding estimated plug costs for Bidder A’s excluded items, conduct formal scope-review interviews with the top two bidders, and confirm apples-to-apples pricing before recommending award.',
            isCorrect: true,
            rationale:
              'Correct. Bid leveling exposes hidden exclusions and lets the CMAR and Owner compare true complete-scope cost before signing a subcontract.',
          },
          {
            id: 'c',
            label: 'Ask the Architect to delete field water testing and PE stamps so Bidder A fits the budget.',
            isCorrect: false,
            rationale:
              'Deleting code-required engineering stamps and envelope water testing introduces severe waterproofing and life-safety risk.',
          },
        ],
      },
    ],
  },

  // 16. CIVIL, LANDSCAPE & SPECIALTY CONSULTANTS
  {
    id: 'civil-landscape-specialty',
    code: 'SPEC-C',
    title: 'Civil, Landscape & Specialty Consultants',
    category: 'external-partners',
    categoryLabel: 'External AECO Partners',
    firmSide: 'External AECO Partner',
    headline: 'Site engineering (C/L sheets) and niche experts covering envelope, acoustics, lighting, code/fire, elevators, and lab/medical equipment.',
    overview:
      'Beyond Structural and MEP engineers, large buildings depend on Civil and Landscape teams to connect the building cleanly to municipal infrastructure and site grading, plus a roster of specialty consultants who solve high-risk technical domains: Building Envelope, Acoustics, Architectural Lighting, Fire Protection/Code, Vertical Transportation, and Medical or Laboratory Equipment Planning.',
    estimatedMinutes: 26,
    primaryPhases: ['PD', 'SD', 'DD', 'CD', 'CA'],
    keyArtifacts: [
      'C-Series Grading, Stormwater & Utility Plans',
      'L-Series Planting, Irrigation & Hardscape Plans',
      'Building Envelope & Waterproofing Peer Reviews',
      'Acoustical, Lighting & Elevator Traffic Studies',
      'Code / Fire Engineering & Equipment Cut-Sheet Books',
    ],
    owns: [
      'Site grading, accessible exterior routes, stormwater detention (SWPPP), and municipal water/sewer/power tie-ins (Civil)',
      'Planting, irrigation, soil volumes over parking decks, and urban canopy/heat-island compliance (Landscape)',
      'Specialized engineering analysis: exterior wall hygrothermal/waterproofing details, room acoustics, lighting photometry, smoke-control modeling, elevator traffic analysis, and clinical/lab equipment planning',
      'Targeted design-phase peer reviews, specification sections, and specialized CA submittal/mockup reviews',
    ],
    doesNotOwn: [
      'Overall project prime contract management (typically sub-consultants to the Architect or hired directly by the Owner)',
      'General base-building architectural layout or general construction administration',
    ],
    phaseEngagement: [
      { phase: 'PD', intensity: 2, focus: 'ALTA survey review, utility capacity & specialty criteria' },
      { phase: 'SD', intensity: 2, focus: 'Site layout, stormwater strategy, elevator count & code strategy' },
      { phase: 'DD', intensity: 3, focus: 'Grading, soil depth, envelope review, acoustics & lighting' },
      { phase: 'CD', intensity: 3, focus: 'C/L permit sets, specialty CSI specs & equipment schedules' },
      { phase: 'BN', intensity: 1, focus: 'Technical addenda & specialty bidder clarifications' },
      { phase: 'CA', intensity: 2, focus: 'Envelope mockup testing, lighting aiming & specialty reviews' },
      { phase: 'OP', intensity: 1, focus: 'Lighting scene commissioning & landscape warranty check' },
    ],
    modules: [
      {
        id: 'specc-1',
        title: '01. Civil Site Engineering & Landscape Architecture Interfaces',
        durationMinutes: 12,
        summary:
          'Prevent costly site surprises where the building footprint meets grading, underground utilities, and rooftop plazas.',
        keyTakeaways: [
          'Civil Engineers (C-series sheets) own everything 5 feet outside the building foundation wall: earthwork grading, accessible ramp slopes, sanitary/storm/domestic/fire utility tie-ins, Stormwater Pollution Prevention Plans (SWPPP), and municipal right-of-way permits.',
          'Landscape Architects (L-series sheets) design exterior paving, planting, irrigation, site furniture, and green roofs. On podium decks or over subterranean garages, Landscape and Structural must coordinate exact soil depths, saturated dead loads, and waterproofing drainage mats early in DD.',
          'The 5-foot line is a classic AECO gap zone: confirm exactly where Plumbing stops and Civil begins (invert elevations, pipe materials, backflow preventers, and grease interceptors) so neither discipline omits the connection.',
        ],
        checklist: [
          'Verify finished floor elevation (FFE) matches between Architectural, Structural, Civil, and Landscape drawings',
          'Coordinate utility invert elevations, fire hydrant spacing, and fire-truck turning radii during SD/DD',
          'Check structural slab depression depths for exterior pavers, planters, and green-roof assemblies',
        ],
        standardReferences: ['C-Series & L-Series NCS', 'SWPPP / NPDES Stormwater', '5-Foot Utility Demarcation'],
      },
      {
        id: 'specc-2',
        title: '02. Specialty Consultants: Envelope, Acoustics, Lighting, Code, Elevators & Equipment',
        durationMinutes: 14,
        summary:
          'Know when large projects bring in niche specialists and how their input plugs into drawings and specs.',
        keyTakeaways: [
          'Building Envelope Consultants review wall sections, roof transitions, and thermal/vapor continuity to stop leaks and condensation, then witness ASTM/AAMA air-and-water mockup testing during CA.',
          'Code / Fire Protection Engineers model performance-based egress, atrium smoke control, and fire-resistance equivalency, while Vertical Transportation Consultants size elevator speed, pit depths, overhead hoistway clearances, and wait-time traffic simulations.',
          'Acoustical Consultants specify partition STC ratings, vibration isolation, and HVAC noise criteria (NC); Lighting Designers deliver photometric layouts and control scenes; Medical, Lab, Foodservice, and Security Planners supply specialized equipment cut sheets and utility rough-in schedules.',
        ],
        checklist: [
          'Lock elevator pit depth, machine-room/MRL overhead clearance, and hoistway shaft dimensions with Structural before 50% DD',
          'Incorporate Building Envelope peer-review redlines into CD wall sections before bidding, not via CA Change Orders',
          'Collect complete equipment utility schedules (voltage, plumbing, exhaust, floor loads) from Lab, Medical, or Kitchen planners prior to CD freeze',
        ],
        standardReferences: ['BECx / Envelope Peer Review', 'NFPA 92 Smoke Control', 'ASME A17.1 Elevators'],
      },
    ],
    scenarios: [
      {
        id: 'scen-specc-1',
        roleId: 'civil-landscape-specialty',
        roleTitle: 'Civil, Landscape & Specialty Consultants',
        phase: 'DD',
        situation:
          'On an urban mixed-use project with a landscaped courtyard over a two-level underground garage, the Landscape Architect increases planter soil depth to 36 inches for mature shade trees, while Civil adjusts site stormwater drains along the building edge.',
        question: 'Which cross-discipline coordination checks must happen before locking Design Development?',
        options: [
          {
            id: 'a',
            label: 'Wait until Construction Administration and let the landscape subcontractor adjust soil depth in the field.',
            isCorrect: false,
            rationale:
              'Saturated tree soil weighs roughly 110 to 120 lbs per cubic foot; changing depth later can overload the concrete garage slab or break waterproofing flashings.',
          },
          {
            id: 'b',
            label: 'Coordinate saturated soil dead loads and slab depressions with Structural, check waterproofing membrane/drainage height with the Building Envelope Consultant and PA, and verify podium drain invert tie-ins with Plumbing and Civil.',
            isCorrect: true,
            rationale:
              'Correct. On-structure landscapes sit directly on structural slabs and waterproofing systems, requiring tight DD coordination across Landscape, Structural, Envelope, Plumbing, and Civil.',
          },
          {
            id: 'c',
            label: 'Keep the structural slab flat and simply mound soil above the adjacent lobby door thresholds.',
            isCorrect: false,
            rationale:
              'Raising exterior soil above interior floor thresholds compromises waterproofing flashing heights and causes water intrusion into the lobby.',
          },
        ],
      },
    ],
  },
];

export const ALL_SCENARIOS: RoleScenario[] = AECO_ROLES.flatMap((role) => role.scenarios);
