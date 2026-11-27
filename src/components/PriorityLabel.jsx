import { PRIORITIES } from '../utils/constants';

const PRIORITY_STYLES = {
  [PRIORITIES.HIGH]: 'text-white font-extrabold',
  [PRIORITIES.NORMAL]: 'text-neutral-300 font-medium',
  [PRIORITIES.LOW]: 'text-neutral-500 font-normal',
};

const PRIORITY_LABELS = {
  [PRIORITIES.HIGH]: 'High',
  [PRIORITIES.NORMAL]: 'Normal',
  [PRIORITIES.LOW]: 'Low',
};

export function PriorityLabel({ priority }) {
  const styleClass = PRIORITY_STYLES[priority] || PRIORITY_STYLES[PRIORITIES.NORMAL];
  const label = PRIORITY_LABELS[priority] || PRIORITY_LABELS[PRIORITIES.NORMAL];

  return (
    <span className={`text-[11px] uppercase tracking-[0.08em] ${styleClass}`}>
      {label}
    </span>
  );
}
