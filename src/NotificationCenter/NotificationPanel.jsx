import React from "react";
import NotificationHeader from "./NotificationHeader";
import NotificationsContainer from "./NotificationsContainer";

const NotificationPanel = ({
  isOpen,
  unreadCount,
  groupedNotifications,
  markAsRead,
  markAllAsRead,
}) => (
  <div className={`notification-panel ${isOpen ? "visible" : "hidden"}`}>
    <NotificationHeader
      unreadCount={unreadCount}
      markAllAsRead={markAllAsRead}
    />
    <NotificationsContainer
      groupedNotifications={groupedNotifications}
      markAsRead={markAsRead}
    />
    {/* Footer */}
    <div className="see-all-btn">
      <a href="#" className="see-all-link">
        See all incoming activity
      </a>
    </div>
  </div>
);

export default NotificationPanel;
