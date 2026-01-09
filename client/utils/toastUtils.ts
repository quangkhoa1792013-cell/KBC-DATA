import { toast } from "sonner";

/**
 * Custom toast utilities with auto-dismiss
 */

const TOAST_DURATION = 4000; // 4 seconds

/**
 * Show success toast with auto-dismiss
 */
export const showSuccessToast = (message: string) => {
  toast.success(message, {
    duration: TOAST_DURATION,
    closeButton: true,
  });
};

/**
 * Show error toast with auto-dismiss
 */
export const showErrorToast = (message: string) => {
  toast.error(message, {
    duration: TOAST_DURATION,
    closeButton: true,
  });
};

/**
 * Show info toast with auto-dismiss
 */
export const showInfoToast = (message: string) => {
  toast(message, {
    duration: TOAST_DURATION,
    closeButton: true,
  });
};
