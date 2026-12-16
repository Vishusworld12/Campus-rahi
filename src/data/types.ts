export type InstitutionType = "Private University" | "Private College" | "Deemed University";

export type Stream =
  | "engineering"
  | "management"
  | "medical"
  | "nursing"
  | "pharmacy"
  | "law"
  | "agriculture"
  | "science"
  | "arts"
  | "commerce"
  | "computer-applications"
  | "design"
  | "education"
  | "architecture"
  | "hotel-management"
  | "diploma";

export type SourceTag = "official" | "aggregator";

export type ProgrammeLevel = "UG" | "PG" | "Diploma" | "Integrated" | "PhD" | "Certificate";

export interface Stat {
  label: string;
  value: string;
  source: SourceTag;
  note?: string;
}

export interface Branch {
  slug: string;
  name: string;
  note?: string;
}

/** One academic programme as offered by ONE institution (fees/branches differ per institution). */
export interface Programme {
  slug: string;
  name: string;
  level: ProgrammeLevel;
  stream: Stream;
  school?: string; // academic school/department as officially named
  duration?: string;
  semesters?: number;
  mode?: string; // e.g. "Full-time on campus"
  eligibility?: string;
  entrance?: string;
  intake?: string; // approved intake/seats where published
  annualFee?: string;
  totalFee?: string;
  feeSource?: SourceTag;
  feeNote?: string;
  branches: Branch[]; // ONLY branches this institution officially lists
  careers?: string[];
  lateralEntry?: boolean;
  note?: string;
  sourceUrl?: string;
}

/**
 * A campus photograph we are actually allowed to publish.
 *
 * Three sources qualify: (a) imagery the institution has authorised us to use,
 * (b) imagery under a free licence (CC0 / CC BY / CC BY-SA) whose licence we
 * have read on the hosting page, or (c) imagery published by the institution on
 * its own official website, credited and linked back to that institution, and
 * taken down on request. Copyright in (c) stays with the institution. `credit` is rendered on the image wherever the
 * licence asks for attribution, and `licence`/`sourcePage` record the proof.
 * Photographs are never substituted from another institution.
 */
/**
 * Where on the college page a photograph belongs.
 *
 * The page has six places that can carry imagery; a photograph is tagged with
 * the one it actually depicts, so a hostel room never ends up captioned as a
 * laboratory. Anything untagged is treated as "campus".
 */
export type PhotoSlot =
  | "campus"
  | "academics"
  | "student-life"
  | "facilities"
  | "hostel"
  | "campus-life";

export interface CollegePhoto {
  /** Local path under /public — we archive a copy rather than hotlinking. */
  src: string;
  /** Describes what is actually in the frame, qualifiers included. */
  alt: string;
  /** Visible attribution line, e.g. "Ravi Dwivedi / CC BY-SA 4.0". */
  credit?: string;
  /** Link behind the credit — the licence page or the file page. */
  creditUrl?: string;
  licence:
    | "CC0"
    | "CC BY 2.0"
    | "CC BY 4.0"
    | "CC BY-SA 2.0"
    | "CC BY-SA 3.0"
    | "CC BY-SA 4.0"
    | "Public domain"
    | "Institution-authorised"
    /** Published from the institutions own website; copyright remains theirs. */
    | "Institution website";
  /** The page the licence was read from. */
  sourcePage: string;
  /** Which part of the college page this illustrates. Defaults to "campus". */
  slot?: PhotoSlot;
  /** Short label shown under the image, e.g. "Hostel room". */
  caption?: string;
}

export interface College {
  slug: string;
  name: string;
  shortName: string;
  city: string;
  district: string;
  type: InstitutionType;
  kind: "university" | "institute" | "college";
  /** Private ownership as verified (trust/society/company). */
  ownership?: string;
  affiliation?: string; // for private colleges affiliated to a university
  established?: string;
  establishedNote?: string;
  overview: string;
  approvals: string[];
  approvalsNote?: string;
  naac?: string;
  nirf?: string;
  website: string;
  galleryUrl?: string;
  /** Published only where the licence or an authorisation has been verified. */
  photo?: CollegePhoto;
  /**
   * Further photographs of this same institution, each tagged with the section
   * it belongs to. Same licence rules as `photo` — no stock, no AI, and never
   * an image of a different campus.
   */
  gallery?: CollegePhoto[];
  socials: Partial<Record<"instagram" | "facebook" | "linkedin" | "youtube" | "x", string>>;
  streams: Stream[];
  feesNote?: string;
  placements: {
    stats: Stat[];
    recruiters: string[];
    note?: string;
  };
  hostel: { available: boolean; detail?: string; fees?: string };
  facilities: string[];
  campusLife?: string[];
  admissionProcess?: string[];
  scholarships?: string[];
  featured?: boolean; // paid/partner promoted placement — always labelled in the UI
  lastVerified: string;
  dataGaps?: string[];
  /** Completeness/verification report, shown honestly in the UI. */
  verification?: {
    identity: boolean;
    privateOwnership: boolean;
    programmesComplete: boolean; // all official programmes researched & published
    feesVerified: "full" | "partial" | "none";
    placementsVerified: "full" | "partial" | "none";
    photosAuthorised: boolean;
  };
}
