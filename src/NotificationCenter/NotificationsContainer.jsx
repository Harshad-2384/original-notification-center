import React from "react";
import EmptyState from "./EmptyState";
import DateGroup from "./DateGroup";

const NotificationsContainer = ({ groupedNotifications, markAsRead }) => {
  const hasNotifications = Object.keys(groupedNotifications).length > 0;

  return (
    <div className="notifications-container">
      {!hasNotifications ? (
        <EmptyState />
      ) : (
        Object.entries(groupedNotifications).map(([date, notifications]) => (
          <DateGroup
            key={date}
            date={date}
            notifications={notifications}
            onMarkAsRead={markAsRead}
          />
        ))
      )}
    </div>
  );
};

export default NotificationsContainer;
