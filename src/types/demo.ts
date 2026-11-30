export type DemoRole = 'public' | 'staff' | 'manager';

export type EnquiryStatus =
  | 'New'
  | 'In Review'
  | 'Awaiting Information'
  | 'Quote Drafted'
  | 'Awaiting Approval'
  | 'Quote Approved'
  | 'Quote Sent — Demo'
  | 'Customer Accepted — Demo'
  | 'Confirmed — Demo'
  | 'Completed — Demo'
  | 'Cancelled';

export type QuoteStatus =
  | 'Draft'
  | 'Manager Review'
  | 'Approved'
  | 'Rejected — Returned to Draft'
  | 'Sent (Simulation)'
  | 'Customer Accepted (Simulation)'
  | 'Confirmed Demo Order';

export type OrderPrepStatus =
  | 'Scheduled'
  | 'Prep Confirmed'
  | 'In Kitchen'
  | 'Ready for Dispatch / Collection'
  | 'Completed — Demo';

export type ServiceMethod =
  | 'Delivery'
  | 'Collection'
  | 'Corporate catering'
  | 'Morning tea'
  | 'Lunch'
  | 'Private function enquiry';

export type CateringCategory =
  | 'Morning Tea Savoury'
  | 'Morning Tea Sweet'
  | 'Assorted Wraps'
  | 'Assorted Sandwiches'
  | 'Grazing Platters'
  | 'Canapés'
  | 'Sliders'
  | 'Drinks'
  | 'Catering Accessories';

export type CafeMenuCategory =
  | 'Coffee & Seasonal Drinks'
  | 'Seasonal Specials'
  | 'Weekend Brunch'
  | 'Light Brekkie'
  | 'Sandwiches & Bagels'
  | 'Burgers & Wraps'
  | 'Sides';

export interface CafeMenuItem {
  id: string;
  name: string;
  category: CafeMenuCategory;
  priceAud: number;
  description: string;
  dietaryTags: string[];
  featured?: boolean;
  image?: string;
  priceSourceNote: string;
}

export interface CateringProduct {
  id: string;
  name: string;
  category: CateringCategory;
  unitPriceAud: number;
  unitLabel: string;
  minQuantity: number;
  multipleOf?: number;
  description: string;
  dietaryTags: string[];
  isVerifiedPrice: boolean;
  image?: string;
}

export interface SelectedMenuItem {
  productId: string;
  name: string;
  quantity: number;
  unitPriceAud: number;
  unitLabel: string;
  isVerifiedPrice: boolean;
}

export interface InternalNote {
  id: string;
  authorName: string;
  authorRole: 'staff' | 'manager' | 'system';
  createdAt: string;
  text: string;
}

export interface DemoUser {
  id: string;
  displayName: string;
  role: 'staff' | 'manager';
  title: string;
  email: string;
}

export interface DemoCustomer {
  id: string;
  name: string;
  company?: string;
  email: string;
  phone: string;
  totalDemoEnquiries: number;
  preferredService: string;
  dietaryNotes?: string;
  createdAt: string;
}

export interface PolicyEvaluation {
  isValidDate: boolean;
  isPastDate: boolean;
  isSameDay: boolean;
  isNextDayAfterCutoff: boolean;
  isWeekend: boolean;
  requiresManagerReview: boolean;
  notices: string[];
}

export interface CateringEnquiry {
  id: string;
  referenceId: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  company?: string;
  eventType: string;
  eventDate: string; // YYYY-MM-DD in Australia/Sydney
  serviceTime: string;
  guestCount: number;
  serviceMethods: ServiceMethod[];
  fulfilmentMode: 'Delivery' | 'Collection';
  deliveryAddress?: string;
  selectedItems: SelectedMenuItem[];
  dietaryPreferences: string[];
  allergiesAndInstructions: string;
  estimatedBudgetAud?: number;
  additionalNotes?: string;
  indicativeValueAud: number;
  status: EnquiryStatus;
  assignedStaffId?: string;
  assignedStaffName?: string;
  source: 'Website Form' | 'AI Concierge' | 'Direct Demo Seed';
  policyFlags: string[];
  internalNotes: InternalNote[];
  escalatedToManager: boolean;
  createdAt: string;
  lastActivityAt: string;
}

export interface QuoteLineItem {
  id: string;
  productId?: string;
  description: string;
  quantity: number;
  unitPriceAud: number;
  isVerifiedPrice: boolean;
}

export interface DemoQuotation {
  id: string;
  quoteNumber: string;
  enquiryId: string;
  enquiryRef: string;
  customerName: string;
  customerEmail: string;
  company?: string;
  eventDate: string;
  serviceTime: string;
  guestCount: number;
  fulfilmentMode: 'Delivery' | 'Collection';
  deliveryAddress?: string;
  lineItems: QuoteLineItem[];
  subtotalAud: number;
  deliveryChargeAud: number;
  deliveryChargeNote: string;
  includeIllustrativeGst: boolean;
  gstAmountAud: number;
  totalAud: number;
  specialInstructions: string;
  validUntilDate: string;
  status: QuoteStatus;
  preparedByName: string;
  approvedByName?: string;
  approvedAt?: string;
  rejectionReason?: string;
  sentSimulatedAt?: string;
  customerResponseNote?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DemoOrder {
  id: string;
  orderNumber: string;
  enquiryId: string;
  enquiryRef: string;
  quoteId: string;
  quoteNumber: string;
  customerName: string;
  company?: string;
  eventDate: string;
  serviceTime: string;
  guestCount: number;
  fulfilmentMode: 'Delivery' | 'Collection';
  deliveryAddress?: string;
  dietarySummary: string;
  totalAud: number;
  prepStatus: OrderPrepStatus;
  assignedStaffName: string;
  tasks: { id: string; label: string; completed: boolean }[];
  createdAt: string;
}

export interface FollowUpItem {
  id: string;
  enquiryId: string;
  enquiryRef: string;
  customerName: string;
  dueDate: string;
  note: string;
  assignedToName: string;
  completed: boolean;
  createdAt: string;
}

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  actorName: string;
  actorRole: DemoRole | 'system' | 'customer';
  action: string;
  entityType: 'enquiry' | 'quotation' | 'order' | 'policy' | 'followup';
  entityRef: string;
  summary: string;
}

export interface DemoNotification {
  id: string;
  type:
    | 'new_enquiry'
    | 'event_reminder'
    | 'awaiting_approval'
    | 'quote_approved'
    | 'customer_response'
    | 'overdue_followup'
    | 'operational_warning';
  title: string;
  message: string;
  entityRef: string;
  createdAt: string;
  read: boolean;
  simulatedChannel?: 'Email' | 'WhatsApp';
  simulatedPreviewRecipient?: string;
  simulatedPreviewBody?: string;
}

export interface PolicySettings {
  advanceNoticeDays: number; // default 1 per catering portal
  cutoffHourSydney: number; // default 14 (2:00 PM)
  weekendNoticeHours: number; // default 48 per downloadable menu
  flagWeekendDiscrepancy: boolean; // default true
  allowSameDayEnquirySubmission: boolean; // default true with manual contact warning
  illustrativeDeliveryFeeAud: number; // default 0 unless manager sets
  applyIllustrativeGst: boolean; // default false until confirmed by client
  gstRatePercent: number; // default 10
  requiresClientConfirmationNote: string;
}

export interface WalkthroughProgress {
  visitedHome: boolean;
  visitedCatering: boolean;
  askedConcierge: boolean;
  submittedEnquiry: boolean;
  reviewedInStaff: boolean;
  preparedQuote: boolean;
  switchedToManager: boolean;
  approvedQuote: boolean;
  simulatedAcceptance: boolean;
  reviewedAnalyticsAndNotifs: boolean;
}

export interface DemoState {
  enquiries: CateringEnquiry[];
  quotations: DemoQuotation[];
  orders: DemoOrder[];
  customers: DemoCustomer[];
  staffAccounts: DemoUser[];
  managerAccounts: DemoUser[];
  followUps: FollowUpItem[];
  activityLogs: ActivityLogEntry[];
  notifications: DemoNotification[];
  policySettings: PolicySettings;
  activeRole: DemoRole;
  activeUserId: string;
  walkthrough: WalkthroughProgress;
  nextRefSequence: number;
  lastUpdatedAt: string;
}
