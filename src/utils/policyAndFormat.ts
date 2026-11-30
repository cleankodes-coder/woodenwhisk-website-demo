import { PolicyEvaluation, PolicySettings } from '../types/demo';

export function formatAud(amount: number): string {
  return `A$${amount.toLocaleString('en-AU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Returns current date & hour in Australia/Sydney timezone.
 */
export function getSydneyNow(): { dateStr: string; hour: number; minute: number } {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Australia/Sydney',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = formatter.formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '00';
  const dateStr = `${get('year')}-${get('month')}-${get('day')}`;
  const hour = Number(get('hour')) % 24;
  const minute = Number(get('minute'));
  return { dateStr, hour, minute };
}

export function addDaysToDateStr(baseDateStr: string, days: number): string {
  const [y, m, d] = baseDateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return '—';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('en-AU', {
    timeZone: 'UTC',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(dt);
}

export function formatTimestampSydney(isoStr: string): string {
  try {
    return new Intl.DateTimeFormat('en-AU', {
      timeZone: 'Australia/Sydney',
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(isoStr));
  } catch {
    return isoStr;
  }
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isValidAustralianPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  return /^(\+?61|0)[2-9]\d{8}$/.test(cleaned) || /^\d{8,12}$/.test(cleaned);
}

/**
 * Evaluates a requested event date against The Wooden Whisk's published
 * catering rules and configurable demo policy settings (Australia/Sydney).
 */
export function evaluateCateringPolicy(
  eventDateStr: string,
  policy: PolicySettings
): PolicyEvaluation {
  const notices: string[] = [];
  if (!eventDateStr || !/^\d{4}-\d{2}-\d{2}$/.test(eventDateStr)) {
    return {
      isValidDate: false,
      isPastDate: false,
      isSameDay: false,
      isNextDayAfterCutoff: false,
      isWeekend: false,
      requiresManagerReview: false,
      notices: ['Please select a valid event date.'],
    };
  }

  const sydney = getSydneyNow();
  const isPastDate = eventDateStr < sydney.dateStr;

  if (isPastDate) {
    return {
      isValidDate: false,
      isPastDate: true,
      isSameDay: false,
      isNextDayAfterCutoff: false,
      isWeekend: false,
      requiresManagerReview: false,
      notices: ['Event date cannot be in the past (Australia/Sydney time).'],
    };
  }

  const [y, m, d] = eventDateStr.split('-').map(Number);
  const utcDay = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const isWeekend = utcDay === 0 || utcDay === 6;

  const isSameDay = eventDateStr === sydney.dateStr;
  const tomorrowStr = addDaysToDateStr(sydney.dateStr, 1);
  const isNextDay = eventDateStr === tomorrowStr;
  const isNextDayAfterCutoff = isNextDay && sydney.hour >= policy.cutoffHourSydney;

  // Calculate day difference
  const [sy, sm, sd] = sydney.dateStr.split('-').map(Number);
  const diffDays = Math.round(
    (Date.UTC(y, m - 1, d) - Date.UTC(sy, sm - 1, sd)) / (1000 * 60 * 60 * 24)
  );

  let requiresManagerReview = false;

  if (isSameDay) {
    requiresManagerReview = true;
    notices.push(
      'Same-day notice: The catering portal recommends contacting the café directly via sales@woodenwhisk.com.au or texting 0490 363 092. Same-day demo requests are flagged for manual manager review.'
    );
  } else if (isNextDayAfterCutoff) {
    requiresManagerReview = true;
    notices.push(
      `Past ${policy.cutoffHourSydney}:00 (2:00 PM) Sydney cutoff: Next-day orders normally require placement before 2:00 PM on the preceding day. Flagged for manager review.`
    );
  } else if (diffDays < policy.advanceNoticeDays) {
    requiresManagerReview = true;
    notices.push(
      `Notice period is under the configured ${policy.advanceNoticeDays}-day advance window and requires manual review.`
    );
  }

  if (isWeekend && policy.flagWeekendDiscrepancy) {
    requiresManagerReview = true;
    notices.push(
      `Weekend catering notice: Published rules differ — the online portal states 1-day advance (2:00 PM cutoff), whereas the downloadable catering menu notes a ${policy.weekendNoticeHours}-hour notice period for weekend orders. Flagged for confirmation.`
    );
  }

  if (notices.length === 0) {
    notices.push(
      `Meets the standard ${policy.advanceNoticeDays}-day advance guideline (preceding-day 2:00 PM Sydney cutoff). All enquiries remain subject to team confirmation.`
    );
  }

  return {
    isValidDate: true,
    isPastDate: false,
    isSameDay,
    isNextDayAfterCutoff,
    isWeekend,
    requiresManagerReview,
    notices,
  };
}

export function generateDemoReference(seq: number): string {
  const padded = String(seq).padStart(4, '0');
  return `WW-DEMO-2026-${padded}`;
}
