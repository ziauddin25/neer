/**
 * Demo inquiries and visit requests.
 * Real mode: backed by DB via service adapters.
 */

export interface DemoInquiry {
  id: string;
  listingId?: string;
  requirementId?: string;
  name: string;
  phone: string; // demo only — never shown publicly
  message: string;
  status: "NEW" | "RESPONDED" | "CONTACT_SHARED" | "CLOSED" | "SPAM";
  direction: "sent" | "received";
  /** Authenticated sender, when the inquiry was posted while logged in. */
  userId?: string;
  isDemo: boolean;
  createdAt: string;
}

export interface DemoVisit {
  id: string;
  listingId: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  status: "REQUESTED" | "ACCEPTED" | "RESCHEDULED" | "COMPLETED" | "CANCELLED";
  /** Authenticated requester, when the visit was posted while logged in. */
  userId?: string;
  isDemo: boolean;
  createdAt: string;
}

export const MOCK_INQUIRIES: DemoInquiry[] = [
  {
    id: "inq-demo-001",
    listingId: "lst-demo-001",
    name: "Sample Tenant",
    phone: "01700000000",
    message: "Is the flat still available? Can I visit this weekend?",
    status: "NEW",
    direction: "received",
    isDemo: true,
    createdAt: "2026-12-22T10:00:00.000Z",
  },
  {
    id: "inq-demo-002",
    listingId: "lst-demo-004",
    name: "Sample Tenant",
    phone: "01700000001",
    message: "Interested in the 2BHK on Road 5. What is the deposit terms?",
    status: "RESPONDED",
    direction: "sent",
    isDemo: true,
    createdAt: "2026-12-20T15:30:00.000Z",
  },
];

export const MOCK_VISITS: DemoVisit[] = [
  {
    id: "vis-demo-001",
    listingId: "lst-demo-001",
    name: "Sample Tenant",
    phone: "01700000000",
    date: "2026-12-28",
    time: "11:00",
    status: "ACCEPTED",
    isDemo: true,
    createdAt: "2026-12-21T09:00:00.000Z",
  },
  {
    id: "vis-demo-002",
    listingId: "lst-demo-006",
    name: "Sample Tenant",
    phone: "01700000002",
    date: "2027-01-02",
    time: "16:00",
    status: "REQUESTED",
    isDemo: true,
    createdAt: "2026-12-23T12:00:00.000Z",
  },
];

/** Session store for demo-created records. */
export const USER_INQUIRIES: DemoInquiry[] = [];
export const USER_VISITS: DemoVisit[] = [];
