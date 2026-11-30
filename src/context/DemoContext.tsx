import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { buildSeedDemoState } from '../data/seedDemoData';
import {
  ActivityLogEntry,
  CateringEnquiry,
  DemoNotification,
  DemoOrder,
  DemoQuotation,
  DemoRole,
  DemoState,
  DemoUser,
  EnquiryStatus,
  OrderPrepStatus,
  PolicySettings,
  QuoteLineItem,
  SelectedMenuItem,
  ServiceMethod,
  WalkthroughProgress,
} from '../types/demo';
import {
  addDaysToDateStr,
  evaluateCateringPolicy,
  formatAud,
  generateDemoReference,
  getSydneyNow,
} from '../utils/policyAndFormat';

const STORAGE_KEY = 'ww_demo_state_v1';

export interface SubmitEnquiryInput {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  company?: string;
  eventType: string;
  eventDate: string;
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
  source: 'Website Form' | 'AI Concierge';
}

export interface CreateQuoteInput {
  enquiryId: string;
  lineItems: QuoteLineItem[];
  deliveryChargeAud: number;
  deliveryChargeNote: string;
  includeIllustrativeGst: boolean;
  specialInstructions: string;
  validDays?: number;
  submitForApproval?: boolean;
}

interface DemoContextValue {
  state: DemoState;
  activeUser: DemoUser | null;
  storageAvailable: boolean;
  switchDemoRole: (role: DemoRole, userId?: string) => void;
  submitEnquiry: (input: SubmitEnquiryInput) => CateringEnquiry;
  assignEnquiry: (enquiryId: string, staffId: string) => void;
  updateEnquiryStatus: (enquiryId: string, status: EnquiryStatus) => { ok: boolean; error?: string };
  addEnquiryNote: (enquiryId: string, text: string) => void;
  escalateToManager: (enquiryId: string, reason: string) => void;
  createQuotation: (input: CreateQuoteInput) => DemoQuotation;
  updateQuotationDraft: (
    quoteId: string,
    updates: {
      lineItems: QuoteLineItem[];
      deliveryChargeAud: number;
      deliveryChargeNote: string;
      includeIllustrativeGst: boolean;
      specialInstructions: string;
    },
    submitForApproval?: boolean
  ) => { ok: boolean; error?: string };
  approveQuotation: (quoteId: string) => { ok: boolean; error?: string };
  rejectQuotation: (quoteId: string, reason: string) => { ok: boolean; error?: string };
  sendSimulatedQuote: (quoteId: string) => { ok: boolean; error?: string };
  simulateCustomerAcceptance: (quoteId: string) => { ok: boolean; order?: DemoOrder; error?: string };
  updateOrderPrepStatus: (orderId: string, prepStatus: OrderPrepStatus) => void;
  toggleOrderTask: (orderId: string, taskId: string) => void;
  createFollowUp: (enquiryId: string, dueDate: string, note: string) => void;
  toggleFollowUpComplete: (followUpId: string) => void;
  markNotificationRead: (notifId: string) => void;
  markAllNotificationsRead: () => void;
  updatePolicySettings: (next: Partial<PolicySettings>) => { ok: boolean; error?: string };
  markWalkthroughStep: (key: keyof WalkthroughProgress) => void;
  resetDemoData: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

function loadInitialState(): { state: DemoState; storageAvailable: boolean } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DemoState;
      if (parsed && Array.isArray(parsed.enquiries) && parsed.policySettings) {
        return { state: parsed, storageAvailable: true };
      }
    }
    const seeded = buildSeedDemoState();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return { state: seeded, storageAvailable: true };
  } catch {
    return { state: buildSeedDemoState(), storageAvailable: false };
  }
}

export const DemoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [{ state, storageAvailable }, setInit] = useState(() => loadInitialState());

  const setState = useCallback((updater: (prev: DemoState) => DemoState) => {
    setInit((prevWrapper) => {
      const nextState = {
        ...updater(prevWrapper.state),
        lastUpdatedAt: new Date().toISOString(),
      };
      let storageOk = prevWrapper.storageAvailable;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
        storageOk = true;
      } catch {
        storageOk = false;
      }
      return { state: nextState, storageAvailable: storageOk };
    });
  }, []);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as DemoState;
          setInit({ state: parsed, storageAvailable: true });
        } catch {
          // ignore invalid external payload
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const activeUser: DemoUser | null =
    state.activeRole === 'manager'
      ? state.managerAccounts.find((m) => m.id === state.activeUserId) ?? state.managerAccounts[0]
      : state.activeRole === 'staff'
        ? state.staffAccounts.find((s) => s.id === state.activeUserId) ?? state.staffAccounts[0]
        : null;

  const getActorMeta = useCallback(
    (curr: DemoState): { name: string; role: DemoRole } => {
      if (curr.activeRole === 'manager') {
        const mgr = curr.managerAccounts.find((m) => m.id === curr.activeUserId) ?? curr.managerAccounts[0];
        return { name: mgr.displayName, role: 'manager' };
      }
      if (curr.activeRole === 'staff') {
        const st = curr.staffAccounts.find((s) => s.id === curr.activeUserId) ?? curr.staffAccounts[0];
        return { name: st.displayName, role: 'staff' };
      }
      return { name: 'Public Visitor (Demo)', role: 'public' };
    },
    []
  );

  const switchDemoRole = useCallback(
    (role: DemoRole, userId?: string) => {
      setState((prev) => {
        const nextUserId =
          userId ??
          (role === 'manager'
            ? prev.managerAccounts[0]?.id ?? 'mgr-1'
            : prev.staffAccounts[0]?.id ?? 'staff-1');
        return {
          ...prev,
          activeRole: role,
          activeUserId: nextUserId,
          walkthrough: {
            ...prev.walkthrough,
            reviewedInStaff: prev.walkthrough.reviewedInStaff || role === 'staff',
            switchedToManager: prev.walkthrough.switchedToManager || role === 'manager',
          },
        };
      });
    },
    [setState]
  );

  const submitEnquiry = useCallback(
    (input: SubmitEnquiryInput): CateringEnquiry => {
      let createdEnquiry!: CateringEnquiry;
      setState((prev) => {
        const nowIso = new Date().toISOString();
        const refId = generateDemoReference(prev.nextRefSequence);
        const policyEval = evaluateCateringPolicy(input.eventDate, prev.policySettings);
        const indicativeValue = input.selectedItems.reduce(
          (sum, item) => sum + item.quantity * item.unitPriceAud,
          0
        );
        const assignedStaff = prev.staffAccounts[0];

        const existingCustomer = prev.customers.find(
          (c) => c.email.toLowerCase() === input.customerEmail.trim().toLowerCase()
        );
        const customerId = existingCustomer?.id ?? `cust-${Date.now()}`;

        const nextCustomers = existingCustomer
          ? prev.customers.map((c) =>
              c.id === existingCustomer.id
                ? { ...c, totalDemoEnquiries: c.totalDemoEnquiries + 1 }
                : c
            )
          : [
              {
                id: customerId,
                name: input.customerName.trim(),
                company: input.company?.trim() || undefined,
                email: input.customerEmail.trim(),
                phone: input.customerPhone.trim(),
                totalDemoEnquiries: 1,
                preferredService: input.serviceMethods[0] ?? 'Corporate catering',
                dietaryNotes: input.dietaryPreferences.join(', ') || undefined,
                createdAt: nowIso,
              },
              ...prev.customers,
            ];

        createdEnquiry = {
          id: `enq-${Date.now()}`,
          referenceId: refId,
          customerId,
          customerName: input.customerName.trim(),
          customerEmail: input.customerEmail.trim(),
          customerPhone: input.customerPhone.trim(),
          company: input.company?.trim() || undefined,
          eventType: input.eventType,
          eventDate: input.eventDate,
          serviceTime: input.serviceTime,
          guestCount: input.guestCount,
          serviceMethods: input.serviceMethods,
          fulfilmentMode: input.fulfilmentMode,
          deliveryAddress:
            input.fulfilmentMode === 'Delivery' ? input.deliveryAddress?.trim() : undefined,
          selectedItems: input.selectedItems,
          dietaryPreferences: input.dietaryPreferences,
          allergiesAndInstructions: input.allergiesAndInstructions.trim(),
          estimatedBudgetAud: input.estimatedBudgetAud,
          additionalNotes: input.additionalNotes?.trim() || undefined,
          indicativeValueAud: Number(indicativeValue.toFixed(2)),
          status: 'New',
          assignedStaffId: assignedStaff?.id,
          assignedStaffName: assignedStaff?.displayName,
          source: input.source,
          policyFlags: policyEval.notices,
          internalNotes: [
            {
              id: `note-${Date.now()}`,
              authorName: 'System Demo',
              authorRole: 'system',
              createdAt: nowIso,
              text: `Submitted via ${input.source}. Assigned to ${assignedStaff?.displayName ?? 'Catering Team'} in demo workflow.`,
            },
          ],
          escalatedToManager: policyEval.requiresManagerReview,
          createdAt: nowIso,
          lastActivityAt: nowIso,
        };

        const newActivity: ActivityLogEntry = {
          id: `act-${Date.now()}`,
          timestamp: nowIso,
          actorName: input.customerName.trim(),
          actorRole: 'customer',
          action: 'Enquiry Created',
          entityType: 'enquiry',
          entityRef: refId,
          summary: `${input.customerName.trim()} submitted a ${input.guestCount}-guest ${input.eventType} request (${formatAud(createdEnquiry.indicativeValueAud)} indicative).`,
        };

        const newNotifications: DemoNotification[] = [
          {
            id: `notif-${Date.now()}`,
            type: policyEval.isSameDay ? 'operational_warning' : 'new_enquiry',
            title: policyEval.isSameDay
              ? `Same-Day Catering Enquiry: ${refId}`
              : `New Catering Enquiry: ${refId}`,
            message: `${input.customerName.trim()} (${input.guestCount} guests on ${input.eventDate}) — assigned to ${assignedStaff?.displayName ?? 'staff'}.`,
            entityRef: refId,
            createdAt: nowIso,
            read: false,
            simulatedChannel: 'Email',
            simulatedPreviewRecipient: assignedStaff?.email ?? 'staff.demo@example.com.au',
            simulatedPreviewBody: `Demo Assignment Alert: Enquiry ${refId} from ${input.customerName.trim()} for ${input.guestCount} guests on ${input.eventDate} (${input.fulfilmentMode}) is ready for review.`,
          },
        ];

        return {
          ...prev,
          enquiries: [createdEnquiry, ...prev.enquiries],
          customers: nextCustomers,
          activityLogs: [newActivity, ...prev.activityLogs],
          notifications: [...newNotifications, ...prev.notifications],
          nextRefSequence: prev.nextRefSequence + 1,
          walkthrough: {
            ...prev.walkthrough,
            submittedEnquiry: true,
            askedConcierge: prev.walkthrough.askedConcierge || input.source === 'AI Concierge',
          },
        };
      });
      return createdEnquiry;
    },
    [setState]
  );

  const assignEnquiry = useCallback(
    (enquiryId: string, staffId: string) => {
      setState((prev) => {
        const staff = prev.staffAccounts.find((s) => s.id === staffId);
        if (!staff) return prev;
        const actor = getActorMeta(prev);
        const nowIso = new Date().toISOString();
        const target = prev.enquiries.find((e) => e.id === enquiryId);
        if (!target) return prev;

        const nextEnquiries = prev.enquiries.map((e) =>
          e.id === enquiryId
            ? {
                ...e,
                assignedStaffId: staff.id,
                assignedStaffName: staff.displayName,
                lastActivityAt: nowIso,
              }
            : e
        );
        const log: ActivityLogEntry = {
          id: `act-${Date.now()}`,
          timestamp: nowIso,
          actorName: actor.name,
          actorRole: actor.role,
          action: 'Assigned Staff',
          entityType: 'enquiry',
          entityRef: target.referenceId,
          summary: `Assigned ${target.referenceId} to ${staff.displayName}.`,
        };
        return {
          ...prev,
          enquiries: nextEnquiries,
          activityLogs: [log, ...prev.activityLogs],
        };
      });
    },
    [getActorMeta, setState]
  );

  const updateEnquiryStatus = useCallback(
    (enquiryId: string, status: EnquiryStatus): { ok: boolean; error?: string } => {
      if (
        (status === 'Quote Approved' || status === 'Confirmed — Demo') &&
        state.activeRole !== 'manager'
      ) {
        return {
          ok: false,
          error: 'Manager authorization is required for final approval or order confirmation.',
        };
      }
      setState((prev) => {
        const actor = getActorMeta(prev);
        const nowIso = new Date().toISOString();
        const target = prev.enquiries.find((e) => e.id === enquiryId);
        if (!target) return prev;

        const nextEnquiries = prev.enquiries.map((e) =>
          e.id === enquiryId ? { ...e, status, lastActivityAt: nowIso } : e
        );
        const log: ActivityLogEntry = {
          id: `act-${Date.now()}`,
          timestamp: nowIso,
          actorName: actor.name,
          actorRole: actor.role,
          action: `Status → ${status}`,
          entityType: 'enquiry',
          entityRef: target.referenceId,
          summary: `Updated ${target.referenceId} status to ${status}.`,
        };
        return {
          ...prev,
          enquiries: nextEnquiries,
          activityLogs: [log, ...prev.activityLogs],
        };
      });
      return { ok: true };
    },
    [getActorMeta, setState, state.activeRole]
  );

  const addEnquiryNote = useCallback(
    (enquiryId: string, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      setState((prev) => {
        const actor = getActorMeta(prev);
        const nowIso = new Date().toISOString();
        const target = prev.enquiries.find((e) => e.id === enquiryId);
        if (!target) return prev;
        const noteRole: 'manager' | 'staff' = actor.role === 'manager' ? 'manager' : 'staff';
        const nextEnquiries = prev.enquiries.map((e) =>
          e.id === enquiryId
            ? {
                ...e,
                lastActivityAt: nowIso,
                internalNotes: [
                  ...e.internalNotes,
                  {
                    id: `note-${Date.now()}`,
                    authorName: actor.name,
                    authorRole: noteRole,
                    createdAt: nowIso,
                    text: trimmed,
                  },
                ],
              }
            : e
        );
        const log: ActivityLogEntry = {
          id: `act-${Date.now()}`,
          timestamp: nowIso,
          actorName: actor.name,
          actorRole: actor.role,
          action: 'Note Added',
          entityType: 'enquiry',
          entityRef: target.referenceId,
          summary: `${actor.name} added an internal note on ${target.referenceId}.`,
        };
        return {
          ...prev,
          enquiries: nextEnquiries,
          activityLogs: [log, ...prev.activityLogs],
        };
      });
    },
    [getActorMeta, setState]
  );

  const escalateToManager = useCallback(
    (enquiryId: string, reason: string) => {
      setState((prev) => {
        const actor = getActorMeta(prev);
        const nowIso = new Date().toISOString();
        const target = prev.enquiries.find((e) => e.id === enquiryId);
        if (!target) return prev;

        const nextEnquiries = prev.enquiries.map((e) =>
          e.id === enquiryId
            ? {
                ...e,
                escalatedToManager: true,
                lastActivityAt: nowIso,
                internalNotes: [
                  ...e.internalNotes,
                  {
                    id: `note-${Date.now()}`,
                    authorName: actor.name,
                    authorRole: (actor.role === 'manager' ? 'manager' : 'staff') as 'manager' | 'staff',
                    createdAt: nowIso,
                    text: `Escalated to Manager: ${reason}`,
                  },
                ],
              }
            : e
        );

        const notif: DemoNotification = {
          id: `notif-${Date.now()}`,
          type: 'operational_warning',
          title: `Manager Escalation: ${target.referenceId}`,
          message: `${actor.name} escalated ${target.customerName}'s enquiry: ${reason}`,
          entityRef: target.referenceId,
          createdAt: nowIso,
          read: false,
        };

        const log: ActivityLogEntry = {
          id: `act-${Date.now()}`,
          timestamp: nowIso,
          actorName: actor.name,
          actorRole: actor.role,
          action: 'Escalated to Manager',
          entityType: 'enquiry',
          entityRef: target.referenceId,
          summary: `${actor.name} escalated ${target.referenceId} (${reason}).`,
        };

        return {
          ...prev,
          enquiries: nextEnquiries,
          notifications: [notif, ...prev.notifications],
          activityLogs: [log, ...prev.activityLogs],
        };
      });
    },
    [getActorMeta, setState]
  );

  const createQuotation = useCallback(
    (input: CreateQuoteInput): DemoQuotation => {
      let created!: DemoQuotation;
      setState((prev) => {
        const actor = getActorMeta(prev);
        const nowIso = new Date().toISOString();
        const enquiry = prev.enquiries.find((e) => e.id === input.enquiryId)!;
        const subtotal = input.lineItems.reduce((s, l) => s + l.quantity * l.unitPriceAud, 0);
        const basePlusDelivery = subtotal + input.deliveryChargeAud;
        const gstAmount = input.includeIllustrativeGst
          ? Number(((basePlusDelivery * prev.policySettings.gstRatePercent) / 100).toFixed(2))
          : 0;
        const total = Number((basePlusDelivery + gstAmount).toFixed(2));
        const quoteNumber = `QUO-DEMO-2026-${String(prev.quotations.length + 1).padStart(4, '0')}`;
        const status = input.submitForApproval ? 'Manager Review' : 'Draft';

        created = {
          id: `quo-${Date.now()}`,
          quoteNumber,
          enquiryId: enquiry.id,
          enquiryRef: enquiry.referenceId,
          customerName: enquiry.customerName,
          customerEmail: enquiry.customerEmail,
          company: enquiry.company,
          eventDate: enquiry.eventDate,
          serviceTime: enquiry.serviceTime,
          guestCount: enquiry.guestCount,
          fulfilmentMode: enquiry.fulfilmentMode,
          deliveryAddress: enquiry.deliveryAddress,
          lineItems: input.lineItems,
          subtotalAud: Number(subtotal.toFixed(2)),
          deliveryChargeAud: Number(input.deliveryChargeAud.toFixed(2)),
          deliveryChargeNote: input.deliveryChargeNote,
          includeIllustrativeGst: input.includeIllustrativeGst,
          gstAmountAud: gstAmount,
          totalAud: total,
          specialInstructions: input.specialInstructions,
          validUntilDate: addDaysToDateStr(getSydneyNow().dateStr, input.validDays ?? 5),
          status,
          preparedByName: actor.name,
          createdAt: nowIso,
          updatedAt: nowIso,
        };

        const nextEnqStatus: EnquiryStatus = input.submitForApproval
          ? 'Awaiting Approval'
          : 'Quote Drafted';

        const nextEnquiries = prev.enquiries.map((e) =>
          e.id === enquiry.id
            ? { ...e, status: nextEnqStatus, lastActivityAt: nowIso }
            : e
        );

        const logs: ActivityLogEntry[] = [
          {
            id: `act-${Date.now()}`,
            timestamp: nowIso,
            actorName: actor.name,
            actorRole: actor.role,
            action: input.submitForApproval ? 'Quote Submitted for Approval' : 'Draft Quote Created',
            entityType: 'quotation',
            entityRef: quoteNumber,
            summary: `${actor.name} prepared ${quoteNumber} (${formatAud(total)}) for ${enquiry.referenceId}.`,
          },
        ];

        const nextNotifications = input.submitForApproval
          ? [
              {
                id: `notif-${Date.now()}`,
                type: 'awaiting_approval' as const,
                title: `Quotation Awaiting Approval: ${quoteNumber}`,
                message: `${enquiry.customerName} (${formatAud(total)}) submitted by ${actor.name}.`,
                entityRef: quoteNumber,
                createdAt: nowIso,
                read: false,
              },
              ...prev.notifications,
            ]
          : prev.notifications;

        return {
          ...prev,
          quotations: [created, ...prev.quotations],
          enquiries: nextEnquiries,
          activityLogs: [...logs, ...prev.activityLogs],
          notifications: nextNotifications,
          walkthrough: {
            ...prev.walkthrough,
            preparedQuote: true,
          },
        };
      });
      return created;
    },
    [getActorMeta, setState]
  );

  const updateQuotationDraft = useCallback(
    (
      quoteId: string,
      updates: {
        lineItems: QuoteLineItem[];
        deliveryChargeAud: number;
        deliveryChargeNote: string;
        includeIllustrativeGst: boolean;
        specialInstructions: string;
      },
      submitForApproval = false
    ): { ok: boolean; error?: string } => {
      const existing = state.quotations.find((q) => q.id === quoteId);
      if (!existing) return { ok: false, error: 'Quotation not found.' };
      if (
        existing.status !== 'Draft' &&
        existing.status !== 'Rejected — Returned to Draft' &&
        state.activeRole !== 'manager'
      ) {
        return {
          ok: false,
          error: 'Only drafts or rejected quotations can be edited by staff.',
        };
      }

      setState((prev) => {
        const actor = getActorMeta(prev);
        const nowIso = new Date().toISOString();
        const subtotal = updates.lineItems.reduce((s, l) => s + l.quantity * l.unitPriceAud, 0);
        const basePlusDelivery = subtotal + updates.deliveryChargeAud;
        const gstAmount = updates.includeIllustrativeGst
          ? Number(((basePlusDelivery * prev.policySettings.gstRatePercent) / 100).toFixed(2))
          : 0;
        const total = Number((basePlusDelivery + gstAmount).toFixed(2));
        const nextStatus = submitForApproval ? 'Manager Review' : 'Draft';

        const nextQuotes = prev.quotations.map((q) =>
          q.id === quoteId
            ? {
                ...q,
                lineItems: updates.lineItems,
                subtotalAud: Number(subtotal.toFixed(2)),
                deliveryChargeAud: Number(updates.deliveryChargeAud.toFixed(2)),
                deliveryChargeNote: updates.deliveryChargeNote,
                includeIllustrativeGst: updates.includeIllustrativeGst,
                gstAmountAud: gstAmount,
                totalAud: total,
                specialInstructions: updates.specialInstructions,
                status: nextStatus as DemoQuotation['status'],
                rejectionReason: submitForApproval ? undefined : q.rejectionReason,
                updatedAt: nowIso,
              }
            : q
        );

        const nextEnquiries = prev.enquiries.map((e) =>
          e.id === existing.enquiryId
            ? {
                ...e,
                status: (submitForApproval ? 'Awaiting Approval' : 'Quote Drafted') as EnquiryStatus,
                lastActivityAt: nowIso,
              }
            : e
        );

        const log: ActivityLogEntry = {
          id: `act-${Date.now()}`,
          timestamp: nowIso,
          actorName: actor.name,
          actorRole: actor.role,
          action: submitForApproval ? 'Quote Submitted for Approval' : 'Draft Quote Updated',
          entityType: 'quotation',
          entityRef: existing.quoteNumber,
          summary: `${actor.name} updated ${existing.quoteNumber} (${formatAud(total)}).`,
        };

        const notifs = submitForApproval
          ? [
              {
                id: `notif-${Date.now()}`,
                type: 'awaiting_approval' as const,
                title: `Quotation Awaiting Approval: ${existing.quoteNumber}`,
                message: `${existing.customerName} (${formatAud(total)}) submitted for manager review.`,
                entityRef: existing.quoteNumber,
                createdAt: nowIso,
                read: false,
              },
              ...prev.notifications,
            ]
          : prev.notifications;

        return {
          ...prev,
          quotations: nextQuotes,
          enquiries: nextEnquiries,
          activityLogs: [log, ...prev.activityLogs],
          notifications: notifs,
          walkthrough: {
            ...prev.walkthrough,
            preparedQuote: true,
          },
        };
      });
      return { ok: true };
    },
    [getActorMeta, setState, state.activeRole, state.quotations]
  );

  const approveQuotation = useCallback(
    (quoteId: string): { ok: boolean; error?: string } => {
      if (state.activeRole !== 'manager') {
        return {
          ok: false,
          error: 'Only a Manager demo profile may approve quotations.',
        };
      }
      setState((prev) => {
        const actor = getActorMeta(prev);
        const nowIso = new Date().toISOString();
        const target = prev.quotations.find((q) => q.id === quoteId);
        if (!target) return prev;

        const nextQuotes = prev.quotations.map((q) =>
          q.id === quoteId
            ? {
                ...q,
                status: 'Approved' as const,
                approvedByName: actor.name,
                approvedAt: nowIso,
                updatedAt: nowIso,
              }
            : q
        );

        const nextEnquiries = prev.enquiries.map((e) =>
          e.id === target.enquiryId
            ? { ...e, status: 'Quote Approved' as const, lastActivityAt: nowIso }
            : e
        );

        const log: ActivityLogEntry = {
          id: `act-${Date.now()}`,
          timestamp: nowIso,
          actorName: actor.name,
          actorRole: 'manager',
          action: 'Quote Approved',
          entityType: 'quotation',
          entityRef: target.quoteNumber,
          summary: `${actor.name} approved ${target.quoteNumber} (${formatAud(target.totalAud)}).`,
        };

        const notif: DemoNotification = {
          id: `notif-${Date.now()}`,
          type: 'quote_approved',
          title: `Quotation Approved: ${target.quoteNumber}`,
          message: `${actor.name} approved ${target.customerName}'s quotation (${formatAud(target.totalAud)}). Ready to simulate send.`,
          entityRef: target.quoteNumber,
          createdAt: nowIso,
          read: false,
        };

        return {
          ...prev,
          quotations: nextQuotes,
          enquiries: nextEnquiries,
          activityLogs: [log, ...prev.activityLogs],
          notifications: [notif, ...prev.notifications],
          walkthrough: {
            ...prev.walkthrough,
            approvedQuote: true,
          },
        };
      });
      return { ok: true };
    },
    [getActorMeta, setState, state.activeRole]
  );

  const rejectQuotation = useCallback(
    (quoteId: string, reason: string): { ok: boolean; error?: string } => {
      if (state.activeRole !== 'manager') {
        return {
          ok: false,
          error: 'Only a Manager demo profile may reject quotations.',
        };
      }
      setState((prev) => {
        const actor = getActorMeta(prev);
        const nowIso = new Date().toISOString();
        const target = prev.quotations.find((q) => q.id === quoteId);
        if (!target) return prev;

        const nextQuotes = prev.quotations.map((q) =>
          q.id === quoteId
            ? {
                ...q,
                status: 'Rejected — Returned to Draft' as const,
                rejectionReason: reason.trim() || 'Returned by manager for pricing or item adjustment.',
                updatedAt: nowIso,
              }
            : q
        );

        const nextEnquiries = prev.enquiries.map((e) =>
          e.id === target.enquiryId
            ? { ...e, status: 'Quote Drafted' as const, lastActivityAt: nowIso }
            : e
        );

        const log: ActivityLogEntry = {
          id: `act-${Date.now()}`,
          timestamp: nowIso,
          actorName: actor.name,
          actorRole: 'manager',
          action: 'Quote Returned to Draft',
          entityType: 'quotation',
          entityRef: target.quoteNumber,
          summary: `${actor.name} returned ${target.quoteNumber} to draft: ${reason}`,
        };

        return {
          ...prev,
          quotations: nextQuotes,
          enquiries: nextEnquiries,
          activityLogs: [log, ...prev.activityLogs],
        };
      });
      return { ok: true };
    },
    [getActorMeta, setState, state.activeRole]
  );

  const sendSimulatedQuote = useCallback(
    (quoteId: string): { ok: boolean; error?: string } => {
      const target = state.quotations.find((q) => q.id === quoteId);
      if (!target) return { ok: false, error: 'Quotation not found.' };
      if (target.status !== 'Approved') {
        return { ok: false, error: 'Quotation must be approved by a manager before sending.' };
      }
      setState((prev) => {
        const actor = getActorMeta(prev);
        const nowIso = new Date().toISOString();
        const nextQuotes = prev.quotations.map((q) =>
          q.id === quoteId
            ? {
                ...q,
                status: 'Sent (Simulation)' as const,
                sentSimulatedAt: nowIso,
                updatedAt: nowIso,
              }
            : q
        );
        const nextEnquiries = prev.enquiries.map((e) =>
          e.id === target.enquiryId
            ? { ...e, status: 'Quote Sent — Demo' as const, lastActivityAt: nowIso }
            : e
        );
        const log: ActivityLogEntry = {
          id: `act-${Date.now()}`,
          timestamp: nowIso,
          actorName: actor.name,
          actorRole: actor.role,
          action: 'Quote Sent (Simulation)',
          entityType: 'quotation',
          entityRef: target.quoteNumber,
          summary: `Generated simulated email dispatch for ${target.quoteNumber} to ${target.customerEmail}.`,
        };
        const notif: DemoNotification = {
          id: `notif-${Date.now()}`,
          type: 'customer_response',
          title: `Simulated Quote Dispatched: ${target.quoteNumber}`,
          message: `Preview email prepared for ${target.customerName} (${formatAud(target.totalAud)}). No real email was sent.`,
          entityRef: target.quoteNumber,
          createdAt: nowIso,
          read: false,
          simulatedChannel: 'Email',
          simulatedPreviewRecipient: target.customerEmail,
          simulatedPreviewBody: `Hi ${target.customerName}, thank you for your catering enquiry (${target.enquiryRef}). Your demo quotation ${target.quoteNumber} for ${target.guestCount} guests on ${target.eventDate} totals ${formatAud(target.totalAud)}. (Simulated preview — not sent.)`,
        };
        return {
          ...prev,
          quotations: nextQuotes,
          enquiries: nextEnquiries,
          activityLogs: [log, ...prev.activityLogs],
          notifications: [notif, ...prev.notifications],
        };
      });
      return { ok: true };
    },
    [getActorMeta, setState, state.quotations]
  );

  const simulateCustomerAcceptance = useCallback(
    (quoteId: string): { ok: boolean; order?: DemoOrder; error?: string } => {
      const target = state.quotations.find((q) => q.id === quoteId);
      if (!target) return { ok: false, error: 'Quotation not found.' };
      if (
        target.status !== 'Sent (Simulation)' &&
        target.status !== 'Approved' &&
        target.status !== 'Customer Accepted (Simulation)'
      ) {
        return {
          ok: false,
          error: 'Quotation must be approved (and optionally sent) before simulating customer acceptance.',
        };
      }

      let createdOrder: DemoOrder | undefined;
      setState((prev) => {
        const nowIso = new Date().toISOString();
        const enquiry = prev.enquiries.find((e) => e.id === target.enquiryId);
        const orderNum = `ORD-DEMO-2026-${String(prev.orders.length + 1).padStart(4, '0')}`;
        const existingOrder = prev.orders.find((o) => o.quoteId === quoteId);

        createdOrder =
          existingOrder ??
          ({
            id: `ord-${Date.now()}`,
            orderNumber: orderNum,
            enquiryId: target.enquiryId,
            enquiryRef: target.enquiryRef,
            quoteId: target.id,
            quoteNumber: target.quoteNumber,
            customerName: target.customerName,
            company: target.company,
            eventDate: target.eventDate,
            serviceTime: target.serviceTime,
            guestCount: target.guestCount,
            fulfilmentMode: target.fulfilmentMode,
            deliveryAddress: target.deliveryAddress,
            dietarySummary:
              enquiry?.allergiesAndInstructions ||
              enquiry?.dietaryPreferences.join(', ') ||
              'Standard menu',
            totalAud: target.totalAud,
            prepStatus: 'Scheduled',
            assignedStaffName:
              enquiry?.assignedStaffName ?? prev.staffAccounts[0].displayName,
            tasks: [
              {
                id: `task-${Date.now()}-1`,
                label: `Confirm ingredient & bakery allocation for ${target.guestCount} guests`,
                completed: false,
              },
              {
                id: `task-${Date.now()}-2`,
                label: 'Review dietary labels & allergen separation notes',
                completed: false,
              },
              {
                id: `task-${Date.now()}-3`,
                label:
                  target.fulfilmentMode === 'Delivery'
                    ? `Schedule St Leonards local courier for ${target.serviceTime}`
                    : `Prepare Albany St counter collection bay for ${target.serviceTime}`,
                completed: false,
              },
            ],
            createdAt: nowIso,
          } satisfies DemoOrder);

        const nextQuotes = prev.quotations.map((q) =>
          q.id === quoteId
            ? {
                ...q,
                status: 'Confirmed Demo Order' as const,
                customerResponseNote: 'Simulated customer acceptance recorded in demo workflow.',
                updatedAt: nowIso,
              }
            : q
        );

        const nextEnquiries = prev.enquiries.map((e) =>
          e.id === target.enquiryId
            ? { ...e, status: 'Confirmed — Demo' as const, lastActivityAt: nowIso }
            : e
        );

        const nextFollowUp = {
          id: `fu-${Date.now()}`,
          enquiryId: target.enquiryId,
          enquiryRef: target.enquiryRef,
          customerName: target.customerName,
          dueDate: addDaysToDateStr(target.eventDate, -1),
          note: `Day-before confirmation check for ${createdOrder.orderNumber} (${target.serviceTime}).`,
          assignedToName: createdOrder.assignedStaffName,
          completed: false,
          createdAt: nowIso,
        };

        const log: ActivityLogEntry = {
          id: `act-${Date.now()}`,
          timestamp: nowIso,
          actorName: target.customerName,
          actorRole: 'customer',
          action: 'Customer Accepted & Demo Order Created',
          entityType: 'order',
          entityRef: createdOrder.orderNumber,
          summary: `Simulated customer acceptance converted ${target.quoteNumber} into ${createdOrder.orderNumber}.`,
        };

        const notif: DemoNotification = {
          id: `notif-${Date.now()}`,
          type: 'customer_response',
          title: `Simulated Customer Acceptance: ${createdOrder.orderNumber}`,
          message: `${target.customerName} accepted ${target.quoteNumber} (${formatAud(target.totalAud)}). Prep tasks created.`,
          entityRef: createdOrder.orderNumber,
          createdAt: nowIso,
          read: false,
          simulatedChannel: 'WhatsApp',
          simulatedPreviewRecipient: target.customerName,
          simulatedPreviewBody: `Hi ${target.customerName}, your Wooden Whisk demo catering schedule ${createdOrder.orderNumber} for ${target.eventDate} at ${target.serviceTime} is recorded in this preview.`,
        };

        return {
          ...prev,
          quotations: nextQuotes,
          enquiries: nextEnquiries,
          orders: existingOrder ? prev.orders : [createdOrder, ...prev.orders],
          followUps: [nextFollowUp, ...prev.followUps],
          activityLogs: [log, ...prev.activityLogs],
          notifications: [notif, ...prev.notifications],
          walkthrough: {
            ...prev.walkthrough,
            simulatedAcceptance: true,
          },
        };
      });

      return { ok: true, order: createdOrder };
    },
    [setState, state.quotations]
  );

  const updateOrderPrepStatus = useCallback(
    (orderId: string, prepStatus: OrderPrepStatus) => {
      setState((prev) => {
        const actor = getActorMeta(prev);
        const nowIso = new Date().toISOString();
        const target = prev.orders.find((o) => o.id === orderId);
        if (!target) return prev;

        const nextOrders = prev.orders.map((o) =>
          o.id === orderId ? { ...o, prepStatus } : o
        );
        const nextEnquiries =
          prepStatus === 'Completed — Demo'
            ? prev.enquiries.map((e) =>
                e.id === target.enquiryId
                  ? { ...e, status: 'Completed — Demo' as const, lastActivityAt: nowIso }
                  : e
              )
            : prev.enquiries;

        const log: ActivityLogEntry = {
          id: `act-${Date.now()}`,
          timestamp: nowIso,
          actorName: actor.name,
          actorRole: actor.role,
          action: `Order Prep → ${prepStatus}`,
          entityType: 'order',
          entityRef: target.orderNumber,
          summary: `${actor.name} updated ${target.orderNumber} prep status to ${prepStatus}.`,
        };

        return {
          ...prev,
          orders: nextOrders,
          enquiries: nextEnquiries,
          activityLogs: [log, ...prev.activityLogs],
        };
      });
    },
    [getActorMeta, setState]
  );

  const toggleOrderTask = useCallback(
    (orderId: string, taskId: string) => {
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId
            ? {
                ...o,
                tasks: o.tasks.map((t) =>
                  t.id === taskId ? { ...t, completed: !t.completed } : t
                ),
              }
            : o
        ),
      }));
    },
    [setState]
  );

  const createFollowUp = useCallback(
    (enquiryId: string, dueDate: string, note: string) => {
      setState((prev) => {
        const actor = getActorMeta(prev);
        const nowIso = new Date().toISOString();
        const enq = prev.enquiries.find((e) => e.id === enquiryId);
        if (!enq) return prev;
        const fu = {
          id: `fu-${Date.now()}`,
          enquiryId: enq.id,
          enquiryRef: enq.referenceId,
          customerName: enq.customerName,
          dueDate,
          note: note.trim(),
          assignedToName: enq.assignedStaffName ?? actor.name,
          completed: false,
          createdAt: nowIso,
        };
        const log: ActivityLogEntry = {
          id: `act-${Date.now()}`,
          timestamp: nowIso,
          actorName: actor.name,
          actorRole: actor.role,
          action: 'Follow-up Scheduled',
          entityType: 'followup',
          entityRef: enq.referenceId,
          summary: `Scheduled follow-up for ${enq.referenceId} due ${dueDate}.`,
        };
        return {
          ...prev,
          followUps: [fu, ...prev.followUps],
          activityLogs: [log, ...prev.activityLogs],
        };
      });
    },
    [getActorMeta, setState]
  );

  const toggleFollowUpComplete = useCallback(
    (followUpId: string) => {
      setState((prev) => ({
        ...prev,
        followUps: prev.followUps.map((f) =>
          f.id === followUpId ? { ...f, completed: !f.completed } : f
        ),
      }));
    },
    [setState]
  );

  const markNotificationRead = useCallback(
    (notifId: string) => {
      setState((prev) => ({
        ...prev,
        notifications: prev.notifications.map((n) =>
          n.id === notifId ? { ...n, read: true } : n
        ),
      }));
    },
    [setState]
  );

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, [setState]);

  const updatePolicySettings = useCallback(
    (next: Partial<PolicySettings>): { ok: boolean; error?: string } => {
      if (state.activeRole !== 'manager') {
        return {
          ok: false,
          error: 'Manager role is required to modify catering policy settings.',
        };
      }
      setState((prev) => {
        const actor = getActorMeta(prev);
        const nowIso = new Date().toISOString();
        const log: ActivityLogEntry = {
          id: `act-${Date.now()}`,
          timestamp: nowIso,
          actorName: actor.name,
          actorRole: 'manager',
          action: 'Demo Policy Updated',
          entityType: 'policy',
          entityRef: 'POLICY-DEMO',
          summary: `${actor.name} updated simulated policy settings (pending client confirmation).`,
        };
        return {
          ...prev,
          policySettings: { ...prev.policySettings, ...next },
          activityLogs: [log, ...prev.activityLogs],
        };
      });
      return { ok: true };
    },
    [getActorMeta, setState, state.activeRole]
  );

  const markWalkthroughStep = useCallback(
    (key: keyof WalkthroughProgress) => {
      setState((prev) => {
        if (prev.walkthrough[key]) return prev;
        return {
          ...prev,
          walkthrough: { ...prev.walkthrough, [key]: true },
        };
      });
    },
    [setState]
  );

  const resetDemoData = useCallback(() => {
    const fresh = buildSeedDemoState();
    setInit(() => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        return { state: fresh, storageAvailable: true };
      } catch {
        return { state: fresh, storageAvailable: false };
      }
    });
  }, []);

  return (
    <DemoContext.Provider
      value={{
        state,
        activeUser,
        storageAvailable,
        switchDemoRole,
        submitEnquiry,
        assignEnquiry,
        updateEnquiryStatus,
        addEnquiryNote,
        escalateToManager,
        createQuotation,
        updateQuotationDraft,
        approveQuotation,
        rejectQuotation,
        sendSimulatedQuote,
        simulateCustomerAcceptance,
        updateOrderPrepStatus,
        toggleOrderTask,
        createFollowUp,
        toggleFollowUpComplete,
        markNotificationRead,
        markAllNotificationsRead,
        updatePolicySettings,
        markWalkthroughStep,
        resetDemoData,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
};

export function useDemo(): DemoContextValue {
  const ctx = useContext(DemoContext);
  if (!ctx) {
    throw new Error('useDemo must be used within a DemoProvider');
  }
  return ctx;
}
