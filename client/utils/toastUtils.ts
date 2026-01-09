import { toast } from "sonner";
import { X } from "lucide-react";

/**
 * Custom toast utilities with auto-dismiss and progress bar
 */

const TOAST_DURATION = 4000; // 4 seconds

/**
 * Show success toast with auto-dismiss
 */
export const showSuccessToast = (message: string) => {
  toast.success(message, {
    duration: TOAST_DURATION,
    action: {
      label: (
        <button className="flex items-center justify-center p-1 hover:bg-white/20 rounded transition-colors">
          <X size={16} />
        </button>
      ),
      onClick: () => {
        // Toast will be dismissed automatically
      },
    },
  });
};

/**
 * Show error toast with auto-dismiss
 */
export const showErrorToast = (message: string) => {
  toast.error(message, {
    duration: TOAST_DURATION,
    action: {
      label: (
        <button className="flex items-center justify-center p-1 hover:bg-white/20 rounded transition-colors">
          <X size={16} />
        </button>
      ),
      onClick: () => {
        // Toast will be dismissed automatically
      },
    },
  });
};

/**
 * Show info toast with auto-dismiss
 */
export const showInfoToast = (message: string) => {
  toast(message, {
    duration: TOAST_DURATION,
    action: {
      label: (
        <button className="flex items-center justify-center p-1 hover:bg-white/20 rounded transition-colors">
          <X size={16} />
        </button>
      ),
      onClick: () => {
        // Toast will be dismissed automatically
      },
    },
  });
};