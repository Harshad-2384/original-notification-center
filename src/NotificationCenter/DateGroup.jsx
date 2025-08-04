import React from "react";
import { formatDate } from "../notificationData";
import NotificationItem from "./NotificationItem";

const DateGroup = ({ date, notifications, onMarkAsRead }) => (
  <div className="date-group">
    <div className="date-header">{formatDate(date)}</div>
    {notifications.map((notification) => (
      <NotificationItem
        key={notification.id}
        notification={notification}
        onMarkAsRead={onMarkAsRead}
      />
    ))}
  </div>
);

export default DateGroup;
