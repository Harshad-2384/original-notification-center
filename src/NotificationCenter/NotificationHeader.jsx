import React from "react";
import { Bell, CheckCheck } from "lucide-react";

const NotificationHeader = ({ unreadCount, markAllAsRead }) => (
  <div className="panel-header">
    <h2 className="panel-title">
      <Bell size={20} color="#667eea" />
      Notifications
    </h2>
    <button
      className="mark-all-btn"
      onClick={markAllAsRead}
      disabled={unreadCount === 0}
    >
      <CheckCheck size={16} />
      Mark all read
    </button>
  </div>
);

export default NotificationHeader;
