import { AecoPhaseCode } from './aecoRoles';

export type SwimlaneId = 'owner' | 'gc' | 'ca' | 'design-tech' | 'consultants' | 'ops';

export type WorkflowGroup =
  | 'predesign-design'
  | 'bidding-permits'
  | 'construction-admin'
  | 'quality-closeout';

export interface WorkflowSwimlane {
  id: SwimlaneId;
  label: string;
  shortLabel: string;
  roles: string;
}

export interface WorkflowStep {
  stepNumber: number;
  title: string;
  actorLane: SwimlaneId;
  actorRole: string;
  actionSummary: string;
  documentArtifact: string;
  typicalSla: string;
  standardReference: string;
  riskTrap: string;
  inputs: string[];
  outputs: string[];
}

export interface AecoWorkflow {
  id: string;
  title: string;
  shortTitle: string;
  group: WorkflowGroup;
  groupLabel: string;
  phaseRange: string;
  typicalCycleTime: string;
  overview: string;
  steps: WorkflowStep[];
}

export type RaciCode = 'R' | 'A' | 'C' | 'I' | '-';

export interface RaciMatrixRow {
  id: string;
  phase: AecoPhaseCode;
  deliverable: string;
  standardDoc: string;
  handoffRule: string;
  assignments: {
    PIC: RaciCode;
    PM: RaciCode;
    DA: RaciCode;
    PA: RaciCode;
    BIM: RaciCode;
    SPEC: RaciCode;
    CA: RaciCode;
    OWN: RaciCode;
    ENG: RaciCode;
    GC: RaciCode;
    CX: RaciCode;
  };
}

export const WORKFLOW_GROUPS: { id: 'all' | WorkflowGroup; label: string }[] = [
  { id: 'all', label: 'All Workflows (18)' },
  { id: 'predesign-design', label: 'Pre-Design & Design' },
  { id: 'bidding-permits', label: 'Permits & Bidding' },
  { id: 'construction-admin', label: 'Construction Admin' },
  { id: 'quality-closeout', label: 'Financials, QA & Closeout' },
];

export const WORKFLOW_SWIMLANES: WorkflowSwimlane[] = [
  { id: 'owner', label: 'Owner / Owner’s Rep', shortLabel: 'Owner', roles: 'Sponsor, Approvals & Funding' },
  { id: 'gc', label: 'General Contractor / Trades', shortLabel: 'GC / Sub', roles: 'Field Execution, Means & Methods' },
  { id: 'ca', label: 'Construction Admin (CA)', shortLabel: 'CA Lead', roles: 'Field Portal, Logs & Contract Admin' },
  { id: 'design-tech', label: 'Design, PA, Spec & BIM', shortLabel: 'Studio Tech', roles: 'Detailing, Specs, Code & Models' },
  { id: 'consultants', label: 'Structural & MEPFP Engineers', shortLabel: 'Consultants', roles: 'Stamped Engineering & Loads' },
  { id: 'ops', label: 'Commissioning & FM', shortLabel: 'CxA / FM', roles: 'Testing, COBie & Operations' },
];

export const AECO_WORKFLOWS: AecoWorkflow[] = [
  // 1. PRE-DESIGN PROGRAMMING & FEASIBILITY
  {
    id: 'predesign-programming',
    title: 'Pre-Design Programming, OPR & Site Feasibility',
    shortTitle: 'Programming & OPR',
    group: 'predesign-design',
    groupLabel: 'Pre-Design & Design',
    phaseRange: 'PD Phase',
    typicalCycleTime: '4 to 8 Weeks',
    overview:
      'Set the project baseline before drawing floor plans. Verify site boundaries, soils, zoning limits, space program, and Owner goals so conceptual design starts on real constraints.',
    steps: [
      {
        stepNumber: 1,
        title: 'Owner OPR & Site Surveys',
        actorLane: 'owner',
        actorRole: 'Owner / Owner’s Rep',
        actionSummary:
          'Owner defines business goals, capital budget, target opening date, and delivery method, and furnishes the ALTA site survey, geotechnical report, and environmental studies.',
        documentArtifact: 'Owner’s Project Requirements (OPR) & Site Due Diligence',
        typicalSla: 'Weeks 1 to 2',
        standardReference: 'AIA B101 Article 5',
        riskTrap:
          'Skipping geotechnical borings or relying on outdated campus utility maps forces costly foundation redesign later.',
        inputs: ['Capital budget', 'Land title / ALTA survey', 'Geotechnical borings'],
        outputs: ['Formal OPR document & verified site baseline'],
      },
      {
        stepNumber: 2,
        title: 'Zoning, Code & Space Program Study',
        actorLane: 'design-tech',
        actorRole: 'Design Architect, PM & Project Architect',
        actionSummary:
          'Architecture team audits FAR, setbacks, height limits, and building occupancy rules while translating department headcount into a Net-to-Gross Square Footage program.',
        documentArtifact: 'Zoning Envelope Study & Space Program Table',
        typicalSla: 'Weeks 2 to 4',
        standardReference: 'IBC / Local Zoning Ordinance',
        riskTrap:
          'Ignoring grossing factors (stairs, shafts, mechanical rooms, wall thickness) leaves the building 15% to 25% over budget before SD starts.',
        inputs: ['OPR', 'Local zoning code', 'Department interviews'],
        outputs: ['Reconciled Room Area Schedule & Zoning Envelope'],
      },
      {
        stepNumber: 3,
        title: 'Utility Capacity & Structural Framing Options',
        actorLane: 'consultants',
        actorRole: 'Civil, Structural & MEPFP Engineers',
        actionSummary:
          'Consultants check municipal water pressure, sanitary invert depths, electrical utility service capacity, and comparative structural systems (concrete, steel, mass timber).',
        documentArtifact: 'Preliminary Engineering Feasibility Memo',
        typicalSla: 'Weeks 3 to 5',
        standardReference: 'AIA C401 / Local Utility Standards',
        riskTrap:
          'Discovering mid-DD that the street lacks fire-flow pressure or electrical transformer capacity triggers unbudgeted pumps or utility vaults.',
        inputs: ['Site survey', 'Preliminary program loads'],
        outputs: ['Engineering feasibility & early system narratives'],
      },
      {
        stepNumber: 4,
        title: 'FM Maintainability & OPR Review',
        actorLane: 'ops',
        actorRole: 'Commissioning Agent & Facility Manager',
        actionSummary:
          'CxA and FM review energy targets, metering rules, campus equipment standards, and COBie/CMMS asset requirements so operations criteria enter the design brief early.',
        documentArtifact: 'OPR Review Comments & Owner BIM/FM Input',
        typicalSla: 'Weeks 4 to 6',
        standardReference: 'ASHRAE Guideline 0 / NBIMS-US',
        riskTrap:
          'Leaving Facility Management out of Pre-Design results in proprietary controls or inaccessible equipment rooms on day one.',
        inputs: ['Draft OPR', 'Campus FM standards'],
        outputs: ['Validated operational & commissioning benchmarks'],
      },
      {
        stepNumber: 5,
        title: 'Program Freeze & SD Authorization',
        actorLane: 'owner',
        actorRole: 'Owner & Principal-in-Charge',
        actionSummary:
          'Owner signs off in writing on the space program, target gross area, budget alignment, and master schedule, formally releasing the design team into Schematic Design.',
        documentArtifact: 'Signed Program Approval & Project Work Plan',
        typicalSla: 'Weeks 6 to 8',
        standardReference: 'AIA B101 §3.2',
        riskTrap:
          'Starting Schematic Design without signed program approval invites endless scope drift and disputed Additional Service Requests.',
        inputs: ['Reconciled program', 'Feasibility memo', 'Work plan'],
        outputs: ['Written Notice to Proceed into Schematic Design'],
      },
    ],
  },

  // 2. DESIGN FREEZE, COST ESTIMATING & VALUE ENGINEERING
  {
    id: 'design-freeze-ve',
    title: 'SD/DD Milestone Freeze, Cost Estimate & Value Engineering',
    shortTitle: 'Cost & VE Freeze',
    group: 'predesign-design',
    groupLabel: 'Pre-Design & Design',
    phaseRange: 'SD to DD Phases',
    typicalCycleTime: '3 to 5 Weeks per Gate',
    overview:
      'Keep architecture, engineering, and construction cost aligned at major design gates so the project never arrives at bid day 15% over budget.',
    steps: [
      {
        stepNumber: 1,
        title: 'Model Freeze & Milestone Issue',
        actorLane: 'design-tech',
        actorRole: 'PM, PA, Design Architect & Spec Writer',
        actionSummary:
          'Design team locks models on the scheduled freeze date and issues coordinated SD or DD drawings, UniFormat/CSI outline specifications, and finish assumptions.',
        documentArtifact: '100% SD or 100% DD Milestone Package',
        typicalSla: 'Week 1',
        standardReference: 'Project Work Plan / UniFormat',
        riskTrap:
          'Handing estimators half-baked drawings with missing ceiling heights or glazing specs forces bloated estimator contingencies.',
        inputs: ['Frozen architectural & engineering models', 'Outline specs'],
        outputs: ['Complete Pricing Set transmitted to Estimator / CMAR'],
      },
      {
        stepNumber: 2,
        title: 'Engineering Basis of Design Alignment',
        actorLane: 'consultants',
        actorRole: 'Structural & MEPFP Consultants',
        actionSummary:
          'Engineers issue updated BOD narratives, steel tonnage/rebar ratios, chiller/AHU capacities, and electrical one-line diagrams so pricing reflects real equipment.',
        documentArtifact: 'Updated Engineering BOD & Equipment Schedules',
        typicalSla: 'Week 1',
        standardReference: 'AIA C401 / BOD',
        riskTrap:
          'Leaving mechanical or structural sizing vague in DD hides millions of dollars in actual steel and switchgear cost.',
        inputs: ['Load models', 'Preliminary structural calcs'],
        outputs: ['Quantifiable engineering pricing criteria'],
      },
      {
        stepNumber: 3,
        title: 'Independent Cost Estimate & Market Check',
        actorLane: 'gc',
        actorRole: 'CMAR Preconstruction / Cost Estimator',
        actionSummary:
          'Preconstruction team performs quantity takeoffs, gathers trade budget pricing, checks long-lead items, and flags escalation and constructability risks.',
        documentArtifact: 'Itemized Cost Estimate & Long-Lead Log',
        typicalSla: 'Weeks 2 to 3',
        standardReference: 'CSI MasterFormat / UniFormat',
        riskTrap:
          'Comparing an Owner’s bare construction budget against a fully burdened estimate (with soft costs or escalation) without reconciling line by line.',
        inputs: ['Milestone Pricing Set', 'Subcontractor market quotes'],
        outputs: ['Cost Estimate Variance Report'],
      },
      {
        stepNumber: 4,
        title: 'Design-Led Value Engineering Workshop',
        actorLane: 'design-tech',
        actorRole: 'DA, PA, PM, Engineers & GC',
        actionSummary:
          'If the estimate exceeds budget, the team builds a tracked VE log evaluating assembly modularity, structural span efficiency, and material alternatives across cost and durability.',
        documentArtifact: 'Prioritized Value Engineering (VE) Log',
        typicalSla: 'Week 4',
        standardReference: 'VE Log / Lifecycle Costing',
        riskTrap:
          'Accepting "quick-fix" VE cuts that violate energy codes, void roof warranties, or trigger mechanical redesign.',
        inputs: ['Cost variance report', 'Design priority list'],
        outputs: ['Reconciled VE recommendations with cost/impact notes'],
      },
      {
        stepNumber: 5,
        title: 'Owner Phase Sign-Off & Baseline Update',
        actorLane: 'owner',
        actorRole: 'Owner / Executive Committee',
        actionSummary:
          'Owner approves the reconciled budget, selects accepted VE items or Bid Alternates, and signs off formally to advance into the next phase.',
        documentArtifact: 'Signed Phase Approval & Accepted VE List',
        typicalSla: 'Week 5',
        standardReference: 'AIA B101 §6.6',
        riskTrap:
          'Advancing into Construction Documents with an unresolved budget gap forces painful, uncompensated redesign after permit submission.',
        inputs: ['Reconciled Estimate', 'VE Log'],
        outputs: ['Written DD Approval & locked scope for CDs'],
      },
    ],
  },

  // 3. BIM COORDINATION & CLASH DETECTION
  {
    id: 'bim-clash-coordination',
    title: 'BIM Coordination & Interdisciplinary Clash Detection',
    shortTitle: 'BIM Clash Control',
    group: 'predesign-design',
    groupLabel: 'Pre-Design & Design',
    phaseRange: 'DD to CA Phases',
    typicalCycleTime: 'Weekly / Bi-Weekly Cycle',
    overview:
      'Run structured model exchanges inside a shared project hub (per AIA E203/G202 and NBIMS-US) so structural steel, gravity piping, ducts, and architectural ceilings fit before field work starts.',
    steps: [
      {
        stepNumber: 1,
        title: 'BEP Rules & Shared Coordinate Lock',
        actorLane: 'design-tech',
        actorRole: 'BIM / VDC Manager',
        actionSummary:
          'BIM Manager publishes the BIM Execution Plan, configures shared cloud folders (Work-in-Progress, Coordination Exchange, Milestone Issue, Archive), and locks Survey Point, Project Base Point, and levels.',
        documentArtifact: 'Signed BIM Execution Plan (BEP) & Control File',
        typicalSla: 'Phase Kickoff',
        standardReference: 'AIA E203 / G202 & NBIMS-US',
        riskTrap:
          'Starting modeling before every consultant acquires identical shared coordinates breaks federation and field layout.',
        inputs: ['Owner BIM Standards', 'Civil site datum'],
        outputs: ['Verified coordinate control file & AIA G202 LOD Matrix'],
      },
      {
        stepNumber: 2,
        title: 'Discipline Work-in-Progress to Coordination Exchange',
        actorLane: 'consultants',
        actorRole: 'Structural & MEPFP Model Leads',
        actionSummary:
          'Each consultant audits model health (warnings, worksets, naming) and publishes clean discipline models to the shared coordination folder on the scheduled weekly exchange day.',
        documentArtifact: 'Weekly Shared Discipline Models (Native + IFC)',
        typicalSla: 'Weekly (Day 1)',
        standardReference: 'AIA G201 / BIM Execution Plan',
        riskTrap:
          'Uploading uncleaned models containing stray 2D imports or placeholder boxes generates thousands of false clashes.',
        inputs: ['Updated discipline design models'],
        outputs: ['Checked models published to Shared Project Hub'],
      },
      {
        stepNumber: 3,
        title: 'Federated Clash Run & Priority Grouping',
        actorLane: 'design-tech',
        actorRole: 'BIM Manager & Project Architect',
        actionSummary:
          'BIM Manager federates all models, runs rules by priority (Gravity Pipes & Main Ducts -> Structure -> Pressurized Piping -> Ceilings), and groups clashes by zone and owner.',
        documentArtifact: 'Grouped Clash Report & Issue Tracker',
        typicalSla: 'Days 2 to 3',
        standardReference: 'BIMForum LOD 300 / 350',
        riskTrap:
          'Sending engineers an unfiltered spreadsheet of 3,500 individual clashes instead of 40 grouped spatial issues.',
        inputs: ['Shared discipline models', 'Clash Matrix'],
        outputs: ['Assigned clash issue views with due dates'],
      },
      {
        stepNumber: 4,
        title: 'Live Coordination Meeting & Resolution',
        actorLane: 'consultants',
        actorRole: 'PA, Structural, MEPFP & GC VDC (if CMAR)',
        actionSummary:
          'Team walks priority zones live in 3D, agrees on routing elevations, beam penetrations, or soffit adjustments, and assigns concrete fix owners before the next upload.',
        documentArtifact: 'Coordination Meeting Notes & Resolved Views',
        typicalSla: 'Day 4',
        standardReference: 'BIM Coordination Protocol',
        riskTrap:
          'Moving a duct down to clear a beam without checking the architectural Reflected Ceiling Plan headroom below it.',
        inputs: ['Grouped clash issues', 'RCP & structural framing'],
        outputs: ['Agreed routing changes executed in authoring models'],
      },
      {
        stepNumber: 5,
        title: 'Trade LOD 400 Fabrication Sign-Off',
        actorLane: 'gc',
        actorRole: 'GC VDC Coordinator & Trade Foremen',
        actionSummary:
          'During construction, trade contractors advance design intent into clash-free fabrication models (LOD 400) and sign off zone-by-zone before releasing sheet metal or hangers.',
        documentArtifact: 'Signed Multi-Trade Coordination Drawings (LOD 400)',
        typicalSla: 'Pre-Rough-In by Zone',
        standardReference: 'CSI Division 01 31 00',
        riskTrap:
          'Releasing ductwork or pipe spools for fabrication before the electrical and fire-sprinkler trades sign off the shared plenum.',
        inputs: ['Published CD models', 'Approved equipment submittals'],
        outputs: ['Clash-free fabrication drawings & field layout points'],
      },
    ],
  },

  // 4. AHJ PERMITTING & PLAN CHECK
  {
    id: 'ahj-permitting',
    title: 'Authority Having Jurisdiction (AHJ) Permit & Plan Check',
    shortTitle: 'AHJ Permitting',
    group: 'bidding-permits',
    groupLabel: 'Permits & Bidding',
    phaseRange: 'CD Phase',
    typicalCycleTime: '6 to 16 Weeks',
    overview:
      'Move sealed Construction Documents cleanly through Building Department, Fire Marshal, and Health/Zoning reviews so construction mobilization stays on schedule.',
    steps: [
      {
        stepNumber: 1,
        title: 'Pre-Application Code Alignment',
        actorLane: 'design-tech',
        actorRole: 'Project Architect & Principal-in-Charge',
        actionSummary:
          'Meet early with the Building Official and Fire Marshal on complex occupancies, high-rise smoke control, or code alternates to verify interpretation before CD completion.',
        documentArtifact: 'Code Summary & Pre-App Meeting Minutes',
        typicalSla: 'DD / Early CD',
        standardReference: 'IBC / IFC / Local Amendments',
        riskTrap:
          'Waiting until permit submission to test an unconventional egress layout or atrium smoke-exhaust strategy.',
        inputs: ['Life Safety Plan', 'Zoning & fire access diagram'],
        outputs: ['Written AHJ concurrence on key code assumptions'],
      },
      {
        stepNumber: 2,
        title: 'Sealed Permit Set & Calculations Submittal',
        actorLane: 'consultants',
        actorRole: 'Architect of Record & Stamped Engineers',
        actionSummary:
          'Compile signed/sealed architectural, civil, structural, and MEPFP drawings, structural calculations, COMcheck/energy models, Statement of Special Inspections, and Deferred Submittal list.',
        documentArtifact: 'Complete Building Permit Application Package',
        typicalSla: 'Week 1',
        standardReference: 'IBC Chapter 1 & Chapter 17',
        riskTrap:
          'Missing energy forms, missing PE seals, or failing to list deferred submittals on the cover sheet triggers immediate intake rejection.',
        inputs: ['QA/QC backchecked CDs', 'Owner permit fees'],
        outputs: ['Accepted AHJ Permit Tracking Number'],
      },
      {
        stepNumber: 3,
        title: 'Plan Check Correction Triage',
        actorLane: 'design-tech',
        actorRole: 'PM, Project Architect & Engineers',
        actionSummary:
          'AHJ plan examiners return written code comments across building, fire, structural, accessibility, and mechanical reviewers. PM logs every item and assigns discipline owners.',
        documentArtifact: 'AHJ Plan Check Correction Matrix',
        typicalSla: 'Weeks 4 to 8',
        standardReference: 'AHJ Plan Review Cycle',
        riskTrap:
          'Treating plan check comments casually or letting one late consultant hold up the entire re-submittal package.',
        inputs: ['AHJ Correction Sheets'],
        outputs: ['Assigned correction log with internal turnaround dates'],
      },
      {
        stepNumber: 4,
        title: 'Clouded Revisions & Point-by-Point Narrative',
        actorLane: 'design-tech',
        actorRole: 'PA, Job Captain & Consultants',
        actionSummary:
          'Team clouds every drawing revision, updates calculations, and writes a clear numbered response letter explaining exactly where each examiner comment was addressed.',
        documentArtifact: 'Resubmittal Set + Itemized Response Letter',
        typicalSla: 'Weeks 8 to 10',
        standardReference: 'Permit Resubmittal Protocol',
        riskTrap:
          'Changing unclouded details or introducing scope shifts during plan check without alerting the GC/Estimator.',
        inputs: ['Correction Matrix', 'Revised discipline sheets'],
        outputs: ['Clean backcheck package returned to AHJ'],
      },
      {
        stepNumber: 5,
        title: 'Permit Issuance & Conformed Set Sync',
        actorLane: 'gc',
        actorRole: 'General Contractor, Owner & CA',
        actionSummary:
          'AHJ approves plans; GC/Owner pays final permit fees and pulls the Building Permit. Design team folds all permit revisions into the Conformed IFC Set and tracks deferred submittals.',
        documentArtifact: 'Issued Building Permit & Stamped Jobsite Set',
        typicalSla: 'Weeks 10 to 16',
        standardReference: 'IBC §105 / Conformed Set',
        riskTrap:
          'Building from the earlier Bid Set instead of the AHJ-stamped Permit Set causes instant inspector red-tags in the field.',
        inputs: ['Approved AHJ Plans', 'Permit fee payment'],
        outputs: ['Active Building Permit & synced field Conformed Set'],
      },
    ],
  },

  // 5. BIDDING, ADDENDA, SUBSTITUTIONS & GMP BUYOUT
  {
    id: 'bidding-buyout',
    title: 'Bidding, Addenda, Substitutions & GMP Buyout',
    shortTitle: 'Bidding & Buyout',
    group: 'bidding-permits',
    groupLabel: 'Permits & Bidding',
    phaseRange: 'BN Phase',
    typicalCycleTime: '4 to 6 Weeks',
    overview:
      'Manage competitive bidding or CMAR trade buyout cleanly so every bidder prices the same scope, substitutions are vetted fairly, and construction starts with a clean contract.',
    steps: [
      {
        stepNumber: 1,
        title: 'Bid Set Release & Pre-Bid Walkthrough',
        actorLane: 'ca',
        actorRole: 'PM, CA Lead & Owner Procurement',
        actionSummary:
          'Issue complete Bid Documents (Drawings + Project Manual) to bidders and host a mandatory pre-bid conference and site walk logging all attendance and questions.',
        documentArtifact: 'Issued Bid Set & Pre-Bid Sign-In Log',
        typicalSla: 'Week 1',
        standardReference: 'CSI Division 00 / AIA A701',
        riskTrap:
          'Giving verbal answers during a jobsite walkthrough without confirming them in a written Addendum creates unequal bidding conditions.',
        inputs: ['100% Bid Documents', 'Owner Division 00 forms'],
        outputs: ['Official bidder list & documented walk notes'],
      },
      {
        stepNumber: 2,
        title: 'Bidder Questions & Pre-Bid Substitutions',
        actorLane: 'design-tech',
        actorRole: 'Spec Writer, PA, DA & Engineers',
        actionSummary:
          'Review written bidder RFIs and formal Substitution Requests submitted prior to the cutoff deadline, verifying performance parity, code compliance, and warranties.',
        documentArtifact: 'Substitution Review Determinations & Clarifications',
        typicalSla: 'Weeks 2 to 3',
        standardReference: 'CSI Division 01 25 00',
        riskTrap:
          'Approving an alternate product on price alone without checking acoustic ratings, UL listings, or lead times.',
        inputs: ['Bidder questions', 'Substitution Request Forms'],
        outputs: ['Approved/rejected substitutions ready for Addendum'],
      },
      {
        stepNumber: 3,
        title: 'Formal Addendum Issuance',
        actorLane: 'ca',
        actorRole: 'CA Lead, PA & Spec Writer',
        actionSummary:
          'Consolidate all written answers, revised drawing sheets, spec edits, and approved equal products into numbered Addenda distributed equally to every bidder.',
        documentArtifact: 'Numbered Bid Addenda (Addendum 01, 02...)',
        typicalSla: 'Week 3 (Min. 4–5 days pre-bid)',
        standardReference: 'AIA A701 §3.4',
        riskTrap:
          'Issuing a major scope Addendum 24 hours before bid opening forces inflated risk pricing or bid extensions.',
        inputs: ['Technical clarifications', 'Revised clouded sheets'],
        outputs: ['Officially logged Addenda acknowledged on Bid Form'],
      },
      {
        stepNumber: 4,
        title: 'Bid Opening, Leveling & GMP Review',
        actorLane: 'gc',
        actorRole: 'General Contractor / CMAR & Owner',
        actionSummary:
          'Open bids, level competing trade proposals side by side against scope sheets, review alternates/allowances, and audit GMP Assumptions & Clarifications with the Architect.',
        documentArtifact: 'Bid Leveling Tabulation / GMP Proposal',
        typicalSla: 'Weeks 4 to 5',
        standardReference: 'AIA A101 / A133',
        riskTrap:
          'Signing a GMP without reading the Contractor’s Qualifications & Exclusions Exhibit, which can silently strip out specified scope.',
        inputs: ['Sealed trade bids', 'Alternate pricing'],
        outputs: ['Recommended award & reconciled GMP scope'],
      },
      {
        stepNumber: 5,
        title: 'Notice of Award, Contract & Conformed Set',
        actorLane: 'owner',
        actorRole: 'Owner, GC & Architect PM',
        actionSummary:
          'Owner issues Notice of Award, collects Performance/Payment Bonds and COIs, executes the Construction Contract, issues NTP, and Architect issues the Conformed IFC Set.',
        documentArtifact: 'Executed Contract, NTP & Conformed IFC Set',
        typicalSla: 'Week 6',
        standardReference: 'NOA / NTP / Conformed Set',
        riskTrap:
          'Letting the Contractor mobilize before bonds, Builder’s Risk insurance, and signed contracts are in hand.',
        inputs: ['Bonds & COIs', 'Addenda + Permit revisions'],
        outputs: ['Active Construction Contract & single field baseline'],
      },
    ],
  },

  // 6. RFI RESOLUTION (EXISTING CORE)
  {
    id: 'rfi-resolution',
    title: 'Request for Information (RFI) Resolution Cycle',
    shortTitle: 'RFI Resolution',
    group: 'construction-admin',
    groupLabel: 'Construction Admin',
    phaseRange: 'CA Phase',
    typicalCycleTime: '5 to 10 Business Days',
    overview:
      'Trace how a field ambiguity travels from a trade subcontractor through the General Contractor and Construction Administrator to the responsible technical discipline and back, without leaking scope or liability.',
    steps: [
      {
        stepNumber: 1,
        title: 'Field Question & GC Screening',
        actorLane: 'gc',
        actorRole: 'General Contractor / Superintendent',
        actionSummary:
          'Subcontractor spots an apparent drawing conflict. GC verifies the Contract Documents, checks field dimensions, proposes a constructive solution, and formally logs the RFI.',
        documentArtifact: 'Formal RFI Package (with marked-up sheet & photo)',
        typicalSla: 'Day 0 to 1',
        standardReference: 'AIA A201 §3.2.2',
        riskTrap:
          'Pass-through RFIs that ask questions already answered in the specs or request contractor means and methods.',
        inputs: ['Field condition photo', 'Contract Drawing sheet ref', 'CSI Spec section ref'],
        outputs: ['Numbered RFI transmitted to Architect/CA'],
      },
      {
        stepNumber: 2,
        title: 'CA Triage & Contractual Check',
        actorLane: 'ca',
        actorRole: 'Construction Administrator',
        actionSummary:
          'CA logs receipt, verifies whether the RFI is legitimate or already answered, identifies all impacted disciplines, and checks if resolution could affect cost or schedule.',
        documentArtifact: 'RFI Log Entry & Discipline Routing Slip',
        typicalSla: 'Day 1 to 2',
        standardReference: 'CSI Division 01 31 00',
        riskTrap:
          'Routing an architectural-plus-structural issue to only one party, causing uncoordinated partial answers.',
        inputs: ['Numbered RFI', 'Conformed Set & Project Manual'],
        outputs: ['Routed review assignment with internal due date'],
      },
      {
        stepNumber: 3,
        title: 'Engineering & Technical Analysis',
        actorLane: 'consultants',
        actorRole: 'Structural / MEPFP Engineer',
        actionSummary:
          'Responsible consulting engineer evaluates load, code, or system clearances and drafts technical response language or an engineering sketch (SSK/MSK).',
        documentArtifact: 'Draft Engineering Clarification / SSK',
        typicalSla: 'Day 2 to 5',
        standardReference: 'AIA C401 §4.2',
        riskTrap:
          'Consultant emailing the subcontractor directly, bypassing architectural sightline, headroom, or envelope checks.',
        inputs: ['Routed RFI', 'Federated BIM model & calculations'],
        outputs: ['Stamped or reviewed engineering input returned to CA'],
      },
      {
        stepNumber: 4,
        title: 'Architectural Coordination & Sketching',
        actorLane: 'design-tech',
        actorRole: 'Project Architect & Spec Writer',
        actionSummary:
          'Project Architect verifies envelope, code, and finish continuity against the consultant input, drafting a clouded Architectural Sketch (ASK) if graphic clarity is needed.',
        documentArtifact: 'Coordinated Response Draft + Clouded ASK',
        typicalSla: 'Day 5 to 7',
        standardReference: 'Standard of Care / QA/QC',
        riskTrap:
          'Issuing a design upgrade inside an RFI without triggering a formal Proposal Request (PR) or Owner sign-off.',
        inputs: ['Consultant draft', 'Architectural details & specs'],
        outputs: ['Unified multi-discipline technical answer'],
      },
      {
        stepNumber: 5,
        title: 'Formal CA Issuance & Scope Guardrail',
        actorLane: 'ca',
        actorRole: 'Construction Administrator',
        actionSummary:
          'CA consolidates all comments into one unambiguous written response, confirms whether Contract Sum/Time are unaffected, and issues the closed RFI to the GC (copying Owner/PM).',
        documentArtifact: 'Official RFI Response (+ ASI or PR if scope shifts)',
        typicalSla: 'Day 7 to 8',
        standardReference: 'AIA A201 §4.2.11',
        riskTrap:
          'Using vague language ("looks okay" or "proceed as discussed") instead of binding contract-document citations.',
        inputs: ['Unified response draft', 'Cost/schedule guardrail check'],
        outputs: ['Closed RFI transmitted to GC & logged in Project Portal'],
      },
      {
        stepNumber: 6,
        title: 'Field Distribution & Record Update',
        actorLane: 'gc',
        actorRole: 'General Contractor',
        actionSummary:
          'GC distributes the official answer to affected trades, executes the work, and posts the RFI/ASK markup onto the master Jobsite Record Drawings (As-Builts).',
        documentArtifact: 'Updated Field Record Set',
        typicalSla: 'Day 8 to 10',
        standardReference: 'AIA A201 §3.11',
        riskTrap:
          'Failing to update field crews or forgetting to log the RFI change onto the final As-Built drawings.',
        inputs: ['Official RFI Response'],
        outputs: ['Compliant field execution & updated record drawings'],
      },
    ],
  },

  // 7. SUBMITTAL & SHOP DRAWING REVIEW (EXISTING CORE)
  {
    id: 'submittal-review',
    title: 'Submittal & Shop Drawing Review Workflow',
    shortTitle: 'Submittal Review',
    group: 'construction-admin',
    groupLabel: 'Construction Admin',
    phaseRange: 'CA Phase',
    typicalCycleTime: '10 to 15 Business Days',
    overview:
      'Follow how shop drawings, product data, and physical material samples move from fabricators through GC verification and design-intent review while preserving contractual boundaries and procurement schedules.',
    steps: [
      {
        stepNumber: 1,
        title: 'Fabricator Preparation & GC Verification',
        actorLane: 'gc',
        actorRole: 'General Contractor & Subcontractor',
        actionSummary:
          'Subcontractor prepares shop drawings, product data, or delegated-design PE calculations. GC reviews for field dimensions, adjacent trades, and deviations, applying their mandatory GC Review Stamp.',
        documentArtifact: 'GC-Stamped Submittal Package (CSI Numbered)',
        typicalSla: 'Day 0 to 3',
        standardReference: 'AIA A201 §3.12.6',
        riskTrap:
          'Submitting unreviewed vendor brochures or hiding a material substitution inside a shop drawing without flagging it.',
        inputs: ['Contract Docs', 'Field measurements', 'Delegated PE seal if required'],
        outputs: ['Verified submittal uploaded to Project Submittal Register'],
      },
      {
        stepNumber: 2,
        title: 'CA Completeness & Register Audit',
        actorLane: 'ca',
        actorRole: 'Construction Administrator',
        actionSummary:
          'CA checks for the GC stamp, spec section match, and required physical samples. Unstamped or incomplete packages go straight back to the GC before technical review starts.',
        documentArtifact: 'Submittal Log Intake & Routing Assignment',
        typicalSla: 'Day 3 to 4',
        standardReference: 'CSI Division 01 33 00',
        riskTrap:
          'Allowing incomplete "partial" submittals that prevent verifying system compatibility (e.g., glazing without framing).',
        inputs: ['Submittal Register', 'Incoming GC package'],
        outputs: ['Routed package to PA, Design Architect, Spec Writer, or Engineer'],
      },
      {
        stepNumber: 3,
        title: 'Design Intent & Technical Conformance Check',
        actorLane: 'design-tech',
        actorRole: 'Project Architect / Design Architect / Spec Writer',
        actionSummary:
          'Team checks visual alignment, profiles, control-layer continuity, hardware sets, and finish samples strictly for conformance with design intent, not re-engineering fabrication means.',
        documentArtifact: 'Marked-Up Shop Drawing & Sample Review Notes',
        typicalSla: 'Day 4 to 9',
        standardReference: 'AIA A201 §4.2.7',
        riskTrap:
          'Redlining dimensions or welding details that accidentally transfer fabrication liability onto the Architect.',
        inputs: ['Project Manual', 'Approved Material Board', 'Wall Sections'],
        outputs: ['Annotated design-intent review comments'],
      },
      {
        stepNumber: 4,
        title: 'Engineering & Commissioning Verification',
        actorLane: 'consultants',
        actorRole: 'Structural / MEPFP Engineer (+ CxA for controls)',
        actionSummary:
          'Engineers verify structural anchor loads, equipment capacities, and electrical/plumbing connections; CxA reviews BMS control sequences for OPR compliance.',
        documentArtifact: 'Consultant Action Stamp & Comments',
        typicalSla: 'Day 5 to 11',
        standardReference: 'AIA C401 / ASHRAE Guideline 0',
        riskTrap:
          'Approving an alternate equipment model whose larger footprint or voltage requirement conflicts with architectural clearances.',
        inputs: ['Equipment curves', 'Delegated design calcs', 'Sequence of Operations'],
        outputs: ['Coordinated engineering review comments'],
      },
      {
        stepNumber: 5,
        title: 'Unified Action Stamp & Return to GC',
        actorLane: 'ca',
        actorRole: 'Construction Administrator',
        actionSummary:
          'CA reconciles all reviewer comments, applies the firm’s formal Submittal Action Stamp (No Exceptions Taken / Make Corrections Noted / Revise & Resubmit / Rejected), and returns to the GC.',
        documentArtifact: 'Stamped Final Submittal Return',
        typicalSla: 'Day 11 to 14',
        standardReference: 'AIA A201 §4.2.7',
        riskTrap:
          'Using the word "Approved" without standard disclaimer text limiting review to general design-concept conformance.',
        inputs: ['Reconciled studio & consultant markups'],
        outputs: ['Returned submittal authorizing fabrication or requiring resubmission'],
      },
      {
        stepNumber: 6,
        title: 'Fabrication Release & Jobsite Sample Control',
        actorLane: 'gc',
        actorRole: 'General Contractor',
        actionSummary:
          'GC releases fabricators for "No Exceptions / Make Corrections" items, retains approved color/finish samples in the field office, and tracks resubmittals for any rejected items.',
        documentArtifact: 'Approved Field Reference Submittal & Mockup',
        typicalSla: 'Day 14 to 15+',
        standardReference: 'AIA A201 §3.12.8',
        riskTrap:
          'Fabricating materials before final submittal action, which is done entirely at the Contractor’s financial risk.',
        inputs: ['Stamped Final Submittal'],
        outputs: ['Fabricated materials & jobsite benchmark samples'],
      },
    ],
  },

  // 8. DELEGATED DESIGN & DEFERRED SUBMITTALS
  {
    id: 'delegated-design',
    title: 'Delegated Design & AHJ Deferred Submittal Workflow',
    shortTitle: 'Delegated Design',
    group: 'construction-admin',
    groupLabel: 'Construction Admin',
    phaseRange: 'CD to CA Phases',
    typicalCycleTime: '3 to 6 Weeks',
    overview:
      'Handle specialty engineered assemblies (curtain walls, exterior cold-formed framing, monumental stairs, fire sprinklers, temporary shoring) cleanly without blurring professional liability.',
    steps: [
      {
        stepNumber: 1,
        title: 'Performance Criteria & Cover Sheet Listing',
        actorLane: 'design-tech',
        actorRole: 'Project Architect, Spec Writer & Structural Engineer',
        actionSummary:
          'Design team specifies clear performance criteria (wind load, deflection limits, seismic drift, fire ratings) in the Project Manual and lists AHJ Deferred Submittals on the permit cover sheet.',
        documentArtifact: 'Performance Spec + Deferred Submittal Schedule',
        typicalSla: 'CD Phase',
        standardReference: 'AIA A201 §3.12.10 / IBC §107.3.4.1',
        riskTrap:
          'Specifying contradictory prescriptive member sizes alongside performance criteria creates conflicting engineering responsibility.',
        inputs: ['Structural design loads', 'Architectural profiles'],
        outputs: ['Clear contractual criteria for specialty engineers'],
      },
      {
        stepNumber: 2,
        title: 'Specialty PE Engineering & Stamped Package',
        actorLane: 'gc',
        actorRole: 'GC & Specialty Subcontractor’s Licensed PE',
        actionSummary:
          'Subcontractor hires a licensed engineer registered in the project state to calculate reactions, anchorages, and connections, producing PE-sealed drawings and calcs stamped by the GC.',
        documentArtifact: 'PE-Sealed Delegated Design Shop Drawings & Calcs',
        typicalSla: 'Weeks 1 to 2',
        standardReference: 'AIA A201 §3.12.10',
        riskTrap:
          'Accepting calculations sealed by an engineer licensed in another state or lacking the GC’s coordination stamp.',
        inputs: ['Performance specs', 'Base building slab/steel geometry'],
        outputs: ['Stamped delegated design submittal'],
      },
      {
        stepNumber: 3,
        title: 'Base-Building Load & Interface Check',
        actorLane: 'consultants',
        actorRole: 'Structural / MEPFP Engineer of Record',
        actionSummary:
          'Engineer of Record checks that delegated anchor reactions do not overload base building slabs or steel beams, without re-calculating or assuming liability for the specialty PE’s internal design.',
        documentArtifact: 'EOR Compatibility Review Letter',
        typicalSla: 'Week 3',
        standardReference: 'CASE / AIA A201 §3.12.10.1',
        riskTrap:
          'Redlining the specialty PE’s connection welds directly instead of rejecting non-compliant load reactions back to the specialty PE.',
        inputs: ['PE-sealed reaction loads', 'Base structural model'],
        outputs: ['Confirmed load compatibility with main structure'],
      },
      {
        stepNumber: 4,
        title: 'Design-Intent Review & AHJ Transmittal',
        actorLane: 'ca',
        actorRole: 'CA Lead & Architect of Record',
        actionSummary:
          'Architect verifies visual profiles, sightlines, and thermal/water continuity, applies the Delegated Design review stamp, and signs the AHJ deferred submittal transmittal statement.',
        documentArtifact: 'Reviewed Package + AOR Deferred Submittal Letter',
        typicalSla: 'Week 4',
        standardReference: 'IBC §107.3.4.1',
        riskTrap:
          'Sending deferred submittals straight to the Building Department before the Architect/Engineer of Record reviews base-building compatibility.',
        inputs: ['EOR check', 'Architectural profile check'],
        outputs: ['AHJ-ready Deferred Submittal package'],
      },
      {
        stepNumber: 5,
        title: 'AHJ Deferred Permit Approval & Field Install',
        actorLane: 'gc',
        actorRole: 'General Contractor & Specialty Installer',
        actionSummary:
          'Building Department approves the deferred submittal; GC keeps stamped permit copies on site for field inspectors and proceeds with installation and required Special Inspections.',
        documentArtifact: 'AHJ-Approved Deferred Permit Drawings',
        typicalSla: 'Weeks 5 to 6',
        standardReference: 'AHJ Field Inspection',
        riskTrap:
          'Installing curtain wall anchors or fire sprinkler mains prior to AHJ deferred permit approval forces costly stoppages.',
        inputs: ['AHJ approved deferred set'],
        outputs: ['Permitted installation & inspection sign-off'],
      },
    ],
  },

  // 9. CHANGE MANAGEMENT (EXISTING CORE)
  {
    id: 'change-management',
    title: 'Design Modification & Change Order Cycle',
    shortTitle: 'Change Management',
    group: 'construction-admin',
    groupLabel: 'Construction Admin',
    phaseRange: 'CA Phase',
    typicalCycleTime: '14 to 30 Calendar Days',
    overview:
      'Step through the contractual sequence separating no-cost clarifications (ASI), pricing requests (PR), urgent directives (CCD), and legally binding Change Orders (AIA G701).',
    steps: [
      {
        stepNumber: 1,
        title: 'Change Trigger Identification',
        actorLane: 'owner',
        actorRole: 'Owner / Unforeseen Field Condition / AHJ',
        actionSummary:
          'A potential scope change arises from an Owner program addition, an unforeseen concealed field condition, or a Building Official code directive.',
        documentArtifact: 'Change Request / Unforeseen Condition Notice',
        typicalSla: 'Day 0 to 2',
        standardReference: 'AIA A201 §3.7.4 & Article 7',
        riskTrap:
          'Verbal hallway agreements between Owner and Contractor that bypass documentation and trigger later billing disputes.',
        inputs: ['Owner request or field notice', 'Baseline Contract Docs'],
        outputs: ['Authorized scope investigation trigger'],
      },
      {
        stepNumber: 2,
        title: 'Technical Documentation & Instrument Selection',
        actorLane: 'design-tech',
        actorRole: 'PM, Project Architect & Consultants',
        actionSummary:
          'Design team documents the exact technical modification (clouded drawings + revised spec sections). PM verifies whether architectural Additional Services apply before issuing.',
        documentArtifact: 'Proposal Request (PR) or Construction Change Directive (CCD)',
        typicalSla: 'Day 2 to 7',
        standardReference: 'AIA G709 (PR) / AIA G714 (CCD)',
        riskTrap:
          'Issuing an ASI for work that clearly increases contractor cost or schedule. ASIs are strictly for zero-cost, zero-time minor changes.',
        inputs: ['Clouded revision sheets', 'Spec addenda', 'Owner authorization'],
        outputs: ['Formal PR (for pricing) or CCD (urgent Owner-signed directive)'],
      },
      {
        stepNumber: 3,
        title: 'Contractor Cost & Schedule Proposal (PCO)',
        actorLane: 'gc',
        actorRole: 'General Contractor',
        actionSummary:
          'GC solicits trade pricing and submits an itemized Proposed Change Order (PCO) with material quantities, labor hours, contractual markups, and critical-path schedule fragnet.',
        documentArtifact: 'Itemized PCO Backup Package',
        typicalSla: 'Day 7 to 15',
        standardReference: 'AIA A201 §7.3.4',
        riskTrap:
          'Accepting unsubstantiated lump-sum quotes or time extensions that ignore available schedule float.',
        inputs: ['PR / CCD package', 'Subcontractor quotes'],
        outputs: ['Substantiated PCO submitted for review'],
      },
      {
        stepNumber: 4,
        title: 'CA / PM Merit & Pricing Evaluation',
        actorLane: 'ca',
        actorRole: 'Construction Administrator & PM',
        actionSummary:
          'CA verifies scope merit (confirming work is not already in the base contract), checks quantities and markups with consultants, and issues a written recommendation to the Owner.',
        documentArtifact: 'PCO Evaluation Memo & AIA G701 Draft',
        typicalSla: 'Day 15 to 20',
        standardReference: 'AIA A201 §7.2',
        riskTrap:
          'Architect signing a Change Order before the Owner approves the budget impact. The Architect prepares and recommends, while the Owner funds and binds.',
        inputs: ['Itemized PCO', 'Contract markup limits', 'Schedule analysis'],
        outputs: ['Prepared AIA G701 Change Order for triple signature'],
      },
      {
        stepNumber: 5,
        title: 'Triple Execution & Schedule of Values Update',
        actorLane: 'owner',
        actorRole: 'Owner, Architect & General Contractor',
        actionSummary:
          'Owner, Architect, and GC execute the formal AIA G701 Change Order. Once fully signed, the modified Contract Sum and Contract Time flow onto the next G702/G703 Application for Payment.',
        documentArtifact: 'Executed AIA G701 Change Order',
        typicalSla: 'Day 20 to 25',
        standardReference: 'AIA G701',
        riskTrap:
          'Allowing the Contractor to bill for unexecuted PCOs on monthly Pay Applications prior to formal Change Order signature.',
        inputs: ['Approved G701 Change Order'],
        outputs: ['Legally modified Contract Sum, Contract Time & updated G703'],
      },
    ],
  },

  // 10. OAC MEETINGS, FIELD OBSERVATION & NCRs
  {
    id: 'oac-field-observation',
    title: 'OAC Progress Meetings, Site Observation & Deficiency Tracking',
    shortTitle: 'OAC & Field Reports',
    group: 'construction-admin',
    groupLabel: 'Construction Admin',
    phaseRange: 'CA Phase',
    typicalCycleTime: 'Weekly Cadence',
    overview:
      'Keep construction alignment tight through weekly OAC meetings, objective Field Observation Reports, cover-up checks, and disciplined Non-Conformance (NCR) closure.',
    steps: [
      {
        stepNumber: 1,
        title: '3-Week Look-Ahead & Log Preparation',
        actorLane: 'gc',
        actorRole: 'GC Project Manager & Superintendent',
        actionSummary:
          'Before the OAC meeting, GC distributes the updated 3-Week Look-Ahead schedule, open RFI priority list, hot submittals, pending PCO log, and upcoming inspection dates.',
        documentArtifact: 'OAC Pre-Meeting Packet & 3-Week Look-Ahead',
        typicalSla: '24 hrs Pre-OAC',
        standardReference: 'CSI Division 01 31 19',
        riskTrap:
          'Walking into an OAC meeting without pre-distributed logs turns the hour into status reading instead of decision making.',
        inputs: ['Subcontractor look-aheads', 'Project RFI & Submittal logs'],
        outputs: ['Focused OAC agenda targeting critical bottlenecks'],
      },
      {
        stepNumber: 2,
        title: 'Periodic Site Walk & Cover-Up Observation',
        actorLane: 'ca',
        actorRole: 'Construction Administrator (+ Engineers on milestones)',
        actionSummary:
          'CA walks active work areas wearing required PPE, observing progress for general conformance with Contract Documents, especially before wall/ceiling cover-up or concrete pours.',
        documentArtifact: 'Dated Site Photos & Field Notes',
        typicalSla: 'OAC Day',
        standardReference: 'AIA A201 §4.2.2',
        riskTrap:
          'Instructing trade workers directly on site or taking responsibility for jobsite safety means and methods.',
        inputs: ['Conformed Set', 'Approved submittals', 'Prior field report'],
        outputs: ['Objective observations routed through GC Superintendent'],
      },
      {
        stepNumber: 3,
        title: 'OAC Decision Meeting & Minutes',
        actorLane: 'owner',
        actorRole: 'Owner, Architect/CA & GC Leadership',
        actionSummary:
          'Team resolves priority RFIs, material lead-time risks, Owner decisions, and pending change proposals. Clear meeting minutes assign single owners and firm dates to every open item.',
        documentArtifact: 'OAC Meeting Minutes & Action Log',
        typicalSla: 'Within 48 Hours',
        standardReference: 'OAC Protocol',
        riskTrap:
          'Leaving unchallenged inaccuracies in OAC minutes; minutes often become key evidence if a schedule claim arises.',
        inputs: ['Open logs', 'Owner budget/decision items'],
        outputs: ['Published OAC minutes distributed to all parties'],
      },
      {
        stepNumber: 4,
        title: 'Field Observation Report & NCR Issuance',
        actorLane: 'ca',
        actorRole: 'Construction Administrator',
        actionSummary:
          'CA issues a factual Field Report referencing sheet/spec sections. Non-conforming work is logged formally on the Deficiency / NCR Log for tracked correction.',
        documentArtifact: 'Field Observation Report & Open NCR Item',
        typicalSla: 'Within 48 Hours',
        standardReference: 'AIA A201 §4.2.6',
        riskTrap:
          'Writing emotional commentary ("sloppy work") or dictating repair steps instead of citing the contract requirement.',
        inputs: ['Site photos', 'Contract Document citations'],
        outputs: ['Formal written record & tracked NCR'],
      },
      {
        stepNumber: 5,
        title: 'Corrective Remediation & Closure Verification',
        actorLane: 'gc',
        actorRole: 'General Contractor & Trade Subcontractor',
        actionSummary:
          'GC corrects non-conforming work (or obtains Engineer-approved repair detail), posts verification photos, and confirms closure with CA/Special Inspector prior to cover-up.',
        documentArtifact: 'Closed NCR Record with Verification Photo',
        typicalSla: 'Prior to Cover-Up',
        standardReference: 'Quality Control Log',
        riskTrap:
          'Closing up rated walls or ceilings while an NCR or firestopping deficiency remains open.',
        inputs: ['Open NCR', 'Engineer repair sketch if structural'],
        outputs: ['Verified compliant installation'],
      },
    ],
  },

  // 11. MONTHLY PAY APPLICATION CERTIFICATION
  {
    id: 'pay-application',
    title: 'Monthly Pay Application & Lien Waiver Certification',
    shortTitle: 'Pay Applications',
    group: 'quality-closeout',
    groupLabel: 'Financials, QA & Closeout',
    phaseRange: 'CA Phase',
    typicalCycleTime: 'Monthly (7-Day Review SLA)',
    overview:
      'Protect Owner cash flow and keep trade contractors paid on time by verifying installed percentages, stored materials, retainage, and lien waivers against observed progress.',
    steps: [
      {
        stepNumber: 1,
        title: 'Pencil Copy Draft & Progress Walk',
        actorLane: 'gc',
        actorRole: 'General Contractor PM',
        actionSummary:
          'Around the 25th of the month, GC drafts a Pencil Copy of the AIA G703 Schedule of Values estimating work completed through month-end and reviews it informally with the CA.',
        documentArtifact: 'Draft Pencil Copy (AIA G703 Continuation)',
        typicalSla: 'Day 25 of Month',
        standardReference: 'AIA A201 §9.3',
        riskTrap:
          'Skipping the Pencil Copy step leads to formal Pay Application rejections and delayed subcontractor payments.',
        inputs: ['Approved baseline SOV', 'Executed Change Orders'],
        outputs: ['Pre-aligned monthly completion percentages'],
      },
      {
        stepNumber: 2,
        title: 'Formal Notarized Billing & Backup Package',
        actorLane: 'gc',
        actorRole: 'General Contractor Accounting & PM',
        actionSummary:
          'GC submits the formal notarized AIA G702/G703 package accompanied by conditional current lien waivers, unconditional prior-month waivers, updated CPM schedule, and stored-material proof.',
        documentArtifact: 'Notarized AIA G702/G703 + Lien Waivers',
        typicalSla: 'Day 1 of Month',
        standardReference: 'AIA G702 / G703',
        riskTrap:
          'Billing for unexecuted PCOs or off-site stored materials lacking bonded warehouse insurance certificates and bills of sale.',
        inputs: ['Agreed Pencil Copy', 'Subcontractor lien waivers', 'CPM update'],
        outputs: ['Complete formal Application for Payment'],
      },
      {
        stepNumber: 3,
        title: 'Field Conformance, Retainage & As-Built Audit',
        actorLane: 'ca',
        actorRole: 'Construction Administrator (& Consultants)',
        actionSummary:
          'CA checks line-item percentages against site observations and consultant notes, verifies retainage math, confirms up-to-date jobsite as-built redlines, and verifies no unresolved major NCRs.',
        documentArtifact: 'CA Billing Audit Checklist',
        typicalSla: 'Days 2 to 6',
        standardReference: 'AIA A201 §9.4 & §9.5',
        riskTrap:
          'Certifying 100% completion on MEP or facade line items before testing, balancing, or punch list work is done.',
        inputs: ['Formal G702/G703', 'Field Reports', 'Jobsite As-Built check'],
        outputs: ['Verified amount eligible for certification'],
      },
      {
        stepNumber: 4,
        title: 'Certificate for Payment Issuance',
        actorLane: 'ca',
        actorRole: 'Construction Administrator / PM',
        actionSummary:
          'Architect signs the Certificate for Payment on AIA G702 for the verified sum (or issues written notice explaining any withheld portion under §9.5) and transmits it to the Owner.',
        documentArtifact: 'Certified AIA G702 Transmitted to Owner',
        typicalSla: 'Day 7 (Contract SLA)',
        standardReference: 'AIA A201 §9.4.1',
        riskTrap:
          'Missing the contractual 7-day certification deadline without written justification violates Owner-Architect obligations.',
        inputs: ['Verified billing audit'],
        outputs: ['Signed Certificate for Payment'],
      },
      {
        stepNumber: 5,
        title: 'Owner Disbursement & Unconditional Waivers',
        actorLane: 'owner',
        actorRole: 'Owner Accounting / Lender',
        actionSummary:
          'Owner (and construction lender, if financed) funds the certified amount per contract terms (typically net 30). GC pays subcontractors and collects unconditional waivers for next month.',
        documentArtifact: 'Payment Disbursement & Next-Cycle Unconditional Waivers',
        typicalSla: 'Per Contract (15 to 30 Days)',
        standardReference: 'Prompt Payment Laws',
        riskTrap:
          'Failing to collect unconditional waivers from lower-tier subcontractors/suppliers leaves the property exposed to mechanic’s liens.',
        inputs: ['Certified AIA G702'],
        outputs: ['Cleared progress payment & protected property title'],
      },
    ],
  },

  // 12. MOCKUPS, SPECIAL INSPECTIONS & QA TESTING
  {
    id: 'mockups-qa-testing',
    title: 'Mockups, Envelope Testing & Special Inspections (QA)',
    shortTitle: 'Mockups & QA Tests',
    group: 'quality-closeout',
    groupLabel: 'Financials, QA & Closeout',
    phaseRange: 'CA Phase',
    typicalCycleTime: '2 to 4 Weeks per System',
    overview:
      'Catch waterproofing, glazing, structural, and aesthetic issues before full production by running pre-installation conferences, standalone mockups, BECx tests, and IBC Chapter 17 Special Inspections.',
    steps: [
      {
        stepNumber: 1,
        title: 'Pre-Installation Conference',
        actorLane: 'gc',
        actorRole: 'GC, Trade Foreman, Manufacturer Rep & CA',
        actionSummary:
          'Prior to exterior enclosure, roofing, or structural work, team meets on site to verify approved submittals, substrate prep, flashing overlap sequence, and manufacturer warranty rules.',
        documentArtifact: 'Pre-Installation Meeting Minutes',
        typicalSla: '2 Weeks Pre-Install',
        standardReference: 'CSI Division 01 31 00',
        riskTrap:
          'Starting membrane waterproofing or cladding installation without the manufacturer’s technical representative reviewing substrate moisture.',
        inputs: ['Approved shop drawings', 'Spec Part 3 execution rules'],
        outputs: ['Aligned trade sequence & warranty conditions'],
      },
      {
        stepNumber: 2,
        title: 'Standalone Mockup Construction',
        actorLane: 'gc',
        actorRole: 'General Contractor & Enclosure Trades',
        actionSummary:
          'Trades build a full-scale mockup incorporating typical wall backup, air/water barrier, flashing, glazing, cladding joints, and sealants using actual field crews and approved products.',
        documentArtifact: 'Built Full-Scale Project Mockup',
        typicalSla: '60+ Days Pre-Production',
        standardReference: 'CSI Division 01 43 39',
        riskTrap:
          'Building the mockup too late (after curtain wall metal is already extruded) eliminates the ability to adjust profiles if tests fail.',
        inputs: ['Approved material samples', 'Mockup detail sheets'],
        outputs: ['Testable full-scale assembly'],
      },
      {
        stepNumber: 3,
        title: 'Air/Water Penetration & Structural Testing',
        actorLane: 'ops',
        actorRole: 'BECx Agent / Independent Testing Agency',
        actionSummary:
          'Third-party testing lab conducts ASTM E1105 / AAMA 501.2 water spray and air leakage tests on the enclosure mockup (and IBC Ch. 17 Special Inspectors test concrete breaks, steel welds, and bolts).',
        documentArtifact: 'Certified Lab / Special Inspection Test Reports',
        typicalSla: 'During Mockup & Install',
        standardReference: 'ASTM E1105 / IBC Chapter 17',
        riskTrap:
          'Allowing the installing subcontractor to run their own compliance tests instead of an Owner-retained independent testing agency.',
        inputs: ['Built mockup or active structural pours'],
        outputs: ['Pass/fail quantitative test reports'],
      },
      {
        stepNumber: 4,
        title: 'Design & Technical Sign-Off Benchmark',
        actorLane: 'design-tech',
        actorRole: 'Design Architect, PA, CA & Owner',
        actionSummary:
          'Once performance tests pass, the design team and Owner inspect visual alignment, reveal tolerances, glass tint, and stone variation at specified viewing distances and sign off the benchmark.',
        documentArtifact: 'Signed Mockup Acceptance Memo',
        typicalSla: 'Within 5 Days of Pass',
        standardReference: 'CSI Division 01 43 39',
        riskTrap:
          'Demolishing the approved mockup before exterior cladding installation finishes removes the physical standard for resolving field finish disputes.',
        inputs: ['Passing test report', 'Visual mockup inspection'],
        outputs: ['Permanent jobsite quality standard'],
      },
      {
        stepNumber: 5,
        title: 'Final Special Inspection Compliance Letter',
        actorLane: 'consultants',
        actorRole: 'Special Inspector & Structural Engineer',
        actionSummary:
          'All open testing discrepancies are resolved and closed; the Owner’s Special Inspection agency issues the Final Report of Special Inspections required by the Building Official for occupancy.',
        documentArtifact: 'Final IBC Chapter 17 Compliance Letter',
        typicalSla: 'Pre-CO Closeout',
        standardReference: 'IBC §1704.2.4',
        riskTrap:
          'Missing a single concrete cylinder report or high-strength bolt test record can hold up the Certificate of Occupancy.',
        inputs: ['Daily inspection logs', 'Closed deficiency items'],
        outputs: ['AHJ-accepted structural/life-safety compliance record'],
      },
    ],
  },

  // 13. SUBSTANTIAL COMPLETION, PUNCH LIST & FINAL CLOSEOUT
  {
    id: 'substantial-completion',
    title: 'Substantial Completion, Punch List & Final Closeout',
    shortTitle: 'Closeout & Punch List',
    group: 'quality-closeout',
    groupLabel: 'Financials, QA & Closeout',
    phaseRange: 'CA to OP Phases',
    typicalCycleTime: '30 to 60 Days',
    overview:
      'Transition cleanly from construction into legal occupancy: run the GC and Architect punch walks, secure TCO/CO, issue AIA G704 Substantial Completion, and close out final retainage.',
    steps: [
      {
        stepNumber: 1,
        title: 'Contractor Pre-Punch & Readiness Notice',
        actorLane: 'gc',
        actorRole: 'General Contractor',
        actionSummary:
          'GC completes internal quality walks, compiles the initial comprehensive Punch List per AIA A201 §9.8.2, clears AHJ life-safety/fire/elevator inspections, and requests Substantial Completion review.',
        documentArtifact: 'GC Comprehensive Initial Punch List & Request',
        typicalSla: 'Day 0',
        standardReference: 'AIA A201 §9.8.2',
        riskTrap:
          'Calling the Design Team out for a punch walk when rooms are still full of ladders, unpainted walls, and unfinished ceiling tiles.',
        inputs: ['Completed work areas', 'AHJ inspection sign-offs'],
        outputs: ['GC initial punch list submitted to CA'],
      },
      {
        stepNumber: 2,
        title: 'Design Team Verification Walk & Master Punch List',
        actorLane: 'ca',
        actorRole: 'CA Lead, PA, DA & Engineering Consultants',
        actionSummary:
          'Architect and Engineers inspect the building room by room against the GC’s list, logging remaining cosmetic or functional items with room numbers, trade responsibility, and photos.',
        documentArtifact: 'Consolidated Master Punch List',
        typicalSla: 'Days 3 to 7',
        standardReference: 'AIA A201 §9.8.3',
        riskTrap:
          'Issuing vague punch comments ("clean corridor") without exact room numbers or trade tags makes verification impossible.',
        inputs: ['GC initial punch list', 'Conformed Set & Finish Schedule'],
        outputs: ['Numbered, room-indexed Master Punch List'],
      },
      {
        stepNumber: 3,
        title: 'Certificate of Occupancy & AIA G704 Issuance',
        actorLane: 'owner',
        actorRole: 'AHJ, CA Lead, Owner & GC',
        actionSummary:
          'Building Official issues TCO or Final CO. Architect issues AIA G704 Certificate of Substantial Completion attaching the Punch List, completion deadline, and Owner/GC turnover duties.',
        documentArtifact: 'TCO/CO + Executed AIA G704 Substantial Completion',
        typicalSla: 'Days 10 to 14',
        standardReference: 'AIA G704 / §9.8.4',
        riskTrap:
          'Signing G704 before fire alarm, elevator, and egress approvals are granted creates severe life-safety and insurance exposure.',
        inputs: ['AHJ CO / TCO', 'Master Punch List', 'Cx readiness'],
        outputs: ['Legal Owner occupancy & start of 1-year warranty clock'],
      },
      {
        stepNumber: 4,
        title: 'Back-Punch Verification & Closeout Submittals',
        actorLane: 'gc',
        actorRole: 'General Contractor & CA Lead',
        actionSummary:
          'GC completes 100% of punch items (verified during Architect Back-Punch) and submits O&M manuals, warranties, attic stock receipts, record drawings, G706 Affidavit, and G707 Consent of Surety.',
        documentArtifact: '100% Signed Back-Punch + Closeout Package',
        typicalSla: 'Days 15 to 45',
        standardReference: 'AIA G706 / G707 / Div 01 77 00',
        riskTrap:
          'Allowing GC demobilization before manufacturer extended roof/glazing warranties and final unconditional lien waivers are delivered.',
        inputs: ['Master Punch List', 'Closeout checklist'],
        outputs: ['Verified Final Completion documentation'],
      },
      {
        stepNumber: 5,
        title: 'Final Payment Certification & Retainage Release',
        actorLane: 'owner',
        actorRole: 'CA Lead & Owner',
        actionSummary:
          'Once every closeout artifact and punch item is signed off, Architect certifies the Final Application for Payment and Owner releases final retainage, closing the Construction Contract.',
        documentArtifact: 'Final Certificate for Payment (AIA G702 Final)',
        typicalSla: 'Days 45 to 60',
        standardReference: 'AIA A201 §9.10',
        riskTrap:
          'Releasing final retainage while open Commissioning issues or missing COBie data remain unresolved removes Owner leverage.',
        inputs: ['G706 / G707', 'Verified O&Ms & As-Builts'],
        outputs: ['Closed construction contract & active warranty period'],
      },
    ],
  },

  // 14. BIM-TO-OPS, COMMISSIONING & 10-MONTH WARRANTY
  {
    id: 'bim-handover',
    title: 'Commissioning, COBie Digital Handover & 10-Month Warranty',
    shortTitle: 'Cx, COBie & Warranty',
    group: 'quality-closeout',
    groupLabel: 'Financials, QA & Closeout',
    phaseRange: 'PD to OP Lifecycle',
    typicalCycleTime: 'Full Lifecycle + 12 Mos Ops',
    overview:
      'Deliver a building that actually runs as designed: connect Owner BIM/FM requirements through TAB, Functional Performance Testing, CMMS handover, seasonal tests, and the 10-month warranty review.',
    steps: [
      {
        stepNumber: 1,
        title: 'Owner BIM & Asset Data Requirements',
        actorLane: 'owner',
        actorRole: 'Owner & Facility Management',
        actionSummary:
          'Owner and FM define what digital asset data, room numbering standards, and CMMS/COBie fields will be needed on day one of building operations.',
        documentArtifact: 'Owner BIM Requirements & COBie Data Spec',
        typicalSla: 'Pre-Design',
        standardReference: 'AIA E203 / G202 & NBIMS-US',
        riskTrap:
          'Asking vaguely for "a LOD 500 BIM model" without defining actual maintainable asset parameters, creating expensive, unusable geometry.',
        inputs: ['FM CMMS database schema', 'Campus space standards'],
        outputs: ['Measurable BIM & COBie spec attached to design & construction contracts'],
      },
      {
        stepNumber: 2,
        title: 'Design Authoring & Asset Tag Consistency',
        actorLane: 'design-tech',
        actorRole: 'BIM Manager, PA & Consultants',
        actionSummary:
          'Design team aligns room numbers and maintainable equipment tags (AHU-1, VAV-204, P-1) across BIM models, schedules, and specifications through LOD 300.',
        documentArtifact: 'Coordinated LOD 300 Models & Equipment Schedules',
        typicalSla: 'SD to CD',
        standardReference: 'NBIMS-US / COBie',
        riskTrap:
          'Inconsistent room numbers across Architectural plans, MEP schedules, and door hardware, which breaks downstream FM databases.',
        inputs: ['Owner BIM Requirements', 'Equipment schedules'],
        outputs: ['Consistent asset IDs ready for trade population'],
      },
      {
        stepNumber: 3,
        title: 'Start-Up, TAB & As-Built Asset Capture',
        actorLane: 'gc',
        actorRole: 'GC VDC, Trade Contractors & TAB Agency',
        actionSummary:
          'Trades complete Pre-Functional Checklists, independent TAB balances airflows and water flows, and GC captures serial numbers, warranty dates, and field as-builts into COBie.',
        documentArtifact: 'Verified TAB Report + Populated COBie / As-Builts',
        typicalSla: 'Late CA Phase',
        standardReference: 'CSI 01 78 00 / NEBB / AABC',
        riskTrap:
          'Waiting until the final two weeks before occupancy to ask subcontractors for serial numbers and O&M PDFs.',
        inputs: ['Approved submittals', 'Equipment nameplates', 'Field redlines'],
        outputs: ['Balanced systems & structured asset handover files'],
      },
      {
        stepNumber: 4,
        title: 'Functional Performance Testing & CMMS Import',
        actorLane: 'ops',
        actorRole: 'Commissioning Agent & Facility Manager',
        actionSummary:
          'CxA executes live Functional Performance Tests across HVAC, lighting, controls, and emergency power; FM validates recorded operator training and imports COBie/IFC data into CMMS.',
        documentArtifact: 'Final Cx Report, Systems Manual & Live CMMS Asset DB',
        typicalSla: 'Closeout',
        standardReference: 'ASHRAE Guideline 0 / NBIMS-US COBie',
        riskTrap:
          'Releasing final contractor retainage before testing whether the handover files actually import cleanly into the Owner’s CMMS.',
        inputs: ['TAB Report', 'As-built IFC/COBie export', 'O&M Manuals'],
        outputs: ['Verified building performance & live maintenance schedules'],
      },
      {
        stepNumber: 5,
        title: 'Seasonal Testing & 10-Month Warranty Review',
        actorLane: 'ops',
        actorRole: 'CxA, FM, PM, CA & General Contractor',
        actionSummary:
          'CxA runs deferred opposite-season HVAC testing (winter heating or summer cooling), and the team walks the occupied building at Month 10 so the GC fixes defects before the 1-year correction period ends.',
        documentArtifact: 'Seasonal Cx Addendum & 10-Month Warranty Punch List',
        typicalSla: 'Months 6 to 11 Post-CO',
        standardReference: 'AIA A201 §12.2',
        riskTrap:
          'Forgetting the 10-month review lets latent roof leaks, door closers, or seasonal control bugs slip past the Contractor’s free 1-year correction window.',
        inputs: ['FM work-order log', 'BMS trend data', 'Substantial Completion date'],
        outputs: ['Warranty repairs completed prior to Month 12'],
      },
    ],
  },

  // 15. DRAWING & SHEET LITERACY WALKTHROUGH
  {
    id: 'drawing-sheet-literacy',
    title: 'Reading a Construction Drawing Set: Index to Detail & Spec',
    shortTitle: 'Drawing & Sheet Literacy',
    group: 'predesign-design',
    groupLabel: 'Pre-Design & Design',
    phaseRange: 'SD to CA',
    typicalCycleTime: 'Daily Studio & Field Skill',
    overview:
      'Trace how newcomers and experienced reviewers move through a 400-sheet drawing set from the G001 Sheet Index and Title Block down to structural gridlines, section bubbles, enlarged details, schedules, and CSI specifications.',
    steps: [
      {
        stepNumber: 1,
        title: 'Title Block, Issue Status & G001 Sheet Index',
        actorLane: 'design-tech',
        actorRole: 'Job Captain & Project Architect',
        actionSummary:
          'Start on Cover/G001 to verify the Sheet Index, discipline prefixes (G, C, L, A, I, S, M, E, P, FP), and the latest Revision Delta date in the Title Block before reading any plan.',
        documentArtifact: 'G001 Cover / Sheet Index & Title Block',
        typicalSla: 'Step 1 Check',
        standardReference: 'U.S. National CAD Standard (NCS)',
        riskTrap:
          'Reviewing or quoting from an outdated Permit Set PDF instead of checking the Title Block issue status and revision table for the latest Conformed IFC or Addendum sheet.',
        inputs: ['Current drawing set', 'Drawing Issue Register'],
        outputs: ['Confirmed current sheet list & discipline map'],
      },
      {
        stepNumber: 2,
        title: 'Floor Plan, North Arrow, Gridlines & Match Lines',
        actorLane: 'design-tech',
        actorRole: 'Architectural Designer / Job Captain',
        actionSummary:
          'Locate the target room using structural gridlines (e.g., Grid C-4), verify the True/Project North arrow, and follow Match Lines when large floor plates split across Sector A, B, and C sheets.',
        documentArtifact: 'Overall & Sector Floor Plans (A100 Series)',
        typicalSla: 'Macro Orientation',
        standardReference: 'NCS Module 1 / Graphic Standards',
        riskTrap:
          'Scaling dimensions with a ruler off a half-size printed PDF instead of reading written dimension strings or verifying graphic scales and NTS notes.',
        inputs: ['Sheet A100-series plans', 'Structural grid S100 overlay'],
        outputs: ['Exact spatial coordinates & partition tags'],
      },
      {
        stepNumber: 3,
        title: 'Building Sections, Wall Sections & Elevation Callouts',
        actorLane: 'consultants',
        actorRole: 'Project Architect & Structural / MEP Engineers',
        actionSummary:
          'Follow the Section Cut arrow and callout bubble (for example, "2 / A301" means Section 2 on Sheet A301) to read vertical floor-to-floor heights, slab edges, ceiling plenums, and structural beam depths.',
        documentArtifact: 'Building & Wall Sections (A300 / S300 Series)',
        typicalSla: 'Vertical Coordination',
        standardReference: 'CSI Uniform Drawing System (UDS)',
        riskTrap:
          'Reading a floor plan in isolation without checking the reflected ceiling plan (A120s) and building section, missing soffit drops or sloped roofs.',
        inputs: ['Plan section tags', 'Reflected Ceiling Plan', 'Structural sections'],
        outputs: ['Verified vertical clearances & assembly stack-ups'],
      },
      {
        stepNumber: 4,
        title: 'Enlarged Details, Keynotes & Revision Clouds',
        actorLane: 'ca',
        actorRole: 'CA Lead & Field Superintendent',
        actionSummary:
          'Zoom into large-scale details (A500 series at 1-1/2" or 3" = 1\'-0") to check flashing laps, sealant joints, and fastener spacing. Inspect every Revision Cloud and numbered Delta triangle for post-bid changes.',
        documentArtifact: 'Enlarged Details (A500s) & Clouded Revisions',
        typicalSla: 'Detail Verification',
        standardReference: 'NCS Annotation & Revision Clouds',
        riskTrap:
          'Missing a small numbered Keynote or Delta-3 Revision Cloud inside an enlarged window-head detail, causing the trade to build the superseded detail.',
        inputs: ['Detail callout bubbles', 'Keynote legend', 'Addendum / ASI deltas'],
        outputs: ['Verified buildable detail & current revision scope'],
      },
      {
        stepNumber: 5,
        title: 'Schedules & CSI Project Manual Cross-Check',
        actorLane: 'gc',
        actorRole: 'GC Project Engineer, Spec Writer & Trades',
        actionSummary:
          'Cross-reference plan tags (Door 204A, Wall Type P3, Finish CPT-2) against the A600-series Schedules, then open the matching CSI MasterFormat specification section for product grade, testing, and warranty rules.',
        documentArtifact: 'Door / Finish / Equipment Schedules + CSI Spec Section',
        typicalSla: 'Complete Scope Read',
        standardReference: 'CSI MasterFormat / AIA A201 §1.2',
        riskTrap:
          'Assuming drawings tell the whole story; drawings show where and how much, while the Project Manual specs define material quality, performance tests, and submittals.',
        inputs: ['Plan tags', 'A600-series schedules', 'CSI Project Manual'],
        outputs: ['Complete, coordinated reading of Contract Documents'],
      },
    ],
  },

  // 16. PIM, TRANSMITTALS & DOCUMENT CONTROL
  {
    id: 'pim-document-control',
    title: 'Project Information Management (PIM), Transmittals & Record Archive',
    shortTitle: 'PIM & Document Control',
    group: 'predesign-design',
    groupLabel: 'Pre-Design & Design',
    phaseRange: 'PD to OP',
    typicalCycleTime: 'Continuous Project Lifecycle',
    overview:
      'Control project records across design and construction through standardized naming, shared email filing, numbered transmittals, drawing issue registers, action-item tracking, and legal retention.',
    steps: [
      {
        stepNumber: 1,
        title: 'PIM Directory Setup & File Naming Protocol',
        actorLane: 'design-tech',
        actorRole: 'Document Controller & BIM Manager',
        actionSummary:
          'Configure the project folder taxonomy, shared portal access roles, and file-naming conventions at Pre-Design kickoff so internal staff and external consultants upload clean, predictable filenames.',
        documentArtifact: 'PIM Setup Guide & Portal Permission Matrix',
        typicalSla: 'Week 1 (Kickoff)',
        standardReference: 'AIA G201 / U.S. NCS',
        riskTrap:
          'Allowing ad-hoc personal folders and vague filenames like "Revised_Plan_v2_FINAL.pdf", which causes bidders or field crews to pull superseded drawings.',
        inputs: ['Project number', 'Team roster', 'Owner portal requirements'],
        outputs: ['Structured project workspace & access controls'],
      },
      {
        stepNumber: 2,
        title: 'Project Email Filing & Action-Item Logging',
        actorLane: 'ca',
        actorRole: 'Document Controller, PM & CA Lead',
        actionSummary:
          'File substantive project emails (Owner directions, consultant confirmations, code clarifications) out of personal inboxes into the shared project archive and log open follow-ups in the Action-Item Log.',
        documentArtifact: 'Filed Project Email Archive & Action-Item Log',
        typicalSla: 'Daily / Weekly',
        standardReference: 'Firm PIM Standard',
        riskTrap:
          'Leaving critical Owner scope decisions buried inside one employee’s inbox who later rotates off the project or leaves the firm.',
        inputs: ['Project correspondence', 'Design & OAC meeting notes'],
        outputs: ['Searchable shared correspondence record & owned action items'],
      },
      {
        stepNumber: 3,
        title: 'Formal Transmittal Issuance & Receipt Confirmation',
        actorLane: 'ca',
        actorRole: 'Document Controller & Project Manager',
        actionSummary:
          'Package every external deliverable (SD/DD/CD sets, Permit submissions, Addenda, ASIs, BIM exchanges) with a numbered Formal Transmittal listing exact files, revision numbers, recipients, and issue purpose.',
        documentArtifact: 'Numbered Transmittal (AIA G810) & Download Receipt',
        typicalSla: 'Every Formal Issue',
        standardReference: 'AIA G810 (Transmittal)',
        riskTrap:
          'Dropping revised PDFs into a shared drive without a formal transmittal or recipient receipt, making it impossible to prove when the contractor received the change.',
        inputs: ['QA-checked sheets & specs', 'Distribution list'],
        outputs: ['Timestamped transmittal record & delivery proof'],
      },
      {
        stepNumber: 4,
        title: 'Master Drawing Issue Register & Revision Control',
        actorLane: 'design-tech',
        actorRole: 'Document Controller & Job Captain',
        actionSummary:
          'Update the Master Drawing Issue Register grid for every sheet revision so any team member can see at a glance which sheets changed in Permit, Addendum 1, IFC, or ASI-06.',
        documentArtifact: 'Master Drawing Issue Register',
        typicalSla: 'Synced at Every Release',
        standardReference: 'Drawing Revision Matrix',
        riskTrap:
          'Issuing isolated sketch PDFs without updating the sheet register, leaving the field team unsure whether the base sheet or a later sketch governs.',
        inputs: ['Sheet index', 'Clouded revision dates & deltas'],
        outputs: ['Single source of truth for current sheet revisions'],
      },
      {
        stepNumber: 5,
        title: 'Read-Only Closeout Archive & Legal Hold Compliance',
        actorLane: 'owner',
        actorRole: 'Document Controller, PIC & Firm Risk Manager',
        actionSummary:
          'Compile a complete, read-only Project Closeout Archive at completion (contracts, IFC set, RFIs, submittals, Change Orders, field photos, filed emails) and lock it for the full state Statute of Repose or any Legal Hold.',
        documentArtifact: 'Read-Only Closeout Archive & Retention Log',
        typicalSla: 'Closeout + 7 to 12 Years',
        standardReference: 'Statute of Repose / E&O Retention',
        riskTrap:
          'Purging project email servers or cloud workspaces after 2 years while state Statutes of Repose remain active for 10 years.',
        inputs: ['All closed logs', 'Executed contracts', 'Final CO & closeout records'],
        outputs: ['Defensible long-term legal & institutional archive'],
      },
    ],
  },

  // 17. RENOVATION & OCCUPIED-CAMPUS CONSTRUCTION
  {
    id: 'renovation-occupied-phasing',
    title: 'Occupied-Campus Renovation: Hazmat, ICRA, Shutdowns & Phased Occupancy',
    shortTitle: 'Occupied Renovation & ICRA',
    group: 'construction-admin',
    groupLabel: 'Construction Admin',
    phaseRange: 'PD to CA',
    typicalCycleTime: 'Phased Multi-Month Execution',
    overview:
      'Execute complex renovations inside live hospitals, universities, laboratories, and offices without disrupting adjacent occupants, patient safety, or critical campus utilities.',
    steps: [
      {
        stepNumber: 1,
        title: 'Phase I/II ESA & Hazardous Material Abatement',
        actorLane: 'owner',
        actorRole: 'Owner Environmental Consultant & Abatement Contractor',
        actionSummary:
          'Before demolition starts, the Owner completes Phase I/II Environmental Site Assessments and asbestos/lead/PCB surveys; licensed abatement crews remove hazardous materials and issue third-party air-clearance certificates.',
        documentArtifact: 'Phase I/II ESA & Hazmat Air Clearance Certificate',
        typicalSla: 'Pre-Demolition',
        standardReference: 'EPA AHERA / OSHA 1926.1101',
        riskTrap:
          'Letting demolition crews open walls in pre-1980 buildings before verifying written hazmat clearance, triggering immediate OSHA shutdowns and remediation claims.',
        inputs: ['Existing building records', 'Bulk material lab sampling'],
        outputs: ['Cleared work zone safe for selective demolition'],
      },
      {
        stepNumber: 2,
        title: 'Existing Conditions Verification & Selective Probe',
        actorLane: 'design-tech',
        actorRole: 'Project Architect, Engineers & GC',
        actionSummary:
          'Run LiDAR laser scanning, above-ceiling probes, and slab X-ray/GPR scans prior to cutting concrete or locking fabrication dimensions, documenting deviations from old record drawings.',
        documentArtifact: 'Point Cloud / Existing Conditions Verification Report',
        typicalSla: 'DD to Early CA',
        standardReference: 'LiDAR Scan-to-BIM / GPR Scanning',
        riskTrap:
          'Trusting 40-year-old paper blueprints as accurate; hidden post-tension cables, undocumented pipes, or out-of-plumb walls routinely require field adjustments.',
        inputs: ['Legacy archive drawings', 'Laser scan & GPR survey'],
        outputs: ['Verified as-existing geometry & conflict notices'],
      },
      {
        stepNumber: 3,
        title: 'ICRA Containment, Dust & Noise Controls',
        actorLane: 'gc',
        actorRole: 'GC Superintendent & Hospital Infection Control / FM',
        actionSummary:
          'Erect full-height hard barriers (Class III/IV ICRA in healthcare), install HEPA negative-air machines with continuous digital pressure monitors, tacky walk-off mats, and acoustic schedules for adjacent occupied zones.',
        documentArtifact: 'Signed ICRA Permit & Daily Negative-Pressure Log',
        typicalSla: 'Daily Monitoring',
        standardReference: 'ASHE ICRA 2.0 / FGI Guidelines',
        riskTrap:
          'Positive airflow leaking construction dust (such as Aspergillus spores) into adjacent clinical corridors or active labs, forcing immediate clinical evacuation.',
        inputs: ['ICRA Risk Matrix', 'Phasing plans', 'Facility rules'],
        outputs: ['Inspected containment barrier & active work permit'],
      },
      {
        stepNumber: 4,
        title: '14-Day Utility Shutdown Request & Method of Procedure (MOP)',
        actorLane: 'ops',
        actorRole: 'GC MEP Lead, CA & Campus Facilities Engineering',
        actionSummary:
          'Submit a written Utility Shutdown Request at least 10 to 14 days ahead along with a step-by-step Method of Procedure (MOP) detailing exact isolation valves/breakers, backup power/water, duration, testing, and rollback plan.',
        documentArtifact: 'Approved Utility Shutdown Permit & MOP',
        typicalSla: '10 to 14 Days Advance Notice',
        standardReference: 'Campus Facilities MOP Protocol',
        riskTrap:
          'Requesting a Friday shutdown on Thursday afternoon or closing the wrong unlabeled campus valve, knocking out an active data center or operating room.',
        inputs: ['Valve/panel tracing', 'Off-hours work plan', 'FM sign-off'],
        outputs: ['Safe, zero-incident utility tie-in & system restoration'],
      },
      {
        stepNumber: 5,
        title: 'Phased TCO, Swing-Space Move & Next-Phase Turnover',
        actorLane: 'ca',
        actorRole: 'CA Lead, AHJ Inspector, Owner & GC',
        actionSummary:
          'Inspect and commission Phase 1 for a Temporary Certificate of Occupancy (TCO), move live building occupants into the finished Swing Space, and release the vacated wing for Phase 2 demolition.',
        documentArtifact: 'Phased TCO, Partial Substantial Completion & Move Schedule',
        typicalSla: 'Phase Gate Milestones',
        standardReference: 'IBC §111.3 (TCO) / AIA G704',
        riskTrap:
          'Failing to separate life-safety egress paths and active fire alarm zones between the newly occupied phase and the adjacent active construction zone.',
        inputs: ['Partial commissioning', 'AHJ fire-marshal walk', 'Move logistics'],
        outputs: ['Occupied Phase 1 & cleared site for Phase 2'],
      },
    ],
  },

  // 18. PUBLIC-SECTOR RULES, LENDER DRAWS & CONSTRUCTION CLAIMS
  {
    id: 'public-compliance-claims',
    title: 'Public Rules, Lender Draw Audits & Construction Claims Resolution',
    shortTitle: 'Public Rules & Claims',
    group: 'quality-closeout',
    groupLabel: 'Financials, QA & Closeout',
    phaseRange: 'BN to OP',
    typicalCycleTime: 'Monthly & Dispute-Triggered',
    overview:
      'Compare statutory public-sector requirements (prevailing wage, MWBE/DBE goals, open-bid laws, Buy America) and private lender draw inspections, then trace how constructive changes, acceleration, and delay claims are evaluated.',
    steps: [
      {
        stepNumber: 1,
        title: 'Public Open-Bid, MWBE/DBE & Buy America (BABA) Setup',
        actorLane: 'owner',
        actorRole: 'Public Agency / Spec Writer / GC Compliance Lead',
        actionSummary:
          'Establish open-bid "or equal" specifications (no unjustified sole-source specs), set MWBE/DBE/SBE subcontractor participation goals, and verify Buy America (BABA) domestic iron, steel, and manufactured product rules before bidding.',
        documentArtifact: 'Public Bid Package, MWBE Plan & BABA Certifications',
        typicalSla: 'CD & Bidding Phase',
        standardReference: 'Public Bidding Statutes / BABA',
        riskTrap:
          'Writing proprietary single-brand specs on a publicly funded job without a documented statutory sole-source justification, triggering bid protests.',
        inputs: ['Funding grant conditions', 'Division 00 procurement rules'],
        outputs: ['Compliant public bid documents & trade participation plan'],
      },
      {
        stepNumber: 2,
        title: 'Certified Payroll (Davis-Bacon) & Lender Draw Inspection',
        actorLane: 'ca',
        actorRole: 'CA Lead, Compliance Officer & Construction Lender Inspector',
        actionSummary:
          'On public jobs, audit weekly Davis-Bacon / state prevailing-wage Certified Payrolls and MWBE payment reports before approving pay apps. On privately financed jobs, walk the site with the Construction Lender’s Draw Inspector to verify stored materials and % complete.',
        documentArtifact: 'Certified Payrolls / Lender Draw Inspection Report',
        typicalSla: 'Monthly Pay Cycle',
        standardReference: 'Davis-Bacon Act (WH-347) / Lender Draw Audit',
        riskTrap:
          'Missing subcontractor certified payrolls or unverified off-site stored material receipts stalls monthly funding release for the entire project.',
        inputs: ['G702/G703 Pay App', 'WH-347 payroll logs', 'Site walk verification'],
        outputs: ['Cleared monthly funding disbursement'],
      },
      {
        stepNumber: 3,
        title: 'Constructive Change & Acceleration Early Notice',
        actorLane: 'gc',
        actorRole: 'General Contractor & CA Lead',
        actionSummary:
          'When field direction appears to add uncompensated work (Constructive Change) or an Owner refuses a justified time extension while demanding original completion (Constructive Acceleration), the Contractor must file written Notice of Claim within contractual time limits (often 21 days).',
        documentArtifact: 'Formal Written Notice of Potential Claim',
        typicalSla: 'Within 7 to 21 Days of Trigger',
        standardReference: 'AIA A201 §15.1.3 (Notice of Claims)',
        riskTrap:
          'Informally pushing a contractor to work overtime without clarifying whether the Owner is funding Directed Acceleration or holding the contractor to recover their own self-inflicted delay.',
        inputs: ['Daily field logs', 'RFI / ASI correspondence', 'CPM updates'],
        outputs: ['Preserved formal notice & contemporaneous fact record'],
      },
      {
        stepNumber: 4,
        title: 'Forensic TIA, Concurrent Delay & Extended General Conditions Audit',
        actorLane: 'ca',
        actorRole: 'Initial Decision Maker (IDM), Scheduler & Cost Estimator',
        actionSummary:
          'Evaluate the Time Impact Analysis (TIA) against the baseline CPM schedule: separate Owner-caused compensable delay from Contractor-caused delay, identify Concurrent Delay (typically time-only, no extra money), and audit Extended General Conditions daily burn rates.',
        documentArtifact: 'Delay & Quantum Evaluation Memo',
        typicalSla: '14 to 30 Days',
        standardReference: 'AACE RP 29R-03 / AIA A201 Art. 15',
        riskTrap:
          'Paying daily Extended General Conditions during a period when the Contractor had an independent concurrent critical-path delay of their own.',
        inputs: ['Baseline & monthly CPM updates', 'Weather logs', 'Payroll / GC cost ledger'],
        outputs: ['Objective entitlement & quantum recommendation'],
      },
      {
        stepNumber: 5,
        title: 'Claim Resolution: Bilateral Change Order, Mediation or Arbitration',
        actorLane: 'owner',
        actorRole: 'Owner, Principal-in-Charge, GC Executive & Counsel',
        actionSummary:
          'Resolve verified claims via bilateral Change Order with full accord-and-satisfaction release language, or escalate unresolved disputes through structured Mediation before Arbitration or Litigation.',
        documentArtifact: 'Settlement Change Order / Mediation Agreement',
        typicalSla: 'Prior to Final Payment',
        standardReference: 'AIA A201 §15.3 (Mediation) & §15.4',
        riskTrap:
          'Signing a partial Change Order without clear reservation-of-rights or release language, leaving hidden cumulative-impact claims open until closeout.',
        inputs: ['IDM decision', 'Audit backup', 'Executive negotiation'],
        outputs: ['Closed dispute & final contractual release'],
      },
    ],
  },
];

export const RACI_ROLE_COLUMNS = [
  { key: 'PIC', label: 'PIC', full: 'Principal-in-Charge' },
  { key: 'PM', label: 'PM', full: 'Project Manager' },
  { key: 'DA', label: 'DA', full: 'Design Architect' },
  { key: 'PA', label: 'PA', full: 'Project Architect' },
  { key: 'BIM', label: 'BIM', full: 'BIM / VDC Manager' },
  { key: 'SPEC', label: 'SPEC', full: 'Spec Writer' },
  { key: 'CA', label: 'CA', full: 'Const. Admin' },
  { key: 'OWN', label: 'OWN', full: 'Owner / Rep' },
  { key: 'ENG', label: 'ENG', full: 'Struct / MEPFP' },
  { key: 'GC', label: 'GC', full: 'General Contractor' },
  { key: 'CX', label: 'CxA', full: 'CxA / Facility Mgr' },
] as const;

export const RACI_MATRIX_ROWS: RaciMatrixRow[] = [
  {
    id: 'raci-1',
    phase: 'PD',
    deliverable: 'Owner’s Project Requirements (OPR), Survey & Geotech',
    standardDoc: 'OPR / AIA B101 Art. 5',
    handoffRule: 'Owner is Accountable and Responsible; Architect (PIC/PM/DA) consults to validate feasibility and program efficiency before SD.',
    assignments: { PIC: 'C', PM: 'C', DA: 'C', PA: 'I', BIM: 'I', SPEC: '-', CA: '-', OWN: 'A', ENG: 'I', GC: 'C', CX: 'C' },
  },
  {
    id: 'raci-2',
    phase: 'PD',
    deliverable: 'Owner-Architect Contract, Work Plan & Consultant Agreements',
    standardDoc: 'AIA B101 / C401',
    handoffRule: 'Principal-in-Charge holds legal accountability; Project Manager executes the studio Work Plan and aligns all sub-consultant scopes.',
    assignments: { PIC: 'A', PM: 'R', DA: 'C', PA: 'C', BIM: 'C', SPEC: 'I', CA: 'I', OWN: 'C', ENG: 'C', GC: '-', CX: '-' },
  },
  {
    id: 'raci-3',
    phase: 'PD',
    deliverable: 'BIM Execution Plan (BEP) & Shared Project Portal Setup',
    standardDoc: 'AIA E203 / G202 & NBIMS-US',
    handoffRule: 'BIM Manager authors the BEP and locks shared coordinates; PM enforces schedule compliance; Owner/FM confirm BIM and COBie fields.',
    assignments: { PIC: 'I', PM: 'A', DA: 'I', PA: 'C', BIM: 'R', SPEC: 'I', CA: 'I', OWN: 'C', ENG: 'C', GC: 'C', CX: 'C' },
  },
  {
    id: 'raci-3b',
    phase: 'PD',
    deliverable: 'PIM Plan, Formal Transmittals & Master Drawing Issue Register',
    standardDoc: 'AIA G201 / G810 & NCS',
    handoffRule: 'PM is Accountable; Document Controller/PIM Coordinator sets up folder taxonomy, email filing, transmittal logs, and drawing issue registers across all phases.',
    assignments: { PIC: 'I', PM: 'A', DA: 'I', PA: 'C', BIM: 'C', SPEC: 'I', CA: 'C', OWN: 'I', ENG: 'C', GC: 'C', CX: 'I' },
  },
  {
    id: 'raci-4',
    phase: 'SD',
    deliverable: 'Schematic Design Package, Massing & Code Feasibility',
    standardDoc: 'SD Set / Code Summary',
    handoffRule: 'Design Architect leads spatial concept while Project Architect validates zoning/egress and Engineers draft Basis of Design. Owner signs off formally.',
    assignments: { PIC: 'A', PM: 'C', DA: 'R', PA: 'R', BIM: 'C', SPEC: 'C', CA: '-', OWN: 'C', ENG: 'C', GC: 'C', CX: 'I' },
  },
  {
    id: 'raci-5',
    phase: 'DD',
    deliverable: 'Design Development Set, Wall Sections & Outline Specs',
    standardDoc: 'DD Set / CSI Outline',
    handoffRule: 'Technical leadership shifts from DA to PA; Engineers size primary systems; BIM Manager runs federated clash detection; Spec Writer drafts Division 01.',
    assignments: { PIC: 'I', PM: 'A', DA: 'C', PA: 'R', BIM: 'R', SPEC: 'R', CA: 'C', OWN: 'C', ENG: 'R', GC: 'C', CX: 'C' },
  },
  {
    id: 'raci-5b',
    phase: 'DD',
    deliverable: 'Milestone Cost Reconciliation & Design-Led Value Engineering',
    standardDoc: 'UniFormat Estimate / VE Log',
    handoffRule: 'CMAR/Estimator prices the frozen DD set; PM coordinates VE workshops with DA/PA/Engineers; Owner selects accepted VE options before CDs.',
    assignments: { PIC: 'I', PM: 'R', DA: 'C', PA: 'C', BIM: 'I', SPEC: 'C', CA: 'I', OWN: 'A', ENG: 'C', GC: 'R', CX: 'C' },
  },
  {
    id: 'raci-5c',
    phase: 'DD',
    deliverable: 'Interior Architecture, Custom Millwork & FF&E / OFCI Matrix',
    standardDoc: 'I-Series / Div 09 & 12',
    handoffRule: 'Interior Designer and PA align finishes, RCPs, and millwork while Owner confirms OFCI/OFOI procurement cut sheets for MEP rough-ins.',
    assignments: { PIC: 'I', PM: 'A', DA: 'R', PA: 'R', BIM: 'C', SPEC: 'C', CA: 'I', OWN: 'C', ENG: 'C', GC: 'C', CX: '-' },
  },
  {
    id: 'raci-6',
    phase: 'CD',
    deliverable: 'Permittable Construction Drawings & Full Project Manual',
    standardDoc: 'CD Set / MasterFormat',
    handoffRule: 'PA and Spec Writer unify drawings and CSI specifications; PIC enforces independent QA/QC review and seals documents as Architect of Record.',
    assignments: { PIC: 'A', PM: 'C', DA: 'C', PA: 'R', BIM: 'R', SPEC: 'R', CA: 'C', OWN: 'I', ENG: 'R', GC: 'C', CX: 'C' },
  },
  {
    id: 'raci-6b',
    phase: 'CD',
    deliverable: 'AHJ Building Permit Application & Plan Check Resolution',
    standardDoc: 'IBC Permit / Plan Check',
    handoffRule: 'PA leads code responses with stamped Engineers; PM tracks AHJ timelines; Owner/GC pay permit fees and post stamped jobsite copies.',
    assignments: { PIC: 'A', PM: 'C', DA: 'I', PA: 'R', BIM: 'I', SPEC: 'C', CA: 'I', OWN: 'C', ENG: 'R', GC: 'C', CX: 'I' },
  },
  {
    id: 'raci-7',
    phase: 'BN',
    deliverable: 'Addenda, Bidder Clarifications & Pre-Bid Substitutions',
    standardDoc: 'Addenda / Div 01 25 00',
    handoffRule: 'CA/PM manage the formal addendum log; PA, Spec Writer, and Engineers verify technical equivalence; Owner approves final bid/GMP award.',
    assignments: { PIC: 'I', PM: 'A', DA: 'C', PA: 'R', BIM: 'I', SPEC: 'R', CA: 'R', OWN: 'C', ENG: 'C', GC: 'C', CX: 'I' },
  },
  {
    id: 'raci-7b',
    phase: 'BN',
    deliverable: 'Bid Leveling, GMP Execution, Bonds/COIs & Conformed IFC Set',
    standardDoc: 'AIA A101/A133 / IFC Set',
    handoffRule: 'GC levels trade bids and posts bonds/COIs; Owner signs contract and NTP; Architect issues single Conformed IFC baseline incorporating all addenda.',
    assignments: { PIC: 'C', PM: 'R', DA: 'I', PA: 'R', BIM: 'C', SPEC: 'C', CA: 'C', OWN: 'A', ENG: 'C', GC: 'R', CX: '-' },
  },
  {
    id: 'raci-8',
    phase: 'CA',
    deliverable: 'RFI Triage, Technical Routing & Formal Written Responses',
    standardDoc: 'RFI Log / AIA A201',
    handoffRule: 'GC originates verified RFIs; CA owns logging, routing, and formal issuance; PA and Engineers supply technical answers within contractual SLAs.',
    assignments: { PIC: 'I', PM: 'I', DA: 'C', PA: 'C', BIM: 'I', SPEC: 'C', CA: 'A', OWN: 'I', ENG: 'C', GC: 'R', CX: 'I' },
  },
  {
    id: 'raci-9',
    phase: 'CA',
    deliverable: 'Submittal & Shop Drawing Review (Design Intent Conformance)',
    standardDoc: 'Submittal Log / §3.12',
    handoffRule: 'GC must stamp and verify first; CA controls register and action stamps; PA/DA/Engineers check conformance with design concept.',
    assignments: { PIC: 'I', PM: 'I', DA: 'C', PA: 'R', BIM: 'I', SPEC: 'C', CA: 'A', OWN: 'I', ENG: 'R', GC: 'R', CX: 'C' },
  },
  {
    id: 'raci-9b',
    phase: 'CA',
    deliverable: 'Delegated Design & AHJ Deferred Submittals',
    standardDoc: 'AIA §3.12.10 / IBC §107',
    handoffRule: 'GC retains licensed specialty PE to stamp calcs; EOR checks base-building reactions; AOR reviews design intent and transmits to AHJ.',
    assignments: { PIC: 'I', PM: 'I', DA: 'C', PA: 'R', BIM: 'I', SPEC: 'C', CA: 'A', OWN: 'I', ENG: 'R', GC: 'R', CX: 'I' },
  },
  {
    id: 'raci-9c',
    phase: 'CA',
    deliverable: 'Pre-Installation Meetings, Mockups & Special Inspections',
    standardDoc: 'Div 01 43 39 / IBC Ch. 17',
    handoffRule: 'GC builds mockups; independent testing/BECx agency runs ASTM/AAMA tests and Special Inspections; DA/PA/Owner sign visual benchmark.',
    assignments: { PIC: 'I', PM: 'I', DA: 'C', PA: 'C', BIM: '-', SPEC: 'I', CA: 'R', OWN: 'A', ENG: 'C', GC: 'R', CX: 'R' },
  },
  {
    id: 'raci-10',
    phase: 'CA',
    deliverable: 'Weekly OAC Meetings, Site Observation & Field Reports / NCRs',
    standardDoc: 'OAC / Field Report / §4.2.2',
    handoffRule: 'CA observes work for general conformance and tracks NCRs objectively; GC remains solely responsible for means, methods, and jobsite safety.',
    assignments: { PIC: 'I', PM: 'C', DA: 'I', PA: 'C', BIM: '-', SPEC: '-', CA: 'R', OWN: 'C', ENG: 'C', GC: 'R', CX: 'C' },
  },
  {
    id: 'raci-10b',
    phase: 'CA',
    deliverable: 'Multi-Trade LOD 400 MEP Coordination & Cover-Up Sign-Off',
    standardDoc: 'LOD 400 / Cover-Up Walk',
    handoffRule: 'GC VDC leads trade clash resolution and foreman sign-off prior to fabrication; CA/Engineers/AHJ verify rough-ins before walls and ceilings close.',
    assignments: { PIC: '-', PM: 'I', DA: '-', PA: 'C', BIM: 'C', SPEC: '-', CA: 'C', OWN: 'I', ENG: 'C', GC: 'A', CX: 'C' },
  },
  {
    id: 'raci-10c',
    phase: 'CA',
    deliverable: 'Occupied-Campus ICRA, Hazmat Clearance & Utility Shutdown MOPs',
    standardDoc: 'ASHE ICRA / Campus MOP',
    handoffRule: 'Owner clears hazmat and approves shutdowns through Facilities; GC builds ICRA containment and drafts MOPs 14 days ahead; CA tracks compliance.',
    assignments: { PIC: 'I', PM: 'C', DA: '-', PA: 'I', BIM: '-', SPEC: '-', CA: 'C', OWN: 'A', ENG: 'C', GC: 'R', CX: 'C' },
  },
  {
    id: 'raci-11',
    phase: 'CA',
    deliverable: 'Monthly Applications for Payment & Lien Waivers (G702/G703)',
    standardDoc: 'AIA G702 / G703',
    handoffRule: 'GC submits Pencil Copy and notarized billing with lien waivers; CA verifies observed progress and certifies payment; Owner disburses funds.',
    assignments: { PIC: 'I', PM: 'C', DA: '-', PA: '-', BIM: '-', SPEC: '-', CA: 'A', OWN: 'C', ENG: 'I', GC: 'R', CX: '-' },
  },
  {
    id: 'raci-11b',
    phase: 'CA',
    deliverable: 'Public Prevailing Wage / MWBE Compliance & Lender Draw Reviews',
    standardDoc: 'Davis-Bacon / BABA / Draw Audit',
    handoffRule: 'GC submits certified payrolls, BABA certificates, and MWBE reports; Owner/Lender Inspector verify funding eligibility alongside CA pay certification.',
    assignments: { PIC: 'I', PM: 'C', DA: '-', PA: '-', BIM: '-', SPEC: 'I', CA: 'C', OWN: 'A', ENG: '-', GC: 'R', CX: '-' },
  },
  {
    id: 'raci-12',
    phase: 'CA',
    deliverable: 'Change Orders, Proposal Requests, CCDs & TIA Reviews',
    standardDoc: 'AIA G709 / G714 / G701',
    handoffRule: 'CA/PM evaluate merit, backup, and schedule impact and prepare G701; GC submits itemized PCO; Owner holds sole authority to approve Contract Sum/Time changes.',
    assignments: { PIC: 'C', PM: 'C', DA: 'I', PA: 'C', BIM: 'I', SPEC: 'I', CA: 'R', OWN: 'A', ENG: 'C', GC: 'R', CX: 'I' },
  },
  {
    id: 'raci-13',
    phase: 'CA',
    deliverable: 'Substantial Completion, Punch List & Certificate of Occupancy',
    standardDoc: 'AIA G704 / Punch List',
    handoffRule: 'GC prepares initial punch list and clears AHJ CO inspections; CA/PA/Engineers verify readiness and issue G704; Owner takes beneficial occupancy.',
    assignments: { PIC: 'I', PM: 'C', DA: 'C', PA: 'C', BIM: 'I', SPEC: 'I', CA: 'A', OWN: 'C', ENG: 'C', GC: 'R', CX: 'C' },
  },
  {
    id: 'raci-13b',
    phase: 'OP',
    deliverable: 'Final Closeout Package, Back-Punch & Final Retainage Release',
    standardDoc: 'AIA G706 / G707 / Div 01 77',
    handoffRule: 'GC finishes 100% punch list and delivers warranties, attic stock, as-builts, and lien releases; CA certifies Final Payment; Owner releases retainage.',
    assignments: { PIC: 'I', PM: 'C', DA: 'I', PA: 'I', BIM: 'C', SPEC: '-', CA: 'A', OWN: 'C', ENG: 'I', GC: 'R', CX: 'C' },
  },
  {
    id: 'raci-14',
    phase: 'OP',
    deliverable: 'Commissioning Verification, TAB, O&M & COBie/CMMS Handover',
    standardDoc: 'NBIMS-US COBie / ASHRAE 0',
    handoffRule: 'GC completes TAB and as-builts/O&Ms; CxA executes Functional Performance Tests; BIM Manager checks COBie export; Owner/FM ingests into CMMS.',
    assignments: { PIC: 'I', PM: 'I', DA: 'I', PA: 'I', BIM: 'C', SPEC: '-', CA: 'C', OWN: 'A', ENG: 'C', GC: 'R', CX: 'R' },
  },
  {
    id: 'raci-15',
    phase: 'OP',
    deliverable: 'Opposite-Season Testing & 10-Month Pre-Warranty Walkthrough',
    standardDoc: 'AIA A201 §12.2 / POE',
    handoffRule: 'CxA runs deferred seasonal tests; PM/CA/FM walk the occupied building at Month 10 so GC corrects defects before the 1-year correction period expires.',
    assignments: { PIC: 'I', PM: 'R', DA: 'C', PA: 'I', BIM: '-', SPEC: '-', CA: 'R', OWN: 'A', ENG: 'C', GC: 'R', CX: 'R' },
  },
];
