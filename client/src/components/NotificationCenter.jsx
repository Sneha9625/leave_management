import { Bell, X, CheckCircle, AlertCircle, Info, XCircle } from "lucide-react";
import { useState } from "react";
function NotificationCenter({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onDelete
}) {
  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;
  const getIcon = (type) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "warning":
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      case "error":
        return <XCircle className="w-5 h-5 text-red-600" />;
      case "info":
        return <Info className="w-5 h-5 text-blue-600" />;
      default:
        return <Info className="w-5 h-5 text-gray-600" />;
    }
  };
  const getBgColor = (type) => {
    switch (type) {
      case "success":
        return "bg-green-50 border-green-200";
      case "warning":
        return "bg-yellow-50 border-yellow-200";
      case "error":
        return "bg-red-50 border-red-200";
      case "info":
        return "bg-blue-50 border-blue-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };
  return <div className="relative">
      <button
    onClick={() => setIsOpen(!isOpen)}
    className="relative p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
  >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
            {unreadCount}
          </span>}
      </button>

      {isOpen && <>
          <div
    className="fixed inset-0 z-10"
    onClick={() => setIsOpen(false)}
  />
          <div className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-2xl border border-gray-200 z-20 max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold">Notifications</h3>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && <button
    onClick={onMarkAllAsRead}
    className="text-sm text-indigo-600 hover:text-indigo-700"
  >
                    Mark all read
                  </button>}
                <button
    onClick={() => setIsOpen(false)}
    className="text-gray-400 hover:text-gray-600"
  >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto flex-1">
              {notifications.length === 0 ? <div className="p-8 text-center text-gray-500">
                  <Bell className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p>No notifications</p>
                </div> : <div className="divide-y divide-gray-200">
                  {notifications.map((notification) => <div
    key={notification.id}
    className={`p-4 hover:bg-gray-50 transition-colors ${!notification.read ? "bg-blue-50/50" : ""}`}
  >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-0.5">
                          {getIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm ${!notification.read ? "font-medium" : ""}`}>
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {notification.timestamp}
                          </p>
                          {notification.actionLabel && notification.onAction && <button
    onClick={notification.onAction}
    className="text-xs text-indigo-600 hover:text-indigo-700 mt-2"
  >
                              {notification.actionLabel}
                            </button>}
                        </div>
                        <div className="flex items-center gap-2">
                          {!notification.read && <button
    onClick={() => onMarkAsRead(notification.id)}
    className="text-xs text-gray-500 hover:text-gray-700"
  >
                              Mark read
                            </button>}
                          <button
    onClick={() => onDelete(notification.id)}
    className="text-gray-400 hover:text-gray-600"
  >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>)}
                </div>}
            </div>
          </div>
        </>}
    </div>;
}
export {
  NotificationCenter
};
