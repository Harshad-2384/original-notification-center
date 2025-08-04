import React, { useState } from "react";
import { Bell } from "lucide-react";
import {
  initialNotifications,
  groupNotificationsByDate,
  getUnreadCount,
} from "../notificationData";
import NotificationPanel from "./NotificationPanel";
import "./NotificationCenter.css";

const NotificationCenter = () => {
  const [isOpen, setIsOpen] = useState(true); // starting isopen=true;
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = getUnreadCount(notifications);
  const groupedNotifications = groupNotificationsByDate(notifications);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({ ...notification, isRead: true }))
    );
  };

  const togglePanel = () => setIsOpen(isOpen);

  return (
    <div className="notification-wrapper">
      {/* Toggle Button */}
      <button
        className="notification-toggle"
        onClick={togglePanel}
        aria-label="Toggle notifications"
      >
        <Bell size={24} color="#667eea" />
        {unreadCount > 0 && (
          <span className="notification-badge">{unreadCount}</span>
        )}
      </button>
      <NotificationPanel
        isOpen={isOpen}
        unreadCount={unreadCount}
        groupedNotifications={groupedNotifications}
        markAsRead={markAsRead}
        markAllAsRead={markAllAsRead}
      />
    </div>
  );
};
export default NotificationCenter;
