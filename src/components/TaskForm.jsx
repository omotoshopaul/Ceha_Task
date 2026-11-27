import { useEffect, useId, useRef, useState } from 'react';
import {
  MAX_TITLE_LENGTH,
  PRIORITIES,
  PRIORITY_OPTIONS,
} from '../utils/constants';
import { Modal } from './Modal';

function validateTitle(value) {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return 'Please enter a task';
  }
  if (trimmed.length > MAX_TITLE_LENGTH) {
    return `Keep it under ${MAX_TITLE_LENGTH} characters`;
  }
  return '';
}

export function TaskForm({ isOpen, mode, initialTask, onSubmit, onClose }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState(PRIORITIES.NORMAL);
  const [dueDate, setDueDate] = useState('');
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState('');

  const titleInputRef = useRef(null);
  const submittingRef = useRef(false);

  const headingId = useId();
  const titleFieldId = useId();
  const titleErrorId = useId();
  const priorityLabelId = useId();
  const dueDateFieldId = useId();

  useEffect(() => {
    if (!isOpen) return;

    submittingRef.current = false;

    if (mode === 'edit' && initialTask) {
      setTitle(initialTask.title);
      setPriority(initialTask.priority || PRIORITIES.NORMAL);
      setDueDate(initialTask.dueDate || '');
    } else {
      setTitle('');
      setPriority(PRIORITIES.NORMAL);
      setDueDate('');
    }

    setTouched(false);
    setError('');

    const frameId = window.requestAnimationFrame(() => {
      titleInputRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [isOpen, mode, initialTask]);

  function handleTitleChange(event) {
    const nextValue = event.target.value;
    setTitle(nextValue);

    if (touched) {
      setError(validateTitle(nextValue));
    }
  }

  function handleTitleBlur() {
    setTouched(true);
    setError(validateTitle(title));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (submittingRef.current) {
      return;
    }

    const validationError = validateTitle(title);
    setTouched(true);
    setError(validationError);

    if (validationError) {
      titleInputRef.current?.focus();
      return;
    }

    submittingRef.current = true;

    onSubmit({
      id: initialTask ? initialTask.id : undefined,
      title: title.trim(),
      priority,
      dueDate: dueDate || null,
    });

    onClose();
  }

  const isEditMode = mode === 'edit' && Boolean(initialTask);
  const headingText = isEditMode ? 'Edit task' : 'Add task';
  const submitLabel = isEditMode ? 'Save changes' : 'Add task';
  const charCount = title.length;
  const isOverLimit = charCount > MAX_TITLE_LENGTH;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={headingText}
      titleId={headingId}
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {/* Title input */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor={titleFieldId}
              className="text-sm font-semibold text-[#d4d4d4]"
            >
              Task
            </label>
            <span
              className={`text-xs font-medium tabular-nums ${
                isOverLimit ? 'text-[#e07a73]' : 'text-[#8f8f8f]'
              }`}
              aria-live="polite"
            >
              {charCount} / {MAX_TITLE_LENGTH}
            </span>
          </div>

          <input
            ref={titleInputRef}
            id={titleFieldId}
            type="text"
            value={title}
            onChange={handleTitleChange}
            onBlur={handleTitleBlur}
            maxLength={MAX_TITLE_LENGTH}
            placeholder="What needs to be done?"
            autoComplete="off"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? titleErrorId : undefined}
            className={`min-h-[48px] w-full rounded-2xl border bg-[#1f1f1f] px-4 text-[15px] font-medium text-[#f5f5f5] placeholder-[#6e6e6e] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-white/60 ${
              error ? 'border-[#e07a73]/60' : 'border-white/10 focus:border-white/30'
            }`}
          />

          {error && (
            <p
              id={titleErrorId}
              role="alert"
              className="text-xs font-medium text-[#e07a73]"
            >
              {error}
            </p>
          )}
        </div>

        {/* Priority segmented control */}
        <div className="flex flex-col gap-2">
          <span
            id={priorityLabelId}
            className="text-sm font-semibold text-[#d4d4d4]"
          >
            Priority
          </span>

          <div
            role="radiogroup"
            aria-labelledby={priorityLabelId}
            className="grid grid-cols-3 gap-1 rounded-full border border-white/10 bg-[#1f1f1f] p-1"
          >
            {PRIORITY_OPTIONS.map((option) => {
              const isSelected = priority === option.value;

              return (
                <label
                  key={option.value}
                  className={`flex min-h-[44px] cursor-pointer items-center justify-center rounded-full px-2 text-sm font-semibold transition-all duration-150 focus-within:ring-2 focus-within:ring-white/60 ${
                    isSelected
                      ? 'bg-[#303030] text-white shadow-sm'
                      : 'text-[#8f8f8f] hover:text-[#d4d4d4]'
                  }`}
                >
                  <input
                    type="radio"
                    name="task-priority"
                    value={option.value}
                    checked={isSelected}
                    onChange={() => setPriority(option.value)}
                    className="sr-only"
                  />
                  <span>{option.label}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Due date field */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor={dueDateFieldId}
              className="text-sm font-semibold text-[#d4d4d4]"
            >
              Due date{' '}
              <span className="font-normal text-[#8f8f8f]">(optional)</span>
            </label>

            {dueDate && (
              <button
                type="button"
                onClick={() => setDueDate('')}
                className="inline-flex min-h-[44px] items-center rounded-full px-2.5 text-xs font-semibold text-[#a3a3a3] transition-colors duration-150 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                Clear
              </button>
            )}
          </div>

          <input
            id={dueDateFieldId}
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            className="min-h-[48px] w-full rounded-2xl border border-white/10 bg-[#1f1f1f] px-4 text-[15px] font-medium text-[#f5f5f5] [color-scheme:dark] transition-colors duration-150 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/60"
          />
        </div>

        {/* Action buttons */}
        <div className="mt-2 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/10 bg-[#1f1f1f] px-5 text-sm font-semibold text-[#d4d4d4] transition-colors duration-150 hover:bg-[#2a2a2a] hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-white px-6 text-sm font-bold text-[#0a0a0a] transition-all duration-150 hover:bg-neutral-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#161616]"
          >
            {submitLabel}
          </button>
        </div>
      </form>
    </Modal>
  );
}
