import { AecoPhaseCode } from './aecoRoles';

export type GlossaryCategory =
  | 'contracts-delivery'
  | 'design-docs'
  | 'bidding-cost'
  | 'ca-changes'
  | 'schedule-finance'
  | 'codes-quality'
  | 'bim-vdc'
  | 'closeout-ops';

export interface GlossaryTerm {
  id: string;
  term: string;
  acronym?: string;
  category: GlossaryCategory;
  phases: AecoPhaseCode[];
  plainDefinition: string;
  inPractice: string;
  relatedRoles: string[];
  relatedWorkflowId?: string;
}

export const GLOSSARY_CATEGORIES: { id: 'all' | GlossaryCategory; label: string }[] = [
  { id: 'all', label: 'All Terms' },
  { id: 'contracts-delivery', label: 'Contracts & Delivery' },
  { id: 'design-docs', label: 'Design & Docs' },
  { id: 'bidding-cost', label: 'Bidding & Cost' },
  { id: 'ca-changes', label: 'Construction Admin' },
  { id: 'schedule-finance', label: 'Schedule & Finance' },
  { id: 'codes-quality', label: 'Codes & Quality' },
  { id: 'bim-vdc', label: 'BIM & Digital' },
  { id: 'closeout-ops', label: 'Closeout & Ops' },
];

export const AECO_GLOSSARY: GlossaryTerm[] = [
  // 1. CONTRACTS & DELIVERY METHODS
  {
    id: 'dbb',
    term: 'Design-Bid-Build',
    acronym: 'DBB',
    category: 'contracts-delivery',
    phases: ['PD', 'BN', 'CA'],
    plainDefinition:
      'Traditional delivery method where the Owner hires the Architect to finish 100% Construction Documents first, then bids the project competitively to General Contractors.',
    inPractice:
      'Common on public schools, civic buildings, and municipal work where low-bid laws apply. The builder has no input during design, so thorough CD QA/QC matters even more.',
    relatedRoles: ['OWN', 'PIC', 'PM', 'GC'],
    relatedWorkflowId: 'bidding-buyout',
  },
  {
    id: 'cmar',
    term: 'Construction Manager at Risk',
    acronym: 'CMAR',
    category: 'contracts-delivery',
    phases: ['PD', 'SD', 'DD', 'BN', 'CA'],
    plainDefinition:
      'Delivery method where the Construction Manager joins during design for estimating and constructability feedback, then commits to a Guaranteed Maximum Price (GMP) to build the work.',
    inPractice:
      'Widely used on hospitals, universities, and large commercial towers. The CM provides cost checks at SD and DD before trade buyout starts.',
    relatedRoles: ['OWN', 'PM', 'GC', 'DA'],
    relatedWorkflowId: 'design-freeze-ve',
  },
  {
    id: 'design-build',
    term: 'Design-Build',
    acronym: 'DB',
    category: 'contracts-delivery',
    phases: ['PD', 'SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Delivery method where the Owner signs one contract with a single Design-Build entity responsible for both design and construction.',
    inPractice:
      'Often speeds up schedule through overlapping design and early foundation packages. When an architecture firm works under a contractor, the contractor is the legal client, so contract boundaries need clear review.',
    relatedRoles: ['OWN', 'PIC', 'PM', 'GC'],
  },
  {
    id: 'progressive-db',
    term: 'Progressive Design-Build',
    acronym: 'PDB',
    category: 'contracts-delivery',
    phases: ['PD', 'SD', 'DD', 'CA'],
    plainDefinition:
      'Two-phase Design-Build approach where the Owner selects the team on qualifications first, develops the design together, and locks the commercial price after scope is defined.',
    inPractice:
      'Reduces speculative bid costs for complex infrastructure, airports, and healthcare facilities while keeping single-point responsibility.',
    relatedRoles: ['OWN', 'PIC', 'PM', 'GC'],
  },
  {
    id: 'ipd',
    term: 'Integrated Project Delivery',
    acronym: 'IPD',
    category: 'contracts-delivery',
    phases: ['PD', 'SD', 'DD', 'CD', 'CA', 'OP'],
    plainDefinition:
      'Multi-party contract where the Owner, Architect, and Builder share financial risk and reward tied to joint cost, schedule, and quality targets.',
    inPractice:
      'Relies on co-located Big Room collaboration, Lean Target Value Design, and liability waivers among signatory parties.',
    relatedRoles: ['OWN', 'PIC', 'PM', 'GC', 'ENG'],
  },
  {
    id: 'gmp',
    term: 'Guaranteed Maximum Price',
    acronym: 'GMP',
    category: 'contracts-delivery',
    phases: ['DD', 'CD', 'BN', 'CA'],
    plainDefinition:
      'Contract ceiling price above which the Construction Manager absorbs cost overruns, unless the Owner approves scope changes via Change Order.',
    inPractice:
      'On large CMAR projects, the GMP is often set at 100% DD or 50% CD using an explicit list of Assumptions and Clarifications that the Architect must check carefully against the drawings.',
    relatedRoles: ['OWN', 'PM', 'GC', 'PIC'],
    relatedWorkflowId: 'bidding-buyout',
  },
  {
    id: 'lump-sum',
    term: 'Stipulated Sum (Lump Sum)',
    category: 'contracts-delivery',
    phases: ['BN', 'CA'],
    plainDefinition:
      'Fixed-price construction contract where the Contractor agrees to complete the defined scope for one stated dollar amount.',
    inPractice:
      'Governed by AIA A101. Works best when scope is fully detailed before bidding; any missing drawing detail tends to generate Change Order requests.',
    relatedRoles: ['OWN', 'GC', 'CA'],
  },
  {
    id: 'aia-b101',
    term: 'AIA B101 (Owner-Architect Agreement)',
    acronym: 'B101',
    category: 'contracts-delivery',
    phases: ['PD', 'SD', 'DD', 'CD', 'BN', 'CA'],
    plainDefinition:
      'Standard industry agreement defining the Architect’s Basic Services, Supplemental Services, Additional Services, Owner responsibilities, and copyright ownership.',
    inPractice:
      'Every PM and PIC should know Article 3 (Basic Services), Article 4 (Additional Services notice rules), and Article 5 (Owner-furnished surveys and geotech).',
    relatedRoles: ['PIC', 'PM', 'OWN'],
    relatedWorkflowId: 'predesign-programming',
  },
  {
    id: 'aia-a201',
    term: 'AIA A201 (General Conditions of the Contract for Construction)',
    acronym: 'A201',
    category: 'contracts-delivery',
    phases: ['CD', 'BN', 'CA', 'OP'],
    plainDefinition:
      'Master rulebook incorporated into the Owner-Contractor Agreement defining the rights and duties of the Owner, Contractor, and Architect during construction.',
    inPractice:
      'The daily reference for every CA lead: covers means and methods (§3.3), submittals (§3.12), Architect observation (§4.2), changes (Article 7), and 1-year correction (§12.2).',
    relatedRoles: ['CA', 'PM', 'GC', 'OWN'],
    relatedWorkflowId: 'rfi-resolution',
  },
  {
    id: 'aia-c401',
    term: 'AIA C401 (Architect-Consultant Agreement)',
    acronym: 'C401',
    category: 'contracts-delivery',
    phases: ['PD', 'SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Standard sub-consultant contract used by an architecture firm to hire Structural, MEPFP, Civil, Acoustic, or other engineering consultants.',
    inPractice:
      'Flows prime contract obligations down to consultants ("conduit clause") so insurance limits, schedule milestones, and payment terms match the prime Owner contract.',
    relatedRoles: ['PIC', 'PM', 'ENG'],
  },
  {
    id: 'standard-of-care',
    term: 'Professional Standard of Care',
    category: 'contracts-delivery',
    phases: ['PD', 'SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Legal benchmark requiring an architect to perform with the same skill and care ordinarily used by licensed professionals on similar projects in the same region and timeframe.',
    inPractice:
      'It does not require perfection or zero RFIs. Never sign contracts demanding the "highest standard of care" or "error-free documents," which E&O insurance excludes.',
    relatedRoles: ['PIC', 'PM', 'PA', 'CA'],
  },
  {
    id: 'privity',
    term: 'Privity of Contract',
    category: 'contracts-delivery',
    phases: ['PD', 'CA'],
    plainDefinition:
      'Direct legal relationship between parties who signed the same contract.',
    inPractice:
      'Under DBB and CMAR, the Architect has privity with the Owner and Consultants, not with the General Contractor or subcontractors. Formal directives flow through contractual channels.',
    relatedRoles: ['PIC', 'CA', 'GC', 'OWN'],
  },
  {
    id: 'instruments-of-service',
    term: 'Instruments of Service',
    category: 'contracts-delivery',
    phases: ['PD', 'CD', 'CA'],
    plainDefinition:
      'Drawings, specifications, BIM models, sketches, and calculations prepared by the design team as representations of their professional services.',
    inPractice:
      'Under standard AIA contracts, the Architect retains copyright and grants the Owner a license to build and maintain the project, contingent on full fee payment.',
    relatedRoles: ['PIC', 'PM', 'BIM', 'OWN'],
  },
  {
    id: 'additional-services',
    term: 'Additional Services Request',
    acronym: 'ASR',
    category: 'contracts-delivery',
    phases: ['SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Written fee and schedule proposal submitted by the Architect when project scope expands or redesign occurs after prior phase sign-off.',
    inPractice:
      'Must be submitted and approved in writing before performing the added work, or the firm risks forfeiting payment under contract notice rules.',
    relatedRoles: ['PM', 'PIC', 'OWN'],
    relatedWorkflowId: 'change-management',
  },
  {
    id: 'indemnification',
    term: 'Indemnification',
    category: 'contracts-delivery',
    phases: ['PD', 'CA'],
    plainDefinition:
      'Contract clause requiring one party to compensate another for specified losses or third-party claims.',
    inPractice:
      'Design firms should limit indemnity to damages caused by their own proportionate negligence and avoid uninsurable upfront "duty to defend" obligations.',
    relatedRoles: ['PIC', 'OWN'],
  },
  {
    id: 'liquidated-damages',
    term: 'Liquidated Damages',
    acronym: 'LDs',
    category: 'contracts-delivery',
    phases: ['BN', 'CA'],
    plainDefinition:
      'Pre-agreed daily dollar amount deducted from the Contractor’s contract sum for each day Substantial Completion runs past the contractual deadline.',
    inPractice:
      'Must represent a reasonable estimate of Owner delay costs (lost rent, financing carry, temporary space), not a punitive penalty.',
    relatedRoles: ['OWN', 'GC', 'CA'],
  },
  {
    id: 'force-majeure',
    term: 'Force Majeure',
    category: 'contracts-delivery',
    phases: ['CA'],
    plainDefinition:
      'Unforeseeable, extraordinary events outside any party’s control (severe storms, labor strikes, civil emergencies) that excuse delay.',
    inPractice:
      'Typically grants the Contractor a non-compensable time extension (more days on the schedule, no added general conditions money), depending on contract wording.',
    relatedRoles: ['OWN', 'GC', 'CA', 'PM'],
  },
  {
    id: 'consequential-damages',
    term: 'Waiver of Consequential Damages',
    category: 'contracts-delivery',
    phases: ['PD'],
    plainDefinition:
      'Mutual contract agreement barring claims for indirect downstream losses such as lost profits, lost rent, or business interruption.',
    inPractice:
      'Standard protection in AIA B101 and A201 that keeps professional fees and construction margins from being dwarfed by speculative business-loss lawsuits.',
    relatedRoles: ['PIC', 'OWN', 'GC'],
  },

  // 2. DESIGN PHASES & DOCUMENTATION
  {
    id: 'opr',
    term: 'Owner’s Project Requirements',
    acronym: 'OPR',
    category: 'design-docs',
    phases: ['PD', 'SD', 'CA', 'OP'],
    plainDefinition:
      'Written document capturing the Owner’s functional, operational, energy, comfort, budget, and sustainability goals for the building.',
    inPractice:
      'Sets the benchmark for design decisions and Commissioning functional performance testing at the end of construction.',
    relatedRoles: ['OWN', 'DA', 'PM', 'CxA/FM'],
    relatedWorkflowId: 'predesign-programming',
  },
  {
    id: 'bod',
    term: 'Basis of Design',
    acronym: 'BOD',
    category: 'design-docs',
    phases: ['SD', 'DD', 'CD', 'OP'],
    plainDefinition:
      'Technical narrative written by the Architect and Engineers explaining the exact building systems, assumptions, and code criteria chosen to satisfy the OPR.',
    inPractice:
      'Updated at SD and DD; used by the Cost Estimator, Owner, and Commissioning Agent to verify system intent before detailed drawing production.',
    relatedRoles: ['PA', 'ENG', 'DA', 'CxA/FM'],
    relatedWorkflowId: 'design-freeze-ve',
  },
  {
    id: 'programming',
    term: 'Architectural Programming',
    category: 'design-docs',
    phases: ['PD'],
    plainDefinition:
      'Research phase defining every required room, square footage (NSF vs. GSF), adjacency, headcount, and operational workflow before design begins.',
    inPractice:
      'Prevents drawing buildings that are too big for the budget by applying realistic net-to-gross efficiency multipliers (typically 1.30 to 1.55 depending on building type).',
    relatedRoles: ['DA', 'PM', 'OWN'],
    relatedWorkflowId: 'predesign-programming',
  },
  {
    id: 'far-zoning',
    term: 'Floor Area Ratio & Zoning Envelope',
    acronym: 'FAR',
    category: 'design-docs',
    phases: ['PD', 'SD'],
    plainDefinition:
      'Municipal zoning ratio limiting total allowable building floor area relative to lot size, paired with setbacks, stepbacks, and maximum height rules.',
    inPractice:
      'Must be verified against local zoning code and site survey boundaries before showing massing concepts to an Owner.',
    relatedRoles: ['DA', 'PA', 'OWN'],
    relatedWorkflowId: 'predesign-programming',
  },
  {
    id: 'sd-phase',
    term: 'Schematic Design',
    acronym: 'SD',
    category: 'design-docs',
    phases: ['SD'],
    plainDefinition:
      'First design phase establishing site layout, building massing, floor plan organization, exterior character, and preliminary system concepts (~15% of fee).',
    inPractice:
      'Ends with a conceptual cost estimate and formal written Owner sign-off before advancing to Design Development.',
    relatedRoles: ['DA', 'PM', 'PA', 'OWN'],
    relatedWorkflowId: 'design-freeze-ve',
  },
  {
    id: 'dd-phase',
    term: 'Design Development',
    acronym: 'DD',
    category: 'design-docs',
    phases: ['DD'],
    plainDefinition:
      'Phase where architectural, structural, and MEPFP systems are sized, coordinated in 3D, paired with material selections and outline specifications (~20% of fee).',
    inPractice:
      'Major floor-to-floor heights, structural grids, shaft sizes, and facade assemblies should be locked at 100% DD to prevent expensive CD rework.',
    relatedRoles: ['PA', 'DA', 'ENG', 'BIM', 'SPEC', 'PM'],
    relatedWorkflowId: 'design-freeze-ve',
  },
  {
    id: 'cd-phase',
    term: 'Construction Documents',
    acronym: 'CD',
    category: 'design-docs',
    phases: ['CD'],
    plainDefinition:
      'Complete, coordinated, sealed drawings and Project Manual used to obtain building permits, price bids, and construct the building (~40% of fee).',
    inPractice:
      'Divided into milestones (50% CD, 75% Permit Set, 100% Bid/IFC Set) with formal senior QA/QC checksets before issue.',
    relatedRoles: ['PA', 'JC', 'SPEC', 'BIM', 'ENG', 'PIC'],
    relatedWorkflowId: 'ahj-permitting',
  },
  {
    id: 'ifc-conformed',
    term: 'Issued for Construction / Conformed Set',
    acronym: 'IFC',
    category: 'design-docs',
    phases: ['BN', 'CA'],
    plainDefinition:
      'Master construction drawing and specification set incorporating all permit plan-check revisions, bid addenda, and accepted VE alternates prior to mobilization.',
    inPractice:
      'Eliminates field confusion so superintendents and subcontractors build from one current baseline instead of flipping through five separate addenda.',
    relatedRoles: ['PM', 'PA', 'CA', 'GC'],
    relatedWorkflowId: 'bidding-buyout',
  },
  {
    id: 'record-drawings',
    term: 'Record Drawings (As-Builts)',
    category: 'design-docs',
    phases: ['CA', 'OP'],
    plainDefinition:
      'Marked-up field drawings maintained continuously by the Contractor showing exact installed locations of concealed pipes, conduits, foundations, and approved field changes.',
    inPractice:
      'Checking the GC’s redline as-builts monthly prior to certifying Pay Applications keeps closeout from stalling at the end of the job.',
    relatedRoles: ['GC', 'CA', 'BIM', 'CxA/FM'],
    relatedWorkflowId: 'bim-handover',
  },
  {
    id: 'project-manual',
    term: 'Project Manual',
    category: 'design-docs',
    phases: ['DD', 'CD', 'BN', 'CA'],
    plainDefinition:
      'Bound written companion to the drawings containing bidding requirements (Division 00), administrative rules (Division 01), and technical material/execution specifications.',
    inPractice:
      'Drawings show shape, dimensions, and location; the Project Manual defines quality, standards, submittals, testing, and warranties.',
    relatedRoles: ['SPEC', 'PA', 'CA', 'GC'],
  },
  {
    id: 'csi-masterformat',
    term: 'CSI MasterFormat',
    acronym: 'CSI',
    category: 'design-docs',
    phases: ['DD', 'CD', 'BN', 'CA'],
    plainDefinition:
      'North American 50-division numbering system (Divisions 00 through 49) organizing specifications, cost estimates, submittals, and trade buyout packages.',
    inPractice:
      'Key architectural/building divisions include Div 01 (General), Div 03 (Concrete), Div 05 (Metals), Div 07 (Thermal & Moisture), Div 08 (Openings), Div 09 (Finishes), and Div 21-28 (MEPFP).',
    relatedRoles: ['SPEC', 'PA', 'CA', 'GC'],
  },
  {
    id: 'csi-sectionformat',
    term: 'CSI SectionFormat (3-Part Spec)',
    category: 'design-docs',
    phases: ['DD', 'CD'],
    plainDefinition:
      'Standard internal layout for every specification section: Part 1 (General/Submittals/Warranties), Part 2 (Products/Materials), and Part 3 (Execution/Installation).',
    inPractice:
      'Helps estimators, CA staff, and field crews jump straight to submittals (Part 1), approved manufacturers (Part 2), or field tolerances (Part 3).',
    relatedRoles: ['SPEC', 'PA', 'CA'],
  },
  {
    id: 'uniformat',
    term: 'UniFormat',
    category: 'design-docs',
    phases: ['PD', 'SD', 'DD'],
    plainDefinition:
      'Elemental building classification (Substructure, Shell, Interiors, Services) used for early Schematic Design narratives and conceptual cost estimating.',
    inPractice:
      'Allows cost estimators to price a building by assembly (e.g., Exterior Enclosure per SF) before individual trade specs exist.',
    relatedRoles: ['SPEC', 'DA', 'PM', 'GC'],
  },
  {
    id: 'division-00',
    term: 'Division 00 (Procurement & Contracting Requirements)',
    category: 'design-docs',
    phases: ['CD', 'BN'],
    plainDefinition:
      'Front-end legal, bidding, bond, insurance, and contract forms at the start of the Project Manual.',
    inPractice:
      'Owned and approved by the Owner’s legal counsel and procurement office; architects coordinate references but should never draft legal clauses.',
    relatedRoles: ['OWN', 'PIC', 'SPEC', 'PM'],
  },
  {
    id: 'division-01',
    term: 'Division 01 (General Requirements)',
    category: 'design-docs',
    phases: ['DD', 'CD', 'BN', 'CA'],
    plainDefinition:
      'Administrative rules governing all technical trades: summary of work, alternates, substitution procedures, submittal formats, mockups, temporary utilities, commissioning, and closeout.',
    inPractice:
      'Functions as the CA’s operational rulebook. The CA lead should always review Division 01 with the Spec Writer before 75% CD.',
    relatedRoles: ['SPEC', 'CA', 'PM', 'GC'],
  },
  {
    id: 'rcp',
    term: 'Reflected Ceiling Plan',
    acronym: 'RCP',
    category: 'design-docs',
    phases: ['DD', 'CD', 'CA'],
    plainDefinition:
      'Architectural drawing looking upward at the ceiling plane showing ceiling heights, soffits, grid alignment, light fixtures, air diffusers, speakers, and fire sprinklers.',
    inPractice:
      'One of the highest-conflict drawings on large commercial projects; requires tight overlay between Architecture, Lighting, Mechanical, and Fire Protection.',
    relatedRoles: ['PA', 'JC', 'DA', 'ENG'],
  },
  {
    id: 'life-safety-plan',
    term: 'Life Safety & Code Summary Plan',
    category: 'design-docs',
    phases: ['SD', 'DD', 'CD'],
    plainDefinition:
      'G-Series drawing sheet documenting occupancy groups, construction type, sprinkler status, occupant loads, exit widths, travel distances, and fire-rated barriers.',
    inPractice:
      'First sheet reviewed by Building Officials during permit plan check. Locking fire-rated shaft and corridor boundaries early avoids major DD/CD redesign.',
    relatedRoles: ['PA', 'JC', 'PIC'],
    relatedWorkflowId: 'ahj-permitting',
  },
  {
    id: 'qaqc-checkset',
    term: 'QA/QC Checkset & Backcheck',
    acronym: 'QA/QC',
    category: 'design-docs',
    phases: ['DD', 'CD'],
    plainDefinition:
      'Structured senior technical review of drawings and specs before permit or bid release, followed by verifying that every redline mark was resolved.',
    inPractice:
      'Best performed by an experienced architect outside the daily project team at 50% DD and 80% CD so fresh eyes catch missing details and spec conflicts.',
    relatedRoles: ['PIC', 'PA', 'JC', 'SPEC'],
  },

  // 3. BIDDING, PROCUREMENT & COST
  {
    id: 'rfp-rfq',
    term: 'Request for Proposal / Qualifications',
    acronym: 'RFP / RFQ',
    category: 'bidding-cost',
    phases: ['PD', 'BN'],
    plainDefinition:
      'Owner solicitation inviting design firms or contractors to submit credentials (RFQ) or fee/schedule/approach proposals (RFP).',
    inPractice:
      'Qualifications-based selection (QBS) is required for federal and many state architecture procurements under the Brooks Act.',
    relatedRoles: ['OWN', 'PIC', 'PM', 'GC'],
  },
  {
    id: 'addendum',
    term: 'Addendum (Bid Addendum)',
    category: 'bidding-cost',
    phases: ['BN'],
    plainDefinition:
      'Written or graphic modification issued by the Architect to all bidders before bids are opened, clarifying questions or revising drawings and specs.',
    inPractice:
      'Addenda occur strictly BEFORE contract signing. Once the construction contract is signed, changes become ASIs, PRs, CCDs, or Change Orders.',
    relatedRoles: ['CA', 'PA', 'SPEC', 'PM', 'GC'],
    relatedWorkflowId: 'bidding-buyout',
  },
  {
    id: 'bid-leveling',
    term: 'Bid Leveling (Scope Sheet Analysis)',
    category: 'bidding-cost',
    phases: ['BN'],
    plainDefinition:
      'Side-by-side comparison of competing contractor or trade bids normalizing exclusions, allowances, unit prices, and schedule assumptions for an apples-to-apples review.',
    inPractice:
      'Reveals when an apparent low bidder missed major scope (like crane hoisting, mockups, or BIM coordination) that would otherwise turn into change orders later.',
    relatedRoles: ['GC', 'OWN', 'PM'],
    relatedWorkflowId: 'bidding-buyout',
  },
  {
    id: 'value-engineering',
    term: 'Value Engineering',
    acronym: 'VE',
    category: 'bidding-cost',
    phases: ['SD', 'DD', 'BN'],
    plainDefinition:
      'Systematic review of building assemblies, systems, and materials to hit budget targets while preserving performance, durability, and design intent.',
    inPractice:
      'True VE analyzes lifecycle cost and constructability rather than blindly slashing finishes. Log every accepted VE item so drawings and specs match at IFC.',
    relatedRoles: ['DA', 'PA', 'PM', 'GC', 'OWN'],
    relatedWorkflowId: 'design-freeze-ve',
  },
  {
    id: 'allowance',
    term: 'Allowance',
    category: 'bidding-cost',
    phases: ['CD', 'BN', 'CA'],
    plainDefinition:
      'Fixed dollar placeholder carried inside the Construction Contract for a scope item whose final selection or exact quantity is not yet known (e.g., specialty signage or rock excavation).',
    inPractice:
      'Reconciled against actual invoices during construction; savings return to the Owner, while overruns require an approved Change Order.',
    relatedRoles: ['SPEC', 'GC', 'CA', 'OWN'],
  },
  {
    id: 'alternate',
    term: 'Bid Alternate (Add / Deduct)',
    category: 'bidding-cost',
    phases: ['CD', 'BN'],
    plainDefinition:
      'Separately priced optional scope item listed in the bid form allowing the Owner to add or remove specific features based on actual bid market pricing.',
    inPractice:
      'Keep alternates self-contained and cleanly drawn/specified in Section 01 23 00 so accepting or rejecting one does not break adjacent trades.',
    relatedRoles: ['PM', 'SPEC', 'PA', 'OWN', 'GC'],
  },
  {
    id: 'unit-price',
    term: 'Unit Price',
    category: 'bidding-cost',
    phases: ['BN', 'CA'],
    plainDefinition:
      'Pre-agreed dollar rate per unit of measure (cubic yard of unsuitable soil, linear foot of foundation pile, square foot of drywall patch) established at bidding.',
    inPractice:
      'Prevents price disputes when subsurface or renovation field quantities vary from estimated bid amounts.',
    relatedRoles: ['SPEC', 'GC', 'CA', 'OWN'],
  },
  {
    id: 'contingency',
    term: 'Project Contingency (Design, Contractor & Owner)',
    category: 'bidding-cost',
    phases: ['PD', 'SD', 'DD', 'BN', 'CA'],
    plainDefinition:
      'Budget reserve held for unknowns: Design Contingency shrinks as drawings mature; Contractor Contingency covers buyout/coordination gaps in a GMP; Owner Contingency covers Owner changes and unforeseen site conditions.',
    inPractice:
      'Clarify written rules for Contractor Contingency draws inside CMAR contracts so contingency is not spent without Owner visibility.',
    relatedRoles: ['OWN', 'GC', 'PM', 'CA'],
  },
  {
    id: 'long-lead',
    term: 'Long-Lead Item & Early Procurement Package',
    category: 'bidding-cost',
    phases: ['DD', 'CD', 'BN', 'CA'],
    plainDefinition:
      'Building components with extended manufacturing lead times (electrical switchgear, generators, chillers, elevators, custom curtain wall) that can delay completion if ordered late.',
    inPractice:
      'Large projects frequently issue Early Release Packages (Foundation, Structural Steel, Switchgear) ahead of 100% CDs to protect the opening date.',
    relatedRoles: ['GC', 'PM', 'ENG', 'PA', 'OWN'],
  },
  {
    id: 'buyout',
    term: 'Subcontractor Buyout',
    category: 'bidding-cost',
    phases: ['BN', 'CA'],
    plainDefinition:
      'Process where the General Contractor awards and signs individual trade subcontracts (concrete, steel, mechanical, glazing, drywall) against the estimate.',
    inPractice:
      'Buyout savings or overruns directly affect GMP contingency health and determine when trade shop drawing submittals actually begin.',
    relatedRoles: ['GC', 'OWN', 'PM'],
    relatedWorkflowId: 'bidding-buyout',
  },
  {
    id: 'bonds-insurance',
    term: 'Performance & Payment Bonds / Builder’s Risk',
    category: 'bidding-cost',
    phases: ['BN', 'CA'],
    plainDefinition:
      'Surety bonds guaranteeing the Contractor will complete the work (Performance) and pay subcontractors/suppliers (Payment), alongside Builder’s Risk property insurance covering the site during construction.',
    inPractice:
      'Verified by the Owner before Notice to Proceed. Performance bond sureties must sign Consent of Surety (AIA G707) before final retainage release.',
    relatedRoles: ['OWN', 'GC', 'CA'],
  },
  {
    id: 'ntp',
    term: 'Notice to Proceed',
    acronym: 'NTP',
    category: 'bidding-cost',
    phases: ['BN', 'CA'],
    plainDefinition:
      'Formal written notice from the Owner authorizing the Contractor to mobilize on site and officially starting the Contract Time clock.',
    inPractice:
      'All milestone dates, Substantial Completion deadlines, and Liquidated Damages calculations count forward from the NTP date.',
    relatedRoles: ['OWN', 'GC', 'CA', 'PM'],
  },

  // 4. CONSTRUCTION ADMINISTRATION & CHANGES
  {
    id: 'rfi',
    term: 'Request for Information',
    acronym: 'RFI',
    category: 'ca-changes',
    phases: ['CA'],
    plainDefinition:
      'Formal written question submitted by the General Contractor asking the Design Team to clarify an ambiguity, conflict, or missing detail in the Contract Documents.',
    inPractice:
      'RFIs are for clarification only, never for authorizing extra cost or schedule extensions. Track turnaround strictly (typically 5 to 10 business days).',
    relatedRoles: ['GC', 'CA', 'PA', 'ENG'],
    relatedWorkflowId: 'rfi-resolution',
  },
  {
    id: 'submittal',
    term: 'Submittal (Shop Drawings, Product Data & Samples)',
    category: 'ca-changes',
    phases: ['CA'],
    plainDefinition:
      'Fabrication drawings, technical cut sheets, test reports, and physical finish samples submitted by the Contractor to show how they intend to execute the specified work.',
    inPractice:
      'Reviewed by the Architect strictly for conformance with design intent after the GC verifies field dimensions and applies the GC review stamp.',
    relatedRoles: ['GC', 'CA', 'PA', 'DA', 'ENG', 'SPEC'],
    relatedWorkflowId: 'submittal-review',
  },
  {
    id: 'submittal-register',
    term: 'Submittal Register / Submittal Log',
    category: 'ca-changes',
    phases: ['CD', 'CA'],
    plainDefinition:
      'Master tracking table listing every action, informational, and closeout submittal required across all CSI specification sections, paired with target submission and review dates.',
    inPractice:
      'Prioritize critical-path and long-lead items (structural steel, switchgear, curtain wall, elevators) at the Pre-Construction Kickoff.',
    relatedRoles: ['SPEC', 'CA', 'GC'],
    relatedWorkflowId: 'submittal-review',
  },
  {
    id: 'action-stamp',
    term: 'Submittal Action Stamp',
    category: 'ca-changes',
    phases: ['CA'],
    plainDefinition:
      'Standardized review disposition applied by the Architect/Engineer: No Exceptions Taken, Make Corrections Noted, Revise and Resubmit, or Rejected.',
    inPractice:
      'Avoid using bare "Approved" language without standard disclaimer text preserving Contractor responsibility for dimensions, fabrication, and coordination.',
    relatedRoles: ['CA', 'PA', 'ENG'],
    relatedWorkflowId: 'submittal-review',
  },
  {
    id: 'substitution-request',
    term: 'Substitution Request',
    category: 'ca-changes',
    phases: ['BN', 'CA'],
    plainDefinition:
      'Formal request from a bidder or contractor proposing an alternate product or manufacturer in place of the specified basis of design.',
    inPractice:
      'Must prove equal performance, code compliance, warranty parity, and zero added design or coordination cost. Never accept a substitution hidden inside a shop drawing.',
    relatedRoles: ['SPEC', 'PA', 'DA', 'CA', 'GC'],
    relatedWorkflowId: 'bidding-buyout',
  },
  {
    id: 'delegated-design',
    term: 'Delegated Design',
    category: 'ca-changes',
    phases: ['CD', 'CA'],
    plainDefinition:
      'Portion of the project where the Architect/Engineer specifies performance and design criteria, and the Contractor retains a licensed engineer to engineer and seal the detailed assembly.',
    inPractice:
      'Standard for curtain walls, cold-formed metal framing, prefabricated stairs, wood trusses, and fire sprinkler systems. Requires PE-sealed calculations at submittal.',
    relatedRoles: ['PA', 'SPEC', 'ENG', 'CA', 'GC'],
    relatedWorkflowId: 'delegated-design',
  },
  {
    id: 'deferred-submittal',
    term: 'Deferred Submittal (AHJ)',
    category: 'ca-changes',
    phases: ['CD', 'CA'],
    plainDefinition:
      'Specific delegated-design components listed on the permit cover sheet that the Building Official allows to be submitted for permit review after the main building permit is issued.',
    inPractice:
      'Requires the Architect/Engineer of Record to review for compatibility with the base building design BEFORE forwarding to the AHJ for permit approval.',
    relatedRoles: ['PA', 'ENG', 'CA', 'GC'],
    relatedWorkflowId: 'delegated-design',
  },
  {
    id: 'asi',
    term: 'Architect’s Supplemental Instructions',
    acronym: 'ASI',
    category: 'ca-changes',
    phases: ['CA'],
    plainDefinition:
      'Formal written instruction (AIA G710) issued by the Architect ordering minor design changes or clarifications that involve NO change in Contract Sum or Contract Time.',
    inPractice:
      'If the Contractor believes an ASI does add cost or time, they must notify the Architect promptly before proceeding with the changed work.',
    relatedRoles: ['CA', 'PA', 'GC'],
    relatedWorkflowId: 'change-management',
  },
  {
    id: 'proposal-request',
    term: 'Proposal Request (Pricing Request)',
    acronym: 'PR',
    category: 'ca-changes',
    phases: ['CA'],
    plainDefinition:
      'Formal request (AIA G709) describing a contemplated scope change so the Contractor can submit pricing and schedule impact BEFORE the Owner decides whether to proceed.',
    inPractice:
      'A PR is strictly an inquiry for pricing, NOT an authorization to perform work or spend money.',
    relatedRoles: ['CA', 'PM', 'PA', 'GC', 'OWN'],
    relatedWorkflowId: 'change-management',
  },
  {
    id: 'pco-cor',
    term: 'Proposed Change Order / Change Order Request',
    acronym: 'PCO / COR',
    category: 'ca-changes',
    phases: ['CA'],
    plainDefinition:
      'Contractor’s itemized cost and schedule proposal submitted in response to a PR, CCD, RFI, or unforeseen field condition.',
    inPractice:
      'Must include subcontractor quotes, unit quantities, labor hours, contractual overhead/profit markups, and critical-path schedule justification before recommendation.',
    relatedRoles: ['GC', 'CA', 'PM', 'OWN'],
    relatedWorkflowId: 'change-management',
  },
  {
    id: 'ccd',
    term: 'Construction Change Directive',
    acronym: 'CCD',
    category: 'ca-changes',
    phases: ['CA'],
    plainDefinition:
      'Written order (AIA G714) signed by BOTH the Owner and Architect directing the Contractor to proceed immediately with changed work when price or time has not yet been agreed.',
    inPractice:
      'Used to keep critical-path work moving during pricing negotiations; later converted into a formal Change Order once costs are verified (often via Time & Material tickets).',
    relatedRoles: ['OWN', 'CA', 'PM', 'GC'],
    relatedWorkflowId: 'change-management',
  },
  {
    id: 'change-order',
    term: 'Change Order',
    acronym: 'CO / G701',
    category: 'ca-changes',
    phases: ['CA'],
    plainDefinition:
      'Legally binding contract modification (AIA G701) signed by Owner, Architect, and Contractor officially revising the Contract Scope, Contract Sum, and/or Contract Time.',
    inPractice:
      'Only an executed Change Order modifies the Schedule of Values for billing. Architects prepare and recommend; Owners hold sole authority to approve.',
    relatedRoles: ['OWN', 'CA', 'PM', 'GC'],
    relatedWorkflowId: 'change-management',
  },
  {
    id: 'field-report',
    term: 'Field Observation Report',
    category: 'ca-changes',
    phases: ['CA'],
    plainDefinition:
      'Objective written and photographic record issued by the Architect after a site visit noting weather, observed progress, and items needing conformance review.',
    inPractice:
      'Cite exact drawing sheets and CSI specs, avoid the word "inspection," never direct subcontractor workers, and never document site safety instructions.',
    relatedRoles: ['CA', 'PA', 'ENG', 'GC', 'OWN'],
    relatedWorkflowId: 'oac-field-observation',
  },
  {
    id: 'oac-meeting',
    term: 'Owner-Architect-Contractor Meeting',
    acronym: 'OAC',
    category: 'ca-changes',
    phases: ['CA'],
    plainDefinition:
      'Recurring weekly or bi-weekly construction coordination meeting reviewing safety, 3-week look-ahead schedule, open RFIs, critical submittals, PCOs, quality issues, and Owner decisions.',
    inPractice:
      'Keep crisp written minutes with named action owners and due dates; circulate within 48 hours and note any corrections at the next meeting.',
    relatedRoles: ['OWN', 'CA', 'PM', 'GC'],
    relatedWorkflowId: 'oac-field-observation',
  },
  {
    id: 'sk-sketch',
    term: 'Clarification Sketch (ASK / SSK / MSK)',
    acronym: 'SK',
    category: 'ca-changes',
    phases: ['CA'],
    plainDefinition:
      'Small-format (8.5x11 or 11x17) clouded drawing issued alongside an RFI response, ASI, or PR to show a localized graphic revision clearly.',
    inPractice:
      'Number sequentially by discipline (ASK-001, SSK-001), reference the parent sheet and RFI/ASI number, and sync changes back into the BIM model.',
    relatedRoles: ['JC', 'PA', 'ENG', 'CA'],
  },
  {
    id: 'stop-work',
    term: 'Stop Work Authority',
    category: 'ca-changes',
    phases: ['CA'],
    plainDefinition:
      'Contractual right to halt construction operations on site, held exclusively by the Owner (and statutory Building/OSHA officials), NOT the Architect.',
    inPractice:
      'If a CA witnesses defective work or an imminent hazard, notify the GC superintendent verbally and alert the Owner in writing immediately rather than issuing a Stop Work Order.',
    relatedRoles: ['OWN', 'CA', 'GC'],
  },

  // 5. SCHEDULING, FINANCIALS & CLAIMS
  {
    id: 'cpm-schedule',
    term: 'Critical Path Method Schedule',
    acronym: 'CPM',
    category: 'schedule-finance',
    phases: ['BN', 'CA'],
    plainDefinition:
      'Logic-linked construction schedule showing every activity duration, predecessor/successor link, and the longest unbroken chain of tasks governing total project duration.',
    inPractice:
      'Updated monthly with each Pay Application so Owner and CA can monitor true completion forecast and evaluate delay claims objectively.',
    relatedRoles: ['GC', 'PM', 'CA', 'OWN'],
  },
  {
    id: 'critical-path',
    term: 'Critical Path & Total Float',
    category: 'schedule-finance',
    phases: ['CA'],
    plainDefinition:
      'The Critical Path is the zero-float sequence of activities where a 1-day slip delays the whole building by 1 day; Float is the schedule cushion available on non-critical tasks.',
    inPractice:
      'Under most contracts, float belongs to the project, not exclusively to the Contractor, so a change affecting a task with 15 days of float does not earn a time extension.',
    relatedRoles: ['GC', 'CA', 'OWN', 'PM'],
  },
  {
    id: 'look-ahead',
    term: '3-Week Look-Ahead Schedule',
    category: 'schedule-finance',
    phases: ['CA'],
    plainDefinition:
      'Detailed rolling short-term schedule prepared by the GC superintendent showing daily trade activities, concrete pours, mockups, and inspections coming up in the next 3 weeks.',
    inPractice:
      'The CA’s best tool for scheduling structural, MEP, and architectural site walks right before critical walls or ceilings close up.',
    relatedRoles: ['GC', 'CA', 'ENG', 'CxA/FM'],
    relatedWorkflowId: 'oac-field-observation',
  },
  {
    id: 'fragnet-tia',
    term: 'Fragnet & Time Impact Analysis',
    acronym: 'TIA',
    category: 'schedule-finance',
    phases: ['CA'],
    plainDefinition:
      'Sub-network of schedule activities (fragnet) inserted into the current monthly CPM schedule to prove mathematically whether a change or delay shifts the project completion date.',
    inPractice:
      'Require a TIA whenever a Contractor requests extra Contract Time or extended general conditions money.',
    relatedRoles: ['GC', 'CA', 'OWN', 'PM'],
    relatedWorkflowId: 'change-management',
  },
  {
    id: 'sov',
    term: 'Schedule of Values',
    acronym: 'SOV',
    category: 'schedule-finance',
    phases: ['BN', 'CA'],
    plainDefinition:
      'Itemized breakdown of the total Construction Contract Sum by CSI trade and building area (AIA G703), submitted by the GC prior to the first Pay Application.',
    inPractice:
      'Review the initial SOV closely to prevent "front-end loading" (inflating early mobilization or sitework line items to pull cash ahead of actual work installed).',
    relatedRoles: ['GC', 'CA', 'OWN'],
    relatedWorkflowId: 'pay-application',
  },
  {
    id: 'pay-app',
    term: 'Application & Certificate for Payment',
    acronym: 'G702 / G703',
    category: 'schedule-finance',
    phases: ['CA'],
    plainDefinition:
      'Monthly Contractor billing package (AIA G702 summary + G703 line-item continuation) requesting payment for completed work and approved stored materials, minus retainage.',
    inPractice:
      'CA verifies percentages against field observation notes, checks lien waivers and updated as-builts, and certifies the amount due within the contract review window (typically 7 days).',
    relatedRoles: ['GC', 'CA', 'PM', 'OWN'],
    relatedWorkflowId: 'pay-application',
  },
  {
    id: 'pencil-copy',
    term: 'Pencil Copy (Draft Pay Application)',
    category: 'schedule-finance',
    phases: ['CA'],
    plainDefinition:
      'Informal draft of the monthly G703 Schedule of Values reviewed together by the GC and CA (typically around the 25th of the month) before formal notarized submission.',
    inPractice:
      'Resolves percentage-complete disagreements early so the formal Pay Application gets certified cleanly without rejection delays.',
    relatedRoles: ['GC', 'CA'],
    relatedWorkflowId: 'pay-application',
  },
  {
    id: 'retainage',
    term: 'Retainage (Retention)',
    category: 'schedule-finance',
    phases: ['CA', 'OP'],
    plainDefinition:
      'Percentage of each monthly progress payment (commonly 5% to 10%) withheld by the Owner until Substantial Completion or Final Completion as financial incentive to finish punch list and closeout.',
    inPractice:
      'Never release final retainage until punch list items are signed off, O&M manuals and COBie data are verified, and final lien waivers and Consent of Surety are received.',
    relatedRoles: ['OWN', 'CA', 'GC'],
    relatedWorkflowId: 'pay-application',
  },
  {
    id: 'stored-materials',
    term: 'Stored Materials (On-Site & Off-Site)',
    category: 'schedule-finance',
    phases: ['CA'],
    plainDefinition:
      'Purchased equipment or materials billed on a Pay Application prior to physical installation in the building.',
    inPractice:
      'Off-site stored materials require bonded warehouse proof, dedicated insurance certificate naming the Owner, bill of sale, labeled photos, and often physical verification before certifying payment.',
    relatedRoles: ['GC', 'CA', 'OWN'],
    relatedWorkflowId: 'pay-application',
  },
  {
    id: 'lien-waiver',
    term: 'Lien Waiver (Conditional & Unconditional)',
    category: 'schedule-finance',
    phases: ['CA', 'OP'],
    plainDefinition:
      'Legal receipt signed by the GC and subcontractors giving up mechanic’s lien rights against the Owner’s property for work paid through a stated date.',
    inPractice:
      'Conditional waivers accompany the current Pay App (taking effect once the check clears); unconditional waivers confirm receipt of the prior month’s payment.',
    relatedRoles: ['GC', 'OWN', 'CA'],
    relatedWorkflowId: 'pay-application',
  },
  {
    id: 'differing-site-condition',
    term: 'Differing Site Condition (Unforeseen Condition)',
    acronym: 'DSC',
    category: 'schedule-finance',
    phases: ['CA'],
    plainDefinition:
      'Subsurface or concealed physical condition encountered during construction that differs materially from the geotechnical report, existing drawings, or normal site expectations.',
    inPractice:
      'AIA A201 §3.7.4 requires prompt Contractor notice (typically within 14 days) before disturbing the condition so the Architect and Geotechnical Engineer can investigate.',
    relatedRoles: ['GC', 'CA', 'ENG', 'OWN'],
  },
  {
    id: 'claim-dispute',
    term: 'Formal Claim & Tiered Dispute Resolution',
    category: 'schedule-finance',
    phases: ['CA', 'OP'],
    plainDefinition:
      'Written demand by one contracting party seeking money, time, or contract interpretation, resolved through Initial Decision Maker (IDM) review, mediation, and binding arbitration or litigation.',
    inPractice:
      'Clean, objective daily records (RFI logs, Field Reports, OAC minutes, Decision Logs) are the strongest protection if a dispute escalates.',
    relatedRoles: ['PIC', 'PM', 'CA', 'OWN', 'GC'],
  },

  // 6. CODES, PERMITTING & QUALITY CONTROL
  {
    id: 'ahj',
    term: 'Authority Having Jurisdiction',
    acronym: 'AHJ',
    category: 'codes-quality',
    phases: ['PD', 'CD', 'CA', 'OP'],
    plainDefinition:
      'Government agency or official authorized to enforce building, zoning, fire, health, and accessibility codes (Building Department, Fire Marshal, Health Department, State Historic Office).',
    inPractice:
      'Large projects often face multiple AHJs simultaneously. Schedule early pre-application meetings when proposing code alternates or performance-based fire engineering.',
    relatedRoles: ['PA', 'PIC', 'CA', 'ENG'],
    relatedWorkflowId: 'ahj-permitting',
  },
  {
    id: 'ibc',
    term: 'International Building Code',
    acronym: 'IBC',
    category: 'codes-quality',
    phases: ['PD', 'SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Model building code adopted (with local amendments) across most U.S. jurisdictions governing occupancy, construction types, height/area limits, fire protection, egress, and structural safety.',
    inPractice:
      'Verify the exact adopted edition (e.g., 2021 vs. 2024 IBC) and municipal amendments during Pre-Design, because code cycles shift mid-project.',
    relatedRoles: ['PA', 'PIC', 'ENG', 'JC'],
    relatedWorkflowId: 'ahj-permitting',
  },
  {
    id: 'iecc-ashrae',
    term: 'IECC & ASHRAE 90.1 (Energy Codes)',
    acronym: 'IECC / 90.1',
    category: 'codes-quality',
    phases: ['SD', 'DD', 'CD', 'OP'],
    plainDefinition:
      'Model energy conservation standards setting minimum building envelope thermal R-values, glazing U-factors/SHGC, air leakage limits, HVAC efficiency, and lighting power density.',
    inPractice:
      'Window-to-wall ratios and continuous exterior insulation decisions in SD directly determine whether the building passes energy compliance without expensive mechanical offsets.',
    relatedRoles: ['PA', 'DA', 'ENG', 'CxA/FM'],
  },
  {
    id: 'ada-ansi',
    term: 'ADA Standards & ANSI A117.1 (Accessibility)',
    acronym: 'ADA',
    category: 'codes-quality',
    phases: ['SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Federal civil rights law (ADA) and technical building standard (ICC/ANSI A117.1) mandating accessible routes, door clearances, slopes, restrooms, signage, and reach ranges.',
    inPractice:
      'Accessibility dimensions are strict maximums and minimums with minimal field tolerance; always design slightly inside limits (e.g., 1.5% cross-slope instead of 2.0% max) so concrete pours stay compliant.',
    relatedRoles: ['PA', 'JC', 'CA', 'DA'],
  },
  {
    id: 'nfpa-101',
    term: 'NFPA 101 & IFC (Fire & Life Safety Codes)',
    acronym: 'NFPA / IFC',
    category: 'codes-quality',
    phases: ['SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Fire prevention, emergency egress, sprinkler (NFPA 13), and fire alarm (NFPA 72) standards enforced closely on healthcare, assembly, and high-rise projects.',
    inPractice:
      'Fire Marshal site access (turning radii, hydrant spacing, fire command room location) must be cleared during Schematic Design.',
    relatedRoles: ['PA', 'ENG', 'CA'],
  },
  {
    id: 'plan-check',
    term: 'Permit Plan Check & Correction Sheet',
    category: 'codes-quality',
    phases: ['CD'],
    plainDefinition:
      'Formal technical code audit conducted by AHJ plan examiners on the submitted permit drawings, resulting in a written correction list that the design team must resolve before permit issuance.',
    inPractice:
      'Respond point-by-point in a clean narrative citing exact sheet numbers and clouded revisions so the second-round examiner approves rapidly.',
    relatedRoles: ['PA', 'PM', 'ENG', 'JC'],
    relatedWorkflowId: 'ahj-permitting',
  },
  {
    id: 'special-inspection',
    term: 'Special Inspections (IBC Chapter 17)',
    category: 'codes-quality',
    phases: ['CD', 'CA', 'OP'],
    plainDefinition:
      'Independent third-party testing and observation hired directly by the Owner for high-risk structural and life-safety work (high-strength concrete, steel welding/bolting, soils, spray fireproofing, masonry).',
    inPractice:
      'The Structural Engineer prepares the Statement of Special Inspections for permit; the Special Inspector sends daily reports to the AHJ, GC, and Design Team and issues a Final Compliance Letter before CO.',
    relatedRoles: ['ENG', 'OWN', 'CA', 'GC'],
    relatedWorkflowId: 'mockups-qa-testing',
  },
  {
    id: 'geotech-survey',
    term: 'ALTA Survey & Geotechnical Report',
    category: 'codes-quality',
    phases: ['PD', 'SD', 'DD'],
    plainDefinition:
      'Owner-furnished site documents: the ALTA survey maps legal property lines, easements, topography, and utilities; the Geotechnical Report documents soil borings, groundwater, and foundation bearing criteria.',
    inPractice:
      'Design teams should never finalize foundation types or building placement without verified survey and soil data in hand.',
    relatedRoles: ['OWN', 'ENG', 'PA', 'PM'],
    relatedWorkflowId: 'predesign-programming',
  },
  {
    id: 'control-layers',
    term: 'Building Envelope Control Layers',
    category: 'codes-quality',
    phases: ['DD', 'CD', 'CA'],
    plainDefinition:
      'The four continuous protective barriers of an exterior wall and roof, prioritized in order: Water (bulk moisture), Air, Vapor, and Thermal insulation.',
    inPractice:
      'Project Architects trace each layer with a colored pen across every wall section, parapet, and window sill detail to eliminate leaks and condensation.',
    relatedRoles: ['PA', 'SPEC', 'CA', 'CxA/FM'],
  },
  {
    id: 'mockup',
    term: 'Architectural & Performance Mockup',
    category: 'codes-quality',
    phases: ['CD', 'CA'],
    plainDefinition:
      'Full-scale built sample of exterior cladding, glazing, masonry, or typical interior finishes constructed before bulk fabrication to verify aesthetics, tolerances, and air/water testing.',
    inPractice:
      'Specify standalone mockups in Division 01 43 39 early enough in the schedule that water-test failures can be fixed before curtain wall extrusions ship.',
    relatedRoles: ['DA', 'PA', 'CA', 'GC', 'CxA/FM'],
    relatedWorkflowId: 'mockups-qa-testing',
  },
  {
    id: 'pre-install-meeting',
    term: 'Pre-Installation Conference',
    category: 'codes-quality',
    phases: ['CA'],
    plainDefinition:
      'Focused on-site kickoff held before high-risk trade work begins (roofing, waterproofing, curtain wall, terrazzo) bringing together the GC, installer foreman, manufacturer rep, CA, and CxA.',
    inPractice:
      'Catches substrate prep, flashing sequence, and warranty issues before materials are installed permanently.',
    relatedRoles: ['GC', 'CA', 'CxA/FM', 'PA'],
    relatedWorkflowId: 'mockups-qa-testing',
  },
  {
    id: 'ncr',
    term: 'Non-Conformance Report / Deficiency Log',
    acronym: 'NCR',
    category: 'codes-quality',
    phases: ['CA'],
    plainDefinition:
      'Formal quality record documenting installed work that fails to meet the Contract Documents, tracking root cause, proposed correction, and verified closure.',
    inPractice:
      'Keeps unresolved field defects visible across OAC meetings instead of letting them get buried behind drywall.',
    relatedRoles: ['CA', 'GC', 'ENG', 'CxA/FM'],
    relatedWorkflowId: 'oac-field-observation',
  },
  {
    id: 'pull-plan',
    term: 'Lean Pull Planning (Last Planner System)',
    category: 'codes-quality',
    phases: ['SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Collaborative backward-scheduling workshop where trade foremen or design leads work back from a target milestone to expose handoff constraints and commit to reliable weekly promises.',
    inPractice:
      'Used widely on large hospitals and data centers to coordinate dense overhead MEP racks and finish sequences without trade stacking.',
    relatedRoles: ['GC', 'PM', 'PA', 'ENG'],
  },

  // 7. BIM, VDC & DIGITAL DELIVERY
  {
    id: 'bim',
    term: 'Building Information Modeling',
    acronym: 'BIM',
    category: 'bim-vdc',
    phases: ['PD', 'SD', 'DD', 'CD', 'CA', 'OP'],
    plainDefinition:
      'Data-rich 3D digital modeling workflow where building elements carry both physical geometry and structured parameters (fire rating, airflow, manufacturer, room ID).',
    inPractice:
      'Drawings, schedules, quantities, and FM asset lists derive from coordinated models rather than isolated 2D linework.',
    relatedRoles: ['BIM', 'PA', 'JC', 'ENG', 'GC'],
    relatedWorkflowId: 'bim-clash-coordination',
  },
  {
    id: 'vdc',
    term: 'Virtual Design and Construction',
    acronym: 'VDC',
    category: 'bim-vdc',
    phases: ['DD', 'CD', 'CA'],
    plainDefinition:
      'Construction-phase application of BIM combining federated trade fabrication models, 4D construction sequencing, site logistics, prefabrication, and laser scanning.',
    inPractice:
      'Bridges design intent (LOD 300) into trade shop drawings and pre-assembled multi-trade MEP racks (LOD 400).',
    relatedRoles: ['BIM', 'GC', 'ENG'],
    relatedWorkflowId: 'bim-clash-coordination',
  },
  {
    id: 'project-portal',
    term: 'Shared Project Portal & Collaboration Hub',
    category: 'bim-vdc',
    phases: ['PD', 'SD', 'DD', 'CD', 'BN', 'CA', 'OP'],
    plainDefinition:
      'Central cloud repository where Owners, design teams, and contractors exchange BIM models, drawings, RFIs, submittals, and closeout records under controlled permissions and revision tracking.',
    inPractice:
      'Replaces scattered email attachments with four structured folder zones: Work-in-Progress, Coordination Exchange, Published Milestones, and Read-Only Closeout Archive.',
    relatedRoles: ['BIM', 'DC', 'PM', 'CA', 'GC', 'OWN'],
    relatedWorkflowId: 'bim-clash-coordination',
  },
  {
    id: 'nbims-us',
    term: 'National BIM Standard-United States',
    acronym: 'NBIMS-US',
    category: 'bim-vdc',
    phases: ['PD', 'SD', 'DD', 'CD', 'CA', 'OP'],
    plainDefinition:
      'U.S. consensus standard published by the National Institute of Building Sciences (NIBS) defining BIM execution practices, openBIM data exchange, and COBie handover standards across the building lifecycle.',
    inPractice:
      'Used alongside AIA E203/G202, BIMForum LOD Specifications, and GSA BIM Guides on U.S. federal, healthcare, higher-education, and commercial projects.',
    relatedRoles: ['BIM', 'PM', 'OWN', 'CxA/FM'],
    relatedWorkflowId: 'bim-handover',
  },
  {
    id: 'bep',
    term: 'BIM Execution Plan',
    acronym: 'BEP',
    category: 'bim-vdc',
    phases: ['PD', 'SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Project-specific playbook detailing software versions, shared coordinates, file naming, LOD element ownership, clash schedule, and deliverable formats.',
    inPractice:
      'Signed by Architecture, Structural, MEPFP, and GC VDC leads at kickoff so every model aligns cleanly on day one.',
    relatedRoles: ['BIM', 'PM', 'ENG', 'GC'],
    relatedWorkflowId: 'bim-clash-coordination',
  },
  {
    id: 'aia-g201-g202',
    term: 'AIA G201 & G202 Digital Data & BIM Protocols',
    acronym: 'G201 / G202',
    category: 'bim-vdc',
    phases: ['PD', 'SD', 'DD', 'CD', 'OP'],
    plainDefinition:
      'Standard U.S. AIA protocol forms paired with Exhibit E203 that establish authorized digital file formats, Model Element Authors (MEA), Level of Development (LOD) by phase, and COBie/FM handover fields.',
    inPractice:
      'Translates Owner operational needs into clear contractual BIM deliverables before design teams start modeling.',
    relatedRoles: ['OWN', 'BIM', 'CxA/FM', 'PM'],
    relatedWorkflowId: 'bim-handover',
  },
  {
    id: 'lod',
    term: 'Level of Development (LOD 100 to 500)',
    acronym: 'LOD',
    category: 'bim-vdc',
    phases: ['SD', 'DD', 'CD', 'CA', 'OP'],
    plainDefinition:
      'BIMForum scale defining how reliable a model element’s geometry and attached data are: 100 Concept, 200 Approximate, 300 Specific Size/Location, 350 Interfaces, 400 Fabrication, 500 Field-Verified.',
    inPractice:
      'Clarifies who models what and prevents architects from wasting CD fee modeling fabrication bolts or hanger rods owned by trade contractors at LOD 400.',
    relatedRoles: ['BIM', 'PA', 'ENG', 'GC'],
    relatedWorkflowId: 'bim-clash-coordination',
  },
  {
    id: 'federated-model',
    term: 'Federated Model & Clash Detection',
    category: 'bim-vdc',
    phases: ['DD', 'CD', 'CA'],
    plainDefinition:
      'Combined multi-discipline coordination model linking Architectural, Structural, Mechanical, Electrical, Plumbing, and Fire Protection files to detect hard geometry collisions and clearance conflicts.',
    inPractice:
      'Run clash rules in priority order: Gravity Piping and Main Ducts against Structure first, then pressurized pipes, conduit, and ceilings.',
    relatedRoles: ['BIM', 'PA', 'ENG', 'GC'],
    relatedWorkflowId: 'bim-clash-coordination',
  },
  {
    id: 'shared-coordinates',
    term: 'Shared Coordinates & Survey Control',
    category: 'bim-vdc',
    phases: ['PD', 'SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Unified real-world X, Y, Z origin and True North angle synchronized across Civil, Architectural, Structural, MEP, and field layout models.',
    inPractice:
      'Prevents linked consultant models from drifting off-grid and allows GC robotic total stations to lay out anchor bolts and sleeves accurately in the field.',
    relatedRoles: ['BIM', 'ENG', 'GC'],
    relatedWorkflowId: 'bim-clash-coordination',
  },
  {
    id: 'openbim-ifc',
    term: 'OpenBIM / IFC (Industry Foundation Classes)',
    acronym: 'IFC',
    category: 'bim-vdc',
    phases: ['DD', 'CD', 'CA', 'OP'],
    plainDefinition:
      'Open file format (ISO 16739) maintained by buildingSMART allowing BIM geometry and asset properties to move between different authoring and FM platforms.',
    inPractice:
      'Protects long-term public and institutional Owners from getting locked into a single proprietary authoring file format over a 50-year building life.',
    relatedRoles: ['BIM', 'OWN', 'CxA/FM'],
    relatedWorkflowId: 'bim-handover',
  },
  {
    id: 'point-cloud',
    term: '3D Laser Scanning / Point Cloud (Scan-to-BIM)',
    category: 'bim-vdc',
    phases: ['PD', 'CA', 'OP'],
    plainDefinition:
      'High-density LiDAR capture of existing buildings or in-progress construction producing millimeter-accurate 3D point data.',
    inPractice:
      'Invaluable on major renovations (capturing crooked existing columns and utilities before design) and during CA (verifying slab flatness and concealed rough-in before cover-up).',
    relatedRoles: ['BIM', 'PA', 'GC'],
  },
  {
    id: 'digital-reliance',
    term: 'Digital Data Licensing & Reliance Disclaimer (AIA C106 / E203)',
    acronym: 'E203 / C106',
    category: 'bim-vdc',
    phases: ['PD', 'BN', 'CA'],
    plainDefinition:
      'Contract exhibit and release agreement governing how BIM models may be shared, relied upon, or used for reference only alongside sealed 2D Contract Documents.',
    inPractice:
      'Always execute a digital file release before transmitting native authoring models to bidders or subcontractors.',
    relatedRoles: ['PIC', 'BIM', 'PM', 'GC'],
  },

  // 8. CLOSEOUT, COMMISSIONING & OPERATIONS
  {
    id: 'substantial-completion',
    term: 'Substantial Completion (AIA G704)',
    acronym: 'G704',
    category: 'closeout-ops',
    phases: ['CA', 'OP'],
    plainDefinition:
      'Contractual milestone certified by the Architect when the building is sufficiently complete so the Owner can legally occupy and use it for its intended purpose.',
    inPractice:
      'Triggers major legal shifts: stops Liquidated Damages, starts the Contractor’s 1-year warranty/correction period, shifts property insurance/utilities to the Owner, and attaches the formal Punch List.',
    relatedRoles: ['CA', 'OWN', 'GC', 'PM'],
    relatedWorkflowId: 'substantial-completion',
  },
  {
    id: 'punch-list',
    term: 'Punch List & Back-Punch',
    category: 'closeout-ops',
    phases: ['CA', 'OP'],
    plainDefinition:
      'Itemized list of minor incomplete or defective items remaining near Substantial Completion; Back-Punch is the follow-up walkthrough confirming every item has been corrected.',
    inPractice:
      'Under AIA A201 §9.8.2, the Contractor prepares the comprehensive initial punch list first; the Design Team then walks the site to verify and add missed items.',
    relatedRoles: ['GC', 'CA', 'PA', 'DA', 'ENG'],
    relatedWorkflowId: 'substantial-completion',
  },
  {
    id: 'tco-co',
    term: 'Temporary & Final Certificate of Occupancy',
    acronym: 'TCO / CO',
    category: 'closeout-ops',
    phases: ['CA', 'OP'],
    plainDefinition:
      'Official permit issued by the Building Official confirming the building passed all life-safety, egress, fire alarm, elevator, and code inspections and is legally safe to occupy.',
    inPractice:
      'A TCO allows phased move-in or furniture installation while exterior landscaping or minor non-life-safety items finish prior to final CO.',
    relatedRoles: ['GC', 'CA', 'OWN', 'PA'],
    relatedWorkflowId: 'substantial-completion',
  },
  {
    id: 'commissioning',
    term: 'Building Commissioning',
    acronym: 'Cx',
    category: 'closeout-ops',
    phases: ['PD', 'DD', 'CD', 'CA', 'OP'],
    plainDefinition:
      'Independent, owner-focused quality verification confirming that HVAC, controls, lighting, plumbing, and power systems are installed, calibrated, and operating per the OPR and BOD.',
    inPractice:
      'Led by a third-party Commissioning Agent (CxA) reporting directly to the Owner, starting in Pre-Design and continuing through opposite-season testing.',
    relatedRoles: ['CxA/FM', 'OWN', 'ENG', 'GC', 'CA'],
    relatedWorkflowId: 'bim-handover',
  },
  {
    id: 'becx',
    term: 'Building Enclosure Commissioning',
    acronym: 'BECx',
    category: 'closeout-ops',
    phases: ['DD', 'CD', 'CA'],
    plainDefinition:
      'Specialized commissioning verifying exterior wall, roof, waterproofing, and glazing assemblies through design peer review, mockup testing, and field air/water penetration tests.',
    inPractice:
      'Governed by ASTM E2813; catches flashing and sealant defects while assemblies are still exposed and economical to fix.',
    relatedRoles: ['CxA/FM', 'PA', 'CA', 'GC'],
    relatedWorkflowId: 'mockups-qa-testing',
  },
  {
    id: 'fpt-pfc',
    term: 'Pre-Functional Checklists & Functional Performance Testing',
    acronym: 'PFC / FPT',
    category: 'closeout-ops',
    phases: ['CA', 'OP'],
    plainDefinition:
      'Two-stage commissioning verification: PFC confirms equipment is wired, piped, and started up properly; FPT tests live system responses under normal, peak, and failure modes.',
    inPractice:
      'FPT tests real sequences like fire-alarm shutdown, economizer changeover, loss-of-power generator transfer, and freeze protection.',
    relatedRoles: ['CxA/FM', 'GC', 'ENG'],
    relatedWorkflowId: 'bim-handover',
  },
  {
    id: 'tab',
    term: 'Testing, Adjusting & Balancing',
    acronym: 'TAB',
    category: 'closeout-ops',
    phases: ['CA', 'OP'],
    plainDefinition:
      'Independent measurement and tuning of HVAC airflows, hydronic water flows, and room pressurization to match design engineering schedules.',
    inPractice:
      'Must be completed and verified BEFORE the Commissioning Agent executes Functional Performance Testing (especially critical in labs and hospital isolation rooms).',
    relatedRoles: ['GC', 'ENG', 'CxA/FM'],
  },
  {
    id: 'om-systems-manual',
    term: 'O&M Manuals & Systems Manual',
    acronym: 'O&M',
    category: 'closeout-ops',
    phases: ['CA', 'OP'],
    plainDefinition:
      'Closeout documentation compiling equipment maintenance schedules, parts lists, warranties, sequences of operation, and single-line diagrams needed to run the building.',
    inPractice:
      'Deliver searchable digital files linked to asset tags alongside recorded operator training sessions before Final Payment.',
    relatedRoles: ['GC', 'CxA/FM', 'CA', 'OWN'],
    relatedWorkflowId: 'bim-handover',
  },
  {
    id: 'attic-stock',
    term: 'Attic Stock (Extra Materials)',
    category: 'closeout-ops',
    phases: ['CD', 'CA', 'OP'],
    plainDefinition:
      'Extra percentage (typically 2% to 5%) of dye-lot-matched finishes such as carpet tile, ceramic tile, ceiling panels, and paint delivered by the Contractor for future facility repairs.',
    inPractice:
      'Require signed Owner/FM delivery receipts confirming exact quantities and storage location before signing off closeout.',
    relatedRoles: ['SPEC', 'GC', 'CA', 'CxA/FM'],
  },
  {
    id: 'cobie',
    term: 'COBie (Construction Operations Building Information Exchange)',
    acronym: 'COBie',
    category: 'closeout-ops',
    phases: ['DD', 'CD', 'CA', 'OP'],
    plainDefinition:
      'Open, spreadsheet-based non-geometric data standard capturing facility spaces, maintainable equipment, serial numbers, warranties, and preventive maintenance tasks from BIM.',
    inPractice:
      'Allows Facility Managers to bulk-import verified building equipment directly into their CMMS work-order software on day one.',
    relatedRoles: ['BIM', 'GC', 'CxA/FM', 'OWN'],
    relatedWorkflowId: 'bim-handover',
  },
  {
    id: 'cmms',
    term: 'Computerized Maintenance Management System',
    acronym: 'CMMS',
    category: 'closeout-ops',
    phases: ['PD', 'OP'],
    plainDefinition:
      'Facility operations software used by building engineers to track work orders, filter changes, preventive maintenance schedules, spare parts, and equipment lifecycles.',
    inPractice:
      'Aligning room numbers and equipment asset IDs with the Owner’s CMMS during Design Development avoids months of manual post-occupancy data cleanup.',
    relatedRoles: ['CxA/FM', 'OWN', 'BIM'],
    relatedWorkflowId: 'bim-handover',
  },
  {
    id: 'final-completion',
    term: 'Final Completion & Release of Liens (G706 / G707)',
    acronym: 'G706 / G707',
    category: 'closeout-ops',
    phases: ['OP'],
    plainDefinition:
      'Contractual closeout after 100% punch list completion, delivery of O&M manuals, warranties, as-builts, Contractor’s Affidavit of Payment of Debts and Claims (G706), and Consent of Surety (G707).',
    inPractice:
      'Only after every closeout document is verified does the Architect certify the Final Application for Payment releasing remaining retainage.',
    relatedRoles: ['CA', 'GC', 'OWN', 'PM'],
    relatedWorkflowId: 'substantial-completion',
  },
  {
    id: 'warranty-walkthrough',
    term: '1-Year Correction Period & 10-Month Walkthrough',
    category: 'closeout-ops',
    phases: ['OP'],
    plainDefinition:
      'Standard 1-year post-Substantial-Completion window (AIA A201 §12.2) requiring the Contractor to return and fix defective work at no cost, reviewed jointly around month 10.',
    inPractice:
      'Conducting the walkthrough at month 10 gives the Contractor 60 days to remedy seasonal HVAC, sealant, or hardware defects before the contractual 1-year clock expires.',
    relatedRoles: ['PM', 'CA', 'CxA/FM', 'OWN', 'GC'],
    relatedWorkflowId: 'bim-handover',
  },
  {
    id: 'ofci-ofoi',
    term: 'OFCI & OFOI (Owner-Furnished Equipment)',
    acronym: 'OFCI / OFOI',
    category: 'bidding-cost',
    phases: ['DD', 'CD', 'BN', 'CA'],
    plainDefinition:
      'Procurement matrix labels distinguishing items bought by the Owner and installed by the Contractor (OFCI, such as medical imaging gear or commercial kitchen hoods) from items bought and installed solely by the Owner (OFOI, such as computers or loose furniture).',
    inPractice:
      'Publish a clear Responsibility Matrix in Division 01 showing who provides rough-in power, backing, receiving, hoisting, and final connections so nothing falls between contracts.',
    relatedRoles: ['OWN', 'PM', 'PA', 'ID', 'GC'],
  },
  {
    id: 'ffe',
    term: 'Furniture, Fixtures & Equipment',
    acronym: 'FF&E',
    category: 'design-docs',
    phases: ['DD', 'CD', 'CA', 'OP'],
    plainDefinition:
      'Movable furniture, workstations, AV gear, window treatments, and loose equipment procured outside the base building construction contract.',
    inPractice:
      'Coordinate power/data floor boxes, wall blocking, and delivery elevator access between the FF&E team and the GC long before TCO.',
    relatedRoles: ['ID', 'DA', 'OWN', 'PM', 'GC'],
  },
  {
    id: 'tm-tickets',
    term: 'Time & Material Tickets',
    acronym: 'T&M',
    category: 'schedule-finance',
    phases: ['CA'],
    plainDefinition:
      'Daily field slips signed to verify actual crew hours, trade classifications, equipment hours, and material receipts for extra work directed under a CCD or unforeseen condition.',
    inPractice:
      'Inspectors or CAs sign T&M tickets "for verification of hours and quantities only, not entitlement or contract price" so daily facts are captured without conceding legal merit.',
    relatedRoles: ['GC', 'CA', 'OWN'],
    relatedWorkflowId: 'change-management',
  },
  {
    id: 'backcharge',
    term: 'Backcharge',
    category: 'schedule-finance',
    phases: ['CA'],
    plainDefinition:
      'Cost deduction billed by the GC to a subcontractor (or by the Owner to the GC) to pay for correcting defective work, cleanup, or damage caused by that party after formal written notice.',
    inPractice:
      'Requires prior written notice and a fair cure window under the contract; undocumented backcharges rarely survive closeout.',
    relatedRoles: ['GC', 'OWN', 'CA'],
  },
  {
    id: 'coi',
    term: 'Certificate of Insurance',
    acronym: 'COI',
    category: 'contracts-delivery',
    phases: ['PD', 'BN', 'CA'],
    plainDefinition:
      'Official proof of active insurance policies (Commercial General Liability, Workers’ Comp, Auto, Umbrella, and Professional Liability / E&O) naming required Additional Insureds.',
    inPractice:
      'Owners collect COIs from the Architect and GC prior to Notice to Proceed; verify policy expiration dates during multi-year construction jobs.',
    relatedRoles: ['OWN', 'PIC', 'PM', 'GC'],
  },
  {
    id: 'site-logistics',
    term: 'Site Logistics & Phasing Plan',
    category: 'bidding-cost',
    phases: ['SD', 'BN', 'CA'],
    plainDefinition:
      'Contractor plan mapping construction fencing, tower crane swing radius, hoists, material laydown zones, delivery truck routes, pedestrian walkways, and occupied-campus phasing.',
    inPractice:
      'On tight urban or active hospital campuses, site logistics often dictate structural system choices and prefabrication strategy as early as DD.',
    relatedRoles: ['GC', 'OWN', 'PM', 'CA'],
  },
  {
    id: 'swppp',
    term: 'Stormwater Pollution Prevention Plan',
    acronym: 'SWPPP',
    category: 'codes-quality',
    phases: ['CD', 'CA'],
    plainDefinition:
      'Erosion and sediment control plan (silt fences, inlet protection, stabilized truck entrances, concrete washout pits) required under environmental permits to stop runoff pollution.',
    inPractice:
      'Prepared by the Civil Engineer during CDs and maintained daily by the GC with mandatory rain-event inspections.',
    relatedRoles: ['ENG', 'GC', 'OWN'],
  },
  {
    id: 'jha-osha',
    term: 'Job Hazard Analysis & OSHA Site Safety',
    acronym: 'JHA / OSHA',
    category: 'codes-quality',
    phases: ['CA'],
    plainDefinition:
      'Contractor safety planning identifying task hazards (fall protection, trenching, crane picks, lock-out/tag-out) and required PPE before trade crews start work.',
    inPractice:
      'Design team visitors follow the GC’s jobsite PPE rules during site walks, while legal responsibility for jobsite safety programs stays strictly with the Contractor.',
    relatedRoles: ['GC', 'CA'],
  },
  {
    id: 'shoring-underpinning',
    term: 'Temporary Shoring & Underpinning',
    category: 'codes-quality',
    phases: ['CD', 'CA'],
    plainDefinition:
      'Temporary earth-retention walls (soldier piles, secant piles, soil nails) and structural reinforcement beneath neighboring foundations during deep excavation.',
    inPractice:
      'Usually delegated to a Contractor-retained geotechnical/structural PE because excavation sequencing and bracing are contractor means and methods.',
    relatedRoles: ['GC', 'ENG', 'CA'],
    relatedWorkflowId: 'delegated-design',
  },
  {
    id: 'concrete-mix-breaks',
    term: 'Concrete Mix Design & Cylinder Breaks',
    category: 'codes-quality',
    phases: ['CA'],
    plainDefinition:
      'Engineered concrete proportion submittal (cement, aggregate, water-cement ratio, admixtures) verified in the field by slump/air tests and 7-day and 28-day compressive strength cylinder breaks.',
    inPractice:
      'Low 28-day break tests trigger immediate Structural Engineer evaluation (core testing or remediation) before upper-level loading proceeds.',
    relatedRoles: ['ENG', 'GC', 'CA'],
    relatedWorkflowId: 'mockups-qa-testing',
  },
  {
    id: 'ff-fl',
    term: 'Floor Flatness & Levelness (FF / FL)',
    acronym: 'FF / FL',
    category: 'codes-quality',
    phases: ['CD', 'CA'],
    plainDefinition:
      'ASTM E1155 numerical ratings measuring concrete slab waviness (FF) and overall tilt (FL), tested within 72 hours of placement.',
    inPractice:
      'High-bay warehouses, terrazzo floors, and sliding glass partitions require tighter FF/FL tolerances specified explicitly in Division 03.',
    relatedRoles: ['SPEC', 'ENG', 'PA', 'GC'],
  },
  {
    id: 'cover-up-inspection',
    term: 'Above-Ceiling & In-Wall Cover-Up Inspection',
    category: 'codes-quality',
    phases: ['CA'],
    plainDefinition:
      'Formal field check before drywall or ceiling tiles close up walls and plenums, verifying framing, firestopping, blocking, MEP rough-ins, insulation, and seismic bracing.',
    inPractice:
      'Coordinating AHJ inspectors, Special Inspectors, MEP engineers, and the CA in one sequenced cover-up walk prevents tearing open finished walls later.',
    relatedRoles: ['GC', 'CA', 'ENG', 'PA'],
    relatedWorkflowId: 'oac-field-observation',
  },
  {
    id: 'firestopping-ul',
    term: 'Firestopping & UL Listed Assemblies',
    acronym: 'UL',
    category: 'codes-quality',
    phases: ['CD', 'CA'],
    plainDefinition:
      'Tested penetration seals and joint systems (rated by Underwriters Laboratories or Intertek) that maintain hourly fire-resistance ratings where pipes, ducts, or cables pass through rated walls and slabs.',
    inPractice:
      'Every pipe and cable penetration must match an approved UL assembly detail; mismatched sleeves or unsealed gaps are among the most common AHJ inspection failures.',
    relatedRoles: ['PA', 'SPEC', 'CA', 'GC', 'ENG'],
  },
  {
    id: 'thermal-bridging',
    term: 'Thermal Bridging & Condensation Control',
    category: 'codes-quality',
    phases: ['DD', 'CD', 'CA'],
    plainDefinition:
      'Localized heat loss across conductive structural elements (slab edges, shelf angles, steel studs) penetrating the insulation layer, which raises energy loads and risks interior condensation.',
    inPractice:
      'Mitigated during DD/CD with structural thermal break pads, thermally broken cladding clips, and continuous exterior insulation.',
    relatedRoles: ['PA', 'ENG', 'SPEC', 'CxA/FM'],
  },
  {
    id: 'stc-nrc',
    term: 'Acoustic Ratings (STC & NRC)',
    acronym: 'STC / NRC',
    category: 'design-docs',
    phases: ['DD', 'CD', 'CA'],
    plainDefinition:
      'Sound Transmission Class (STC) measures how well a wall or floor blocks noise passing between rooms; Noise Reduction Coefficient (NRC) measures how much sound an interior finish absorbs inside a room.',
    inPractice:
      'A high-STC wall fails immediately if electrical outlet boxes sit back-to-back or the partition stops at an acoustic ceiling grid instead of sealing to the structure above.',
    relatedRoles: ['PA', 'DA', 'SPEC', 'CA'],
  },
  {
    id: 'epd-embodied-carbon',
    term: 'Embodied Carbon & Environmental Product Declaration',
    acronym: 'EPD',
    category: 'codes-quality',
    phases: ['SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Total greenhouse gas emissions generated from extracting, manufacturing, transporting, and installing building materials (especially concrete, structural steel, aluminum, and insulation), documented via standardized EPDs.',
    inPractice:
      'Many public agencies (Buy Clean laws) and corporate Owners now require Type III EPDs in Division 03, 05, and 07 submittals to meet carbon limits.',
    relatedRoles: ['DA', 'PA', 'SPEC', 'ENG', 'GC'],
  },
  {
    id: 'green-certifications',
    term: 'LEED, WELL & Passive House Certifications',
    acronym: 'LEED / WELL',
    category: 'codes-quality',
    phases: ['PD', 'SD', 'DD', 'CD', 'CA', 'OP'],
    plainDefinition:
      'Third-party sustainability, occupant health, and ultra-low-energy building rating systems verifying design decisions, construction waste/material tracking, indoor air quality, and energy performance.',
    inPractice:
      'Require clear submittal documentation rules in Division 01 81 13 so contractors collect VOC certificates, recycled content data, and waste tickets during construction instead of retroactively.',
    relatedRoles: ['OWN', 'PM', 'PA', 'SPEC', 'GC', 'CxA/FM'],
  },
  {
    id: 'digital-twin',
    term: 'Operational Digital Twin',
    category: 'bim-vdc',
    phases: ['CA', 'OP'],
    plainDefinition:
      'Live virtual model of a completed building combining as-built BIM geometry, COBie asset records, and real-time Building Management System (BMS) sensor telemetry (temperature, energy, occupancy).',
    inPractice:
      'Used on large campuses, airports, and hospitals to spot HVAC drift, plan preventative maintenance, and simulate future renovations.',
    relatedRoles: ['BIM', 'CxA/FM', 'OWN'],
    relatedWorkflowId: 'bim-handover',
  },
  {
    id: 'poe',
    term: 'Post-Occupancy Evaluation',
    acronym: 'POE',
    category: 'closeout-ops',
    phases: ['OP'],
    plainDefinition:
      'Structured review conducted 6 to 12 months after move-in measuring actual energy use, thermal/acoustic comfort, maintenance pain points, and how occupants actually use the spaces.',
    inPractice:
      'Closes the feedback loop for both the Owner and the architecture firm so lessons learned improve the next building.',
    relatedRoles: ['DA', 'PM', 'CxA/FM', 'OWN'],
  },
  {
    id: 'closeout-package',
    term: 'Closeout Submittal Package',
    category: 'closeout-ops',
    phases: ['CA', 'OP'],
    plainDefinition:
      'Complete turnover binder/portal compiled by the Contractor before Final Payment: warranties, O&M manuals, TAB reports, as-built drawings, attic stock receipts, training logs, and final lien releases.',
    inPractice:
      'Start auditing closeout submittals at 75% construction completion so missing manufacturer warranties never delay Final Completion.',
    relatedRoles: ['GC', 'CA', 'CxA/FM', 'OWN'],
    relatedWorkflowId: 'substantial-completion',
  },
  {
    id: 'design-assist',
    term: 'Design-Assist Trade Partnering',
    category: 'contracts-delivery',
    phases: ['SD', 'DD', 'CD'],
    plainDefinition:
      'Early engagement of key specialty subcontractors (curtain wall, structural steel, mechanical, electrical) during DD/CD to refine constructability, pricing, and fabrication details before final bidding.',
    inPractice:
      'Cuts RFIs and schedule surprises on complex facades and hospital MEP systems while keeping the Architect and Engineer of Record responsible for overall design coordination.',
    relatedRoles: ['OWN', 'GC', 'PA', 'ENG', 'PM'],
  },
  {
    id: 'mep-signoff',
    term: 'Multi-Trade MEP Coordination Sign-Off',
    category: 'bim-vdc',
    phases: ['CA'],
    plainDefinition:
      'Formal zone-by-zone release signed by Mechanical, Electrical, Plumbing, Fire Protection, and Framing foremen confirming their LOD 400 fabrication models are clash-free before fabricating ducts or piping.',
    inPractice:
      'Prevents costly field rework and sequence fights in tight ceiling plenums above corridors and surgical suites.',
    relatedRoles: ['GC', 'BIM', 'ENG'],
    relatedWorkflowId: 'bim-clash-coordination',
  },
  {
    id: 'submittal-schedule',
    term: 'Contractor Submittal Schedule',
    category: 'ca-changes',
    phases: ['BN', 'CA'],
    plainDefinition:
      'Time-phased submission calendar prepared by the GC at the start of construction sequencing every required submittal in line with procurement lead times and the CPM schedule.',
    inPractice:
      'Required under AIA A201 §3.10.2 so the architecture and engineering teams can staff review peaks instead of getting hit with 80 unscheduled submittals in one Friday afternoon dump.',
    relatedRoles: ['GC', 'CA', 'PM', 'ENG'],
    relatedWorkflowId: 'submittal-review',
  },
  {
    id: 'noa',
    term: 'Notice of Award',
    acronym: 'NOA',
    category: 'bidding-cost',
    phases: ['BN'],
    plainDefinition:
      'Formal written letter from the Owner notifying the selected Contractor that their bid or GMP proposal has been accepted, triggering contract execution, bonds, and insurance submission.',
    inPractice:
      'Issued prior to Notice to Proceed; gives the GC legal footing to submit bonds, COIs, and early long-lead pricing confirmations.',
    relatedRoles: ['OWN', 'GC', 'PM'],
    relatedWorkflowId: 'bidding-buyout',
  },

  // 10. DRAWING & SHEET LITERACY
  {
    id: 'title-block',
    term: 'Title Block',
    category: 'design-docs',
    phases: ['SD', 'DD', 'CD', 'BN', 'CA'],
    plainDefinition:
      'Standardized border block on the right or bottom edge of every drawing sheet showing project name, sheet number, sheet title, design firm stamp, issue date, scale, and revision delta history.',
    inPractice:
      'Always read the Title Block first to confirm you are looking at the current Issued for Construction (IFC) or latest Addendum sheet rather than an outdated permit set.',
    relatedRoles: ['JC', 'PA', 'DC', 'CA'],
    relatedWorkflowId: 'drawing-sheet-literacy',
  },
  {
    id: 'discipline-sheet-prefixes',
    term: 'Discipline Sheet Prefixes (NCS)',
    acronym: 'G / C / L / A / I / S / M / E / P / FP',
    category: 'design-docs',
    phases: ['SD', 'DD', 'CD', 'BN', 'CA'],
    plainDefinition:
      'Standard letter codes from the U.S. National CAD Standard that organize construction drawings by trade: G (General/Code), C (Civil), L (Landscape), A (Architectural), I (Interiors), S (Structural), M (Mechanical), E (Electrical), P (Plumbing), and FP (Fire Protection).',
    inPractice:
      'Pair the prefix with the first digit to find any view fast: 0xx = General/Code, 1xx = Plans, 2xx = Elevations, 3xx = Sections, 4xx = Enlarged Plans, 5xx = Details, 6xx = Schedules.',
    relatedRoles: ['JC', 'PA', 'BIM', 'ID', 'SPEC-C'],
    relatedWorkflowId: 'drawing-sheet-literacy',
  },
  {
    id: 'structural-gridlines',
    term: 'Structural Gridlines (Column Grid)',
    category: 'design-docs',
    phases: ['SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Numbered and lettered reference axes (such as Grids 1 through 12 horizontally and A through H vertically) locating primary building columns and shear walls across every discipline sheet.',
    inPractice:
      'When writing RFIs or Field Observation Reports, cite exact grid intersections (for example, "Grid C-4, Level 3") so every engineer and trade foreman finds the spot in seconds.',
    relatedRoles: ['JC', 'PA', 'ENG', 'CA', 'GC'],
    relatedWorkflowId: 'drawing-sheet-literacy',
  },
  {
    id: 'detail-callout-bubble',
    term: 'Section & Detail Callout Bubble',
    category: 'design-docs',
    phases: ['DD', 'CD', 'CA'],
    plainDefinition:
      'Circular graphic symbol pointing to a building cut or enlarged assembly, displaying the detail number in the top half and the target sheet number in the bottom half (e.g., 4 / A502).',
    inPractice:
      'Broken callout references are one of the fastest ways to trigger field RFIs; always audit detail bubbles during 90% CD QA/QC.',
    relatedRoles: ['JC', 'PA', 'CA', 'GC'],
    relatedWorkflowId: 'drawing-sheet-literacy',
  },
  {
    id: 'revision-cloud-delta',
    term: 'Revision Cloud & Delta',
    category: 'design-docs',
    phases: ['CD', 'BN', 'CA'],
    plainDefinition:
      'Scalloped line drawn around a modified area of a sheet paired with a numbered triangle (Delta) matching a dated description in the Title Block revision table.',
    inPractice:
      'Every post-issue change in an Addendum, Permit Revision, ASI, or Bulletin must be clouded with its delta number so estimators and field trades see exactly what changed.',
    relatedRoles: ['JC', 'PA', 'DC', 'CA'],
    relatedWorkflowId: 'drawing-sheet-literacy',
  },
  {
    id: 'match-line',
    term: 'Match Line',
    category: 'design-docs',
    phases: ['DD', 'CD', 'CA'],
    plainDefinition:
      'Heavy dashed line dividing an oversized floor plate or site plan across multiple drawing sheets (such as Sector A on A101A and Sector B on A101B) so drawings remain legible at architectural scale.',
    inPractice:
      'Match lines should sit along clean structural gridlines or expansion joints and include an explicit note pointing to the adjacent sheet.',
    relatedRoles: ['JC', 'PA', 'BIM'],
    relatedWorkflowId: 'drawing-sheet-literacy',
  },
  {
    id: 'graphic-scale-nts',
    term: 'Graphic Scale & Not to Scale (NTS)',
    acronym: 'NTS',
    category: 'design-docs',
    phases: ['SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'A graphic bar that scales proportionally even when a PDF is printed at half size, contrasted with NTS (Not to Scale) used on riser diagrams, schematics, and control diagrams where proportions are conceptual.',
    inPractice:
      'Never measure a printed or PDF drawing with a physical scale ruler to lay out construction work; rely strictly on written dimension strings or confirmed model coordinates.',
    relatedRoles: ['JC', 'PA', 'CA', 'GC'],
    relatedWorkflowId: 'drawing-sheet-literacy',
  },
  {
    id: 'keynote-legend',
    term: 'Keynotes & Drawing Legend',
    category: 'design-docs',
    phases: ['DD', 'CD', 'CA'],
    plainDefinition:
      'Short numeric or CSI-coded tags placed on drawings that point to a standardized note block on the sheet margin, paired with a Legend defining symbols, hatches, and line types.',
    inPractice:
      'Tying keynotes to CSI MasterFormat numbers (for example, 07 62 00.A1 for aluminum coping) keeps drawing notes synchronized directly with the Project Manual specifications.',
    relatedRoles: ['JC', 'PA', 'SPEC'],
    relatedWorkflowId: 'drawing-sheet-literacy',
  },

  // 11. PIM & DOCUMENT CONTROL
  {
    id: 'pim',
    term: 'Project Information Management',
    acronym: 'PIM',
    category: 'bim-vdc',
    phases: ['PD', 'SD', 'DD', 'CD', 'BN', 'CA', 'OP'],
    plainDefinition:
      'Structured discipline for organizing, routing, filing, and archiving all non-model project records including emails, transmittals, drawing issues, RFIs, submittals, field reports, and action items.',
    inPractice:
      'BIM manages the 3D geometry while PIM manages the contractual and communication trail that explains why decisions were made and proves when documents were delivered.',
    relatedRoles: ['DC', 'PM', 'CA', 'BIM'],
    relatedWorkflowId: 'pim-document-control',
  },
  {
    id: 'formal-transmittal',
    term: 'Formal Transmittal (AIA G810)',
    category: 'ca-changes',
    phases: ['SD', 'DD', 'CD', 'BN', 'CA', 'OP'],
    plainDefinition:
      'Numbered cover record accompanying any official external release of drawings, specifications, models, or samples, documenting sender, recipients, exact file revisions, date, and issue purpose.',
    inPractice:
      'Think of a transmittal as the verifiable shipping receipt of AECO practice; never release Permit, Bid, Addendum, or IFC sets via informal chat or unlogged email attachments.',
    relatedRoles: ['DC', 'PM', 'CA'],
    relatedWorkflowId: 'pim-document-control',
  },
  {
    id: 'project-email-filing',
    term: 'Project Email Filing & Correspondence Record',
    category: 'ca-changes',
    phases: ['PD', 'SD', 'DD', 'CD', 'BN', 'CA', 'OP'],
    plainDefinition:
      'Practice of filing project-related emails out of private employee inboxes into a shared, searchable project archive indexed by project number and topic.',
    inPractice:
      'Prevents loss of institutional memory when staff switch projects or leave the firm and makes Owner scope approvals easy to locate during audits or claims.',
    relatedRoles: ['DC', 'PM', 'CA', 'PIC'],
    relatedWorkflowId: 'pim-document-control',
  },
  {
    id: 'action-item-log',
    term: 'Action-Item Log',
    category: 'ca-changes',
    phases: ['PD', 'SD', 'DD', 'CD', 'BN', 'CA'],
    plainDefinition:
      'Central tracker capturing open commitments from design meetings and OAC calls, assigning each task one responsible owner, a firm due date, and a documented closure note.',
    inPractice:
      'Prevents critical decisions (such as utility approvals or Owner finish sign-offs) from drifting across three weeks of meeting minutes without anyone executing them.',
    relatedRoles: ['DC', 'PM', 'CA', 'OWN'],
    relatedWorkflowId: 'pim-document-control',
  },
  {
    id: 'drawing-issue-register',
    term: 'Master Drawing Issue Register',
    category: 'design-docs',
    phases: ['SD', 'DD', 'CD', 'BN', 'CA'],
    plainDefinition:
      'Matrix tracking every drawing sheet row against every formal issuance column (DD, Permit, Bid, Addenda, IFC, ASIs) with exact dates and revision deltas.',
    inPractice:
      'Allows any PM, CA, or Estimator to prove in seconds which revision of Sheet A402 was current on bid day versus during construction.',
    relatedRoles: ['DC', 'JC', 'PA', 'CA'],
    relatedWorkflowId: 'pim-document-control',
  },
  {
    id: 'record-retention-legal-hold',
    term: 'Record Retention, Statute of Repose & Legal Hold',
    category: 'contracts-delivery',
    phases: ['OP'],
    plainDefinition:
      'Firm policy governing how long read-only project archives must be preserved to cover state Statutes of Repose (commonly 7 to 12 years after Substantial Completion), plus an immediate freeze (Legal Hold) on deletion whenever a dispute or claim notice arrives.',
    inPractice:
      'Deleting project emails or old cloud folders before the Statute of Repose expires can cripple a firm’s E&O defense years after occupancy.',
    relatedRoles: ['DC', 'PIC', 'PM'],
    relatedWorkflowId: 'pim-document-control',
  },

  // 12. ADDITIONAL ROLES & SPECIALTY CONSULTANTS
  {
    id: 'interior-architecture-millwork',
    term: 'Interior Architecture & AWI Millwork Standards',
    acronym: 'AWI',
    category: 'design-docs',
    phases: ['DD', 'CD', 'CA'],
    plainDefinition:
      'Technical detailing of interior finishes, ceilings, and custom architectural woodwork graded under Architectural Woodwork Institute (AWI) tiers: Economy, Custom, and Premium.',
    inPractice:
      'Specifying Premium Grade wood veneer for hidden back-of-house breakrooms wastes budget, while forgetting concealed wall blocking behind heavy stone counters causes field rework.',
    relatedRoles: ['ID', 'PA', 'SPEC', 'GC'],
  },
  {
    id: 'cost-estimator-precon',
    term: 'Cost Estimator / Preconstruction Estimator',
    category: 'bidding-cost',
    phases: ['PD', 'SD', 'DD', 'CD', 'BN', 'CA'],
    plainDefinition:
      'Specialist who performs material and labor quantity takeoffs from drawings and BIM models to prepare independent UniFormat/MasterFormat cost estimates, bid leveling sheets, and Change Order audits.',
    inPractice:
      'Running an independent third-party estimate alongside the CMAR’s estimate at SD and DD uncovers hidden market escalation or inflated trade pricing early.',
    relatedRoles: ['EST', 'PM', 'OWN', 'GC'],
    relatedWorkflowId: 'design-freeze-ve',
  },
  {
    id: 'building-envelope-consultant',
    term: 'Building Envelope Consultant',
    category: 'codes-quality',
    phases: ['SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Specialty consultant focusing exclusively on exterior waterproofing, roofs, curtain walls, thermal breaks, air/vapor barriers, hygrothermal modeling, and ASTM/AAMA field water testing.',
    inPractice:
      'Water intrusion is the leading source of AECO construction claims; bringing an envelope specialist in during DD prevents leaky parapet, plaza-deck, and window-head details.',
    relatedRoles: ['SPEC-C', 'PA', 'CA', 'CxA/FM'],
    relatedWorkflowId: 'mockups-qa-testing',
  },
  {
    id: 'vertical-transportation-consultant',
    term: 'Vertical Transportation Consultant',
    category: 'design-docs',
    phases: ['PD', 'SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Specialist who sizes elevator banks, escalators, and dumbwaiters through traffic-wait simulations and specifies pit depths, hoistway clearances, traction/MRL equipment, and cab finishes.',
    inPractice:
      'Elevator shaft sizes and pit depths lock structural core geometry early in SD/DD and are nearly impossible to change once concrete core walls are poured.',
    relatedRoles: ['SPEC-C', 'PA', 'ENG', 'PM'],
  },
  {
    id: 'code-fire-protection-engineer',
    term: 'Code & Fire Protection Engineer',
    acronym: 'FPE',
    category: 'codes-quality',
    phases: ['PD', 'SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Licensed specialist who analyzes complex IBC/NFPA life-safety issues including high-rise egress, atrium smoke-control CFD modeling, hazardous occupancy separation, and performance-based code equivalencies.',
    inPractice:
      'Engaged early on hospitals, airports, labs, and tall buildings to secure AHJ approval for alternate means and methods before Construction Documents begin.',
    relatedRoles: ['SPEC-C', 'PA', 'ENG'],
    relatedWorkflowId: 'ahj-permitting',
  },
  {
    id: 'acoustical-lighting-consultants',
    term: 'Acoustical & Architectural Lighting Consultants',
    category: 'design-docs',
    phases: ['SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Specialty designers managing room sound isolation, vibration control, and mechanical noise criteria (Acoustics), alongside daylight modeling, fixture schedules, photometry, and control scenes (Lighting).',
    inPractice:
      'Their specifications must integrate tightly with Architectural RCPs, Electrical dimming panels, and Mechanical duct silencers before 50% CD.',
    relatedRoles: ['SPEC-C', 'ID', 'DA', 'ENG'],
  },
  {
    id: 'medical-lab-equipment-planner',
    term: 'Medical & Laboratory Equipment Planner',
    category: 'design-docs',
    phases: ['PD', 'SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Specialist who inventories clinical or research equipment (MRI magnets, fume hoods, autoclaves, biosafety cabinets), produces room-by-room cut-sheet books, and defines exact structural, shielding, power, and med-gas rough-ins.',
    inPractice:
      'Locks down OFCI vs. CFCI responsibility early so heavy imaging equipment fits through delivery paths and floor slabs carry required vibration isolation.',
    relatedRoles: ['SPEC-C', 'ID', 'PA', 'ENG', 'OWN'],
  },
  {
    id: 'five-foot-utility-demarcation',
    term: 'Five-Foot Site Utility Demarcation',
    category: 'design-docs',
    phases: ['DD', 'CD', 'BN'],
    plainDefinition:
      'Standard AECO scope boundary where the Plumbing Engineer designs water, sanitary, and storm piping inside the building to 5 feet outside the foundation wall, and the Civil Engineer connects from 5 feet outward to municipal mains.',
    inPractice:
      'Always verify matching pipe sizes, materials, and invert elevations at the 5-foot line during CD QA/QC so neither trade drops the connection during bidding.',
    relatedRoles: ['SPEC-C', 'ENG', 'PA', 'GC'],
  },

  // 13. RENOVATION & OCCUPIED-CAMPUS CONSTRUCTION
  {
    id: 'phase-1-2-esa',
    term: 'Phase I & Phase II Environmental Site Assessment',
    acronym: 'ESA',
    category: 'codes-quality',
    phases: ['PD', 'SD'],
    plainDefinition:
      'Two-step environmental due diligence: Phase I reviews historical records and inspects the site for Recognized Environmental Conditions (RECs); Phase II performs physical soil, groundwater, or building-material lab sampling when contamination is suspected.',
    inPractice:
      'Commissioned by the Owner during Pre-Design to avoid unexpected contaminated-soil disposal bills or lender holdbacks once excavation begins.',
    relatedRoles: ['OWN', 'PM', 'SPEC-C', 'GC'],
    relatedWorkflowId: 'renovation-occupied-phasing',
  },
  {
    id: 'hazmat-abatement',
    term: 'Hazardous Material Abatement & Air Clearance',
    category: 'codes-quality',
    phases: ['PD', 'CD', 'CA'],
    plainDefinition:
      'Licensed removal or encapsulation of asbestos-containing materials (ACM), lead-based paint, PCBs, or universal waste inside existing structures, verified by an independent industrial hygienist air-clearance test.',
    inPractice:
      'Usually contracted directly by the Owner ahead of general demolition; GC crews cannot enter abated zones without signed third-party clearance certificates.',
    relatedRoles: ['OWN', 'GC', 'CA'],
    relatedWorkflowId: 'renovation-occupied-phasing',
  },
  {
    id: 'icra',
    term: 'Infection Control Risk Assessment',
    acronym: 'ICRA',
    category: 'codes-quality',
    phases: ['DD', 'CD', 'CA'],
    plainDefinition:
      'Healthcare risk protocol (ASHE ICRA 2.0) classifying renovation zones by dust generation and adjacent patient vulnerability to dictate containment barriers, HEPA negative-air pressure, anterooms, and cleaning rules.',
    inPractice:
      'Class III and IV hospital renovations require full-height hard barriers and continuous digital negative-pressure monitoring signed off daily by Infection Control.',
    relatedRoles: ['CA', 'GC', 'OWN', 'CxA/FM'],
    relatedWorkflowId: 'renovation-occupied-phasing',
  },
  {
    id: 'utility-shutdown-mop',
    term: 'Utility Shutdown Request & Method of Procedure',
    acronym: 'MOP',
    category: 'ca-changes',
    phases: ['CA'],
    plainDefinition:
      'Formal advance permit (typically 10 to 14 days ahead) and step-by-step operational script detailing valve/breaker isolation, temporary backup systems, test checks, and rollback steps before interrupting live campus utilities.',
    inPractice:
      'Mandatory on active hospitals, data centers, airports, and university campuses to prevent accidental outages in occupied wings.',
    relatedRoles: ['GC', 'CA', 'CxA/FM', 'OWN'],
    relatedWorkflowId: 'renovation-occupied-phasing',
  },
  {
    id: 'phased-occupancy-swing-space',
    term: 'Phased Occupancy & Swing Space',
    category: 'schedule-finance',
    phases: ['PD', 'DD', 'CD', 'CA', 'OP'],
    plainDefinition:
      'Renovation sequencing strategy where temporary holding quarters (Swing Space) house displaced departments while one wing is renovated, inspected for TCO, and reoccupied before the next wing starts.',
    inPractice:
      'Requires explicit life-safety egress separation, temporary fire-alarm zoning, and staggered warranty start dates for each completed phase.',
    relatedRoles: ['PM', 'PA', 'CA', 'GC', 'OWN'],
    relatedWorkflowId: 'renovation-occupied-phasing',
  },
  {
    id: 'existing-conditions-verification',
    term: 'Existing Conditions Verification & GPR Scanning',
    acronym: 'GPR',
    category: 'design-docs',
    phases: ['PD', 'DD', 'CA'],
    plainDefinition:
      'Field confirmation of hidden structure and utilities in existing buildings using LiDAR laser scans, selective drywall probes, and Ground Penetrating Radar (GPR) / X-ray before coring concrete slabs.',
    inPractice:
      'Legacy blueprints from decades ago are rarely exact; scanning concrete slabs prevents slicing live electrical conduits or post-tensioned structural tendons.',
    relatedRoles: ['PA', 'BIM', 'ENG', 'GC'],
    relatedWorkflowId: 'renovation-occupied-phasing',
  },

  // 14. PUBLIC VS. PRIVATE PROJECT RULES
  {
    id: 'prevailing-wage-davis-bacon',
    term: 'Prevailing Wage & Davis-Bacon Act',
    category: 'contracts-delivery',
    phases: ['BN', 'CA'],
    plainDefinition:
      'Federal (Davis-Bacon) and state labor laws requiring contractors on publicly funded projects to pay trade workers no less than locally determined hourly base wages plus fringe benefits by craft classification.',
    inPractice:
      'Significantly impacts labor estimates compared to private commercial work; non-compliance can freeze progress payments and trigger statutory back-wage penalties.',
    relatedRoles: ['OWN', 'GC', 'EST', 'CA'],
    relatedWorkflowId: 'public-compliance-claims',
  },
  {
    id: 'certified-payroll',
    term: 'Certified Payroll (WH-347)',
    acronym: 'WH-347',
    category: 'schedule-finance',
    phases: ['CA'],
    plainDefinition:
      'Weekly sworn payroll report submitted by the General Contractor and every tier of subcontractor on prevailing-wage jobs listing worker classifications, hours worked, wage rates, and fringe contributions.',
    inPractice:
      'Public Owners routinely withhold monthly Pay Applications until every active subcontractor’s weekly Certified Payrolls are submitted and verified.',
    relatedRoles: ['GC', 'OWN', 'CA'],
    relatedWorkflowId: 'public-compliance-claims',
  },
  {
    id: 'mwbe-dbe-sbe',
    term: 'MWBE / DBE / SBE Participation Goals',
    acronym: 'MWBE / DBE',
    category: 'bidding-cost',
    phases: ['PD', 'BN', 'CA'],
    plainDefinition:
      'Contractual procurement targets on public and institutional projects requiring documented good-faith outreach and spend with certified Minority-, Women-, Disadvantaged-, or Small-Business Enterprises.',
    inPractice:
      'Applies to both design sub-consultant teams (during RFQ/RFP pursuits) and construction trade buyouts, audited monthly alongside pay applications.',
    relatedRoles: ['OWN', 'PIC', 'PM', 'GC'],
    relatedWorkflowId: 'public-compliance-claims',
  },
  {
    id: 'public-open-bid-or-equal',
    term: 'Public Open-Bid & "Or Equal" Statutes',
    category: 'bidding-cost',
    phases: ['CD', 'BN'],
    plainDefinition:
      'Public procurement laws prohibiting restrictive single-manufacturer specifications unless formally justified, requiring at least three competing brands or performance criteria plus "or approved equal" substitution language.',
    inPractice:
      'Spec Writers on public schools, civic buildings, and transit work must avoid proprietary sole-source callouts or risk bidder protests that delay award.',
    relatedRoles: ['SPEC', 'PM', 'OWN', 'CA'],
    relatedWorkflowId: 'public-compliance-claims',
  },
  {
    id: 'buy-america-baba',
    term: 'Build America, Buy America Act',
    acronym: 'BABA',
    category: 'contracts-delivery',
    phases: ['CD', 'BN', 'CA'],
    plainDefinition:
      'Federal domestic-sourcing mandate requiring iron, steel, manufactured products, and construction materials on federally funded infrastructure and building grants to be produced in the United States unless a formal federal waiver is granted.',
    inPractice:
      'Requires domestic mill certificates and manufacturer compliance letters inside CA submittals; discovering non-compliant imported steel or switchgear after delivery halts federal reimbursement.',
    relatedRoles: ['SPEC', 'GC', 'CA', 'OWN'],
    relatedWorkflowId: 'public-compliance-claims',
  },
  {
    id: 'lender-draw-inspection',
    term: 'Construction Lender Draw Inspection',
    category: 'schedule-finance',
    phases: ['CA'],
    plainDefinition:
      'Monthly independent site audit conducted by a bank’s third-party engineering monitor on privately financed developments to verify completed work, stored materials, budget-to-complete, and lien waivers before releasing loan funds.',
    inPractice:
      'Even after the Architect certifies AIA G702/G703, the Lender’s Draw Inspector often walks the jobsite independently and can reduce a draw if schedule slippage or cost-to-complete imbalance appears.',
    relatedRoles: ['OWN', 'CA', 'GC', 'PM'],
    relatedWorkflowId: 'public-compliance-claims',
  },

  // 15. FIRM BUSINESS BASICS & CONSTRUCTION CLAIMS
  {
    id: 'utilization-rate',
    term: 'Utilization Rate (Chargeability)',
    category: 'schedule-finance',
    phases: ['PD', 'SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Architecture and engineering firm metric equal to billable project hours divided by total available paid hours over a period.',
    inPractice:
      'Production designers and job captains often target 75% to 85% utilization, while PMs and Principals run lower due to proposals, client management, and studio administration.',
    relatedRoles: ['PM', 'PIC'],
  },
  {
    id: 'net-multiplier',
    term: 'Net Multiplier',
    category: 'schedule-finance',
    phases: ['PD', 'SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Core design-firm profitability ratio equal to Net Operating Revenue (total fee minus pass-through consultant fees and reimbursables) divided by Direct Project Labor Cost.',
    inPractice:
      'Most healthy architecture firms need a firm-wide net multiplier around 2.8 to 3.2 to cover studio overhead (rent, software, insurance, benefits) and still earn a sustainable profit margin.',
    relatedRoles: ['PM', 'PIC'],
  },
  {
    id: 'earned-value-fee-burn',
    term: 'Earned Value vs. Fee Burn',
    acronym: 'EV',
    category: 'schedule-finance',
    phases: ['SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'Project financial comparison measuring Earned Value (estimated physical percent of phase deliverables complete multiplied by phase fee) against Fee Burn (actual labor dollars spent to date).',
    inPractice:
      'A phase that is 70% spent in labor but only 45% drawn is bleeding fee; checking Earned Value biweekly catches scope creep before it turns into a write-off.',
    relatedRoles: ['PM', 'PIC', 'PA'],
  },
  {
    id: 'wip-write-offs',
    term: 'Work-in-Progress (WIP) & Write-Offs',
    acronym: 'WIP',
    category: 'schedule-finance',
    phases: ['SD', 'DD', 'CD', 'CA'],
    plainDefinition:
      'WIP is the dollar value of staff hours logged to a project that have not yet been invoiced; a Write-Off occurs when logged hours exceed the fixed fee cap and must be removed from unbilled revenue.',
    inPractice:
      'Large sudden write-offs at the end of CDs distort firm cash flow; PMs audit WIP monthly to convert legitimate extra work into approved Additional Services early.',
    relatedRoles: ['PM', 'PIC'],
  },
  {
    id: 'constructive-change',
    term: 'Constructive Change',
    category: 'ca-changes',
    phases: ['CA'],
    plainDefinition:
      'Informal act, RFI answer, defective specification, or over-strict inspection by the Owner or design team that compels the Contractor to perform work beyond the Contract Documents without issuing a formal Change Order.',
    inPractice:
      'Classic example: marking up a shop drawing to upgrade a material quality beyond what was specified, or issuing an ASI that actually adds scope and cost.',
    relatedRoles: ['CA', 'PM', 'GC', 'OWN'],
    relatedWorkflowId: 'public-compliance-claims',
  },
  {
    id: 'directed-constructive-acceleration',
    term: 'Directed vs. Constructive Acceleration',
    category: 'schedule-finance',
    phases: ['CA'],
    plainDefinition:
      'Directed Acceleration is an explicit Owner order to finish earlier (paying overtime/extra crews via Change Order). Constructive Acceleration occurs when the Contractor earns an excusable delay extension, the Owner refuses to extend the finish date, and the Contractor must spend overtime to avoid Liquidated Damages.',
    inPractice:
      'Reviewing Time Impact Analyses promptly prevents a disputed schedule delay from turning into an expensive Constructive Acceleration claim.',
    relatedRoles: ['CA', 'OWN', 'GC', 'PM'],
    relatedWorkflowId: 'public-compliance-claims',
  },
  {
    id: 'concurrent-delay',
    term: 'Concurrent Delay',
    category: 'schedule-finance',
    phases: ['CA'],
    plainDefinition:
      'Situation where two independent critical-path delays occur during the same time window, one caused by the Owner/design team and one caused by the Contractor.',
    inPractice:
      'Under most construction contracts, Concurrent Delay grants the Contractor an excusable, non-compensable time extension (relief from Liquidated Damages, but zero Extended General Conditions money).',
    relatedRoles: ['CA', 'GC', 'OWN', 'EST'],
    relatedWorkflowId: 'public-compliance-claims',
  },
  {
    id: 'extended-general-conditions',
    term: 'Extended General Conditions',
    category: 'schedule-finance',
    phases: ['CA'],
    plainDefinition:
      'Time-related jobsite overhead costs (superintendent and PM salaries, site trailer rent, temporary power, fencing, insurance) claimed by a Contractor when a compensable Owner delay extends the overall project duration.',
    inPractice:
      'Must be audited against actual daily time-dependent costs rather than fixed one-time mobilization fees or percentage markups.',
    relatedRoles: ['EST', 'CA', 'GC', 'OWN'],
    relatedWorkflowId: 'public-compliance-claims',
  },
];

