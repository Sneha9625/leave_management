import { AlertTriangle, Eye, Monitor, Activity, Shield } from "lucide-react";
function AntiCheatMonitor({
  tabSwitchCount,
  isFullscreen,
  timeElapsed,
  totalTime
}) {
  const getAlertLevel = () => {
    if (tabSwitchCount >= 3) return "critical";
    if (tabSwitchCount >= 1) return "warning";
    return "normal";
  };
  const alertLevel = getAlertLevel();
  return <div className="fixed bottom-4 right-4 bg-white rounded-xl shadow-2xl border border-gray-200 p-4 w-80 z-50">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-5 h-5 text-indigo-600" />
        <h3 className="font-semibold">Test Monitoring</h3>
      </div>

      <div className="space-y-3">
        {
    /* Tab Switch Counter */
  }
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2">
            <Monitor className="w-4 h-4 text-gray-600" />
            <span className="text-sm text-gray-700">Tab Switches</span>
          </div>
          <div className="flex items-center gap-2">
            <span
    className={`text-lg font-bold ${alertLevel === "critical" ? "text-red-600" : alertLevel === "warning" ? "text-yellow-600" : "text-green-600"}`}
  >
              {tabSwitchCount}
            </span>
            {tabSwitchCount > 0 && <AlertTriangle
    className={`w-4 h-4 ${alertLevel === "critical" ? "text-red-600" : "text-yellow-600"}`}
  />}
          </div>
        </div>

        {
    /* Fullscreen Status */
  }
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-gray-600" />
            <span className="text-sm text-gray-700">Fullscreen</span>
          </div>
          <span
    className={`text-sm font-medium ${isFullscreen ? "text-green-600" : "text-red-600"}`}
  >
            {isFullscreen ? "Active" : "Inactive"}
          </span>
        </div>

        {
    /* Time Progress */
  }
        <div className="p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">Time Remaining</span>
            </div>
            <span className="text-sm font-medium">
              {Math.floor((totalTime - timeElapsed) / 60)}m {(totalTime - timeElapsed) % 60}s
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
    className="bg-indigo-600 h-2 rounded-full transition-all"
    style={{
      width: `${Math.min(100, timeElapsed / totalTime * 100)}%`
    }}
  />
          </div>
        </div>

        {
    /* Alert Message */
  }
        {alertLevel !== "normal" && <div
    className={`p-3 rounded-lg border ${alertLevel === "critical" ? "bg-red-50 border-red-200" : "bg-yellow-50 border-yellow-200"}`}
  >
            <p
    className={`text-xs ${alertLevel === "critical" ? "text-red-800" : "text-yellow-800"}`}
  >
              {alertLevel === "critical" ? "\u26A0\uFE0F Multiple violations detected. This test may be flagged for review." : "\u26A0\uFE0F Tab switching detected. Please remain on this page."}
            </p>
          </div>}
      </div>
    </div>;
}
export {
  AntiCheatMonitor
};
