import { useEffect } from "react";
import { CheckCircle, XCircle, AlertCircle, X } from "lucide-react";
function Toast({ toast, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(toast.id);
    }, 5e3);
    return () => clearTimeout(timer);
  }, [toast.id, onClose]);
  const icons = {
    success: <CheckCircle className="w-5 h-5" />,
    error: <XCircle className="w-5 h-5" />,
    warning: <AlertCircle className="w-5 h-5" />,
    info: <AlertCircle className="w-5 h-5" />
  };
  const styles = {
    success: "bg-green-50 border-green-200 text-green-800",
    error: "bg-red-50 border-red-200 text-red-800",
    warning: "bg-yellow-50 border-yellow-200 text-yellow-800",
    info: "bg-blue-50 border-blue-200 text-blue-800"
  };
  return <div
    className={`flex items-center justify-between p-4 rounded-lg border-2 shadow-lg ${styles[toast.type]} min-w-[320px] max-w-md animate-slide-in`}
  >
      <div className="flex items-center">
        {icons[toast.type]}
        <span className="ml-3">{toast.message}</span>
      </div>
      <button
    onClick={() => onClose(toast.id)}
    className="ml-4 hover:opacity-70 transition-opacity"
  >
        <X className="w-4 h-4" />
      </button>
    </div>;
}
function ToastContainer({ toasts, onClose }) {
  return <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => <Toast key={toast.id} toast={toast} onClose={onClose} />)}
    </div>;
}
export {
  Toast,
  ToastContainer
};
