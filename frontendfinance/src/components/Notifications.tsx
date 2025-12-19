import { Bell, AlertCircle, CheckCircle, Info } from "lucide-react";
import { Notification } from "../App";

interface Props {
  notifications: Notification[];
}

export function Notifications({ notifications }: Props) {
  if (!notifications.length) return null;

  const icon = (t: Notification["type"]) =>
    t === "success" ? <CheckCircle className="w-5 h-5 text-green-600" /> :
    t === "warning" ? <AlertCircle className="w-5 h-5 text-yellow-600" /> :
    <Info className="w-5 h-5 text-blue-600" />;

  return (
    <div className="mb-6">
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex items-center gap-2 mb-3">
          <Bell className="w-5 h-5 text-indigo-600" />
          <h3>Повідомлення</h3>
          <span className="bg-indigo-100 px-2 rounded-full">
            {notifications.length}
          </span>
        </div>

        <div className="space-y-2 max-h-40 overflow-y-auto">
          {notifications.slice(0, 3).map(n => (
            <div key={n.id} className="flex gap-3 p-3 border rounded-lg">
              {icon(n.type)}
              <div>
                <p>{n.message}</p>
                <p className="text-xs text-gray-500">
                  {new Date(n.date).toLocaleString("uk-UA")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
