import React from 'react';

type Tone = 'neutral' | 'positive' | 'warning' | 'critical' | 'accent';

const TONE_MAP: Record<Tone, { wrapper: string; dot: string }> = {
  neutral: {
    wrapper: 'bg-[#F7F8F6] text-[#202D27] border-[#E6EAE6]',
    dot: 'bg-[#66736E]',
  },
  positive: {
    wrapper: 'bg-[#23846B]/10 text-[#1A6552] border-[#23846B]/30',
    dot: 'bg-[#23846B]',
  },
  warning: {
    wrapper: 'bg-[#D09B53]/12 text-[#8C6122] border-[#D09B53]/35',
    dot: 'bg-[#D09B53]',
  },
  critical: {
    wrapper: 'bg-[#C65F54]/10 text-[#963E35] border-[#C65F54]/30',
    dot: 'bg-[#C65F54]',
  },
  accent: {
    wrapper: 'bg-[#075346]/10 text-[#075346] border-[#075346]/25',
    dot: 'bg-[#075346]',
  },
};

export function inferStatusTone(status: string): Tone {
  const s = status.toLowerCase();
  if (
    s.includes('approved') ||
    s.includes('accepted') ||
    s.includes('confirmed') ||
    s.includes('completed') ||
    s.includes('ready')
  ) {
    return 'positive';
  }
  if (
    s.includes('awaiting') ||
    s.includes('review') ||
    s.includes('in kitchen') ||
    s.includes('prep') ||
    s.includes('sent')
  ) {
    return 'warning';
  }
  if (s.includes('cancelled') || s.includes('rejected') || s.includes('overdue')) {
    return 'critical';
  }
  if (s.includes('new') || s.includes('draft') || s.includes('scheduled')) {
    return 'accent';
  }
  return 'neutral';
}

interface StatusIndicatorProps {
  label: string;
  tone?: Tone;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({ label, tone }) => {
  const resolved = tone ?? inferStatusTone(label);
  const styles = TONE_MAP[resolved];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border text-[11px] font-semibold whitespace-nowrap ${styles.wrapper}`}
    >
      <span className={`w-1.5 h-1.5 rounded-xs shrink-0 ${styles.dot}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
};
