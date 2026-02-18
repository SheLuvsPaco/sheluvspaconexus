/**
 * Toast Notification System
 *
 * Context-based toast notification system for user feedback.
 * Provides non-intrusive alerts and confirmations.
 *
 * Features:
 * - Multiple toast variants (success, error, warning, info)
 * - Auto-dismiss with configurable duration
 * - Rich content support (title, description, actions)
 * - Position controls (top/bottom, left/center/right)
 * - Keyboard accessible (Escape to dismiss)
 * - Screen reader support
 * - Progress indicator for auto-dismiss
 * - Stackable toasts with max limit
 */

'use client';

import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils/cn';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

/** Toast Types */
export type ToastType = 'success' | 'error' | 'warning' | 'info';

/** Toast Position */
export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

/** Toast Options */
export interface ToastOptions {
  /** Unique identifier (auto-generated if not provided) */
  id?: string;
  /** Toast type */
  type?: ToastType;
  /** Toast title */
  title: string;
  /** Optional description */
  description?: string;
  /** Auto-dismiss duration in ms (0 to disable) */
  duration?: number;
  /** Action buttons */
  actions?: Array<{
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary';
  }>;
  /** Show close button */
  closeable?: boolean;
  /** Progress bar for auto-dismiss */
  showProgress?: boolean;
  /** Icon override */
  icon?: React.ReactNode;
}

/** Toast Internal State */
interface Toast extends ToastOptions {
  id: string;
  createdAt: number;
}

/** Toast Context */
interface ToastContextValue {
  toasts: Toast[];
  addToast: (options: ToastOptions) => void;
  removeToast: (id: string) => void;
  clearAll: () => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

/** Toast Provider Props */
export interface ToastProviderProps {
  children: React.ReactNode;
  /** Maximum number of toasts to show - defaults to 5 */
  maxToasts?: number;
  /** Default position for toasts - defaults to 'top-right' */
  position?: ToastPosition;
  /** Default auto-dismiss duration in ms - defaults to 5000 */
  defaultDuration?: number;
}

/**
 * Toast Provider
 */
export function ToastProvider({
  children,
  maxToasts = 5,
  position = 'top-right',
  defaultDuration = 5000,
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timeoutsRef = useRef<Map<string, NodeJS.Timeout>>(new Map());

  const addToast = useCallback((options: ToastOptions) => {
    const id = options.id || `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    setToasts((prev) => {
      const newToasts = [...prev, { ...options, id, createdAt: Date.now() }];
      // Limit number of toasts
      return newToasts.slice(-maxToasts);
    });

    // Auto-dismiss
    const duration = options.duration ?? defaultDuration;
    if (duration > 0) {
      const timeout = setTimeout(() => {
        removeToast(id);
      }, duration);
      timeoutsRef.current.set(id, timeout);
    }

    return id;
  }, [maxToasts, defaultDuration]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
    const timeout = timeoutsRef.current.get(id);
    if (timeout) {
      clearTimeout(timeout);
      timeoutsRef.current.delete(id);
    }
  }, []);

  const clearAll = useCallback(() => {
    setToasts([]);
    timeoutsRef.current.forEach((timeout) => clearTimeout(timeout));
    timeoutsRef.current.clear();
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((timeout) => clearTimeout(timeout));
    };
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast, clearAll }}>
      {children}
      <ToastContainer position={position} />
    </ToastContext.Provider>
  );
}

/**
 * useToast Hook
 */
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

/**
 * Toast Icons
 */
const TOAST_ICONS: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle className="w-5 h-5" />,
  error: <XCircle className="w-5 h-5" />,
  warning: <AlertTriangle className="w-5 h-5" />,
  info: <Info className="w-5 h-5" />,
};

/**
 * Toast Styles
 */
const TOAST_STYLES: Record<ToastType, string> = {
  success: 'border-green-500/50 bg-green-500/10 text-green-400',
  error: 'border-red-500/50 bg-red-500/10 text-red-400',
  warning: 'border-yellow-500/50 bg-yellow-500/10 text-yellow-400',
  info: 'border-blue-500/50 bg-blue-500/10 text-blue-400',
};

/**
 * Toast Container
 */
function ToastContainer({ position }: { position: ToastPosition }) {
  const { toasts, removeToast } = useToast();

  const positionStyles: Record<ToastPosition, string> = {
    'top-left': 'top-4 left-4 items-start',
    'top-center': 'top-4 left-1/2 -translate-x-1/2 items-center',
    'top-right': 'top-4 right-4 items-end',
    'bottom-left': 'bottom-4 left-4 items-start',
    'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2 items-center',
    'bottom-right': 'bottom-4 right-4 items-end',
  };

  return (
    <div className={cn('fixed z-50 flex flex-col gap-2 p-4 pointer-events-none', positionStyles[position])}>
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
        ))}
      </AnimatePresence>
    </div>
  );
}

/**
 * Toast Item
 */
function ToastItem({ toast, onRemove }: { toast: Toast; onRemove: (id: string) => void }) {
  const [isExiting, setIsExiting] = useState(false);
  const [pauseProgress, setPauseProgress] = useState(false);

  const handleRemove = () => {
    setIsExiting(true);
    setTimeout(() => onRemove(toast.id), 300);
  };

  // Keyboard handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleRemove();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toast.id]);

  const type = toast.type ?? 'info';
  const duration = toast.duration ?? 5000;
  const showProgress = toast.showProgress !== false && duration > 0;

  return (
    <motion.div
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      className={cn(
        'pointer-events-auto relative min-w-[320px] max-w-md',
        'border backdrop-blur-xl rounded-lg p-4 shadow-xl',
        'bg-black/80',
        TOAST_STYLES[type]
      )}
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      onMouseEnter={() => setPauseProgress(true)}
      onMouseLeave={() => setPauseProgress(false)}
    >
      {/* Progress bar */}
      {showProgress && (
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 bg-current opacity-50"
          initial={{ width: '100%' }}
          animate={{ width: '0%' }}
          transition={{
            duration: duration / 1000,
            ease: 'linear',
            ...(pauseProgress && { pause: true }),
          }}
        />
      )}

      {/* Content */}
      <div className="flex gap-3">
        {/* Icon */}
        <div className="flex-shrink-0 mt-0.5">{toast.icon ?? TOAST_ICONS[type]}</div>

        {/* Message */}
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-white">{toast.title}</div>
          {toast.description && (
            <p className="mt-1 text-sm text-white/70">{toast.description}</p>
          )}

          {/* Actions */}
          {toast.actions && toast.actions.length > 0 && (
            <div className="mt-3 flex gap-2">
              {toast.actions.map((action, i) => (
                <button
                  key={i}
                  onClick={action.onClick}
                  className={cn(
                    'text-sm font-medium px-3 py-1.5 rounded transition-colors',
                    action.variant === 'primary'
                      ? 'bg-white text-black hover:bg-white/90'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  )}
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Close button */}
        {toast.closeable !== false && (
          <button
            onClick={handleRemove}
            className="flex-shrink-0 text-white/50 hover:text-white transition-colors"
            aria-label="Close notification"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </motion.div>
  );
}

/**
 * Convenience functions for common toast types
 */
export const toast = {
  success: (title: string, options?: Omit<ToastOptions, 'title' | 'type'>) => {
    const context = useContext(ToastContext);
    return context?.addToast({ ...options, title, type: 'success' });
  },
  error: (title: string, options?: Omit<ToastOptions, 'title' | 'type'>) => {
    const context = useContext(ToastContext);
    return context?.addToast({ ...options, title, type: 'error' });
  },
  warning: (title: string, options?: Omit<ToastOptions, 'title' | 'type'>) => {
    const context = useContext(ToastContext);
    return context?.addToast({ ...options, title, type: 'warning' });
  },
  info: (title: string, options?: Omit<ToastOptions, 'title' | 'type'>) => {
    const context = useContext(ToastContext);
    return context?.addToast({ ...options, title, type: 'info' });
  },
};

export default ToastProvider;
