import React from "react";

const NotificationItem = ({ notification, onMarkAsRead }) => {
  const handleClick = () => {
    if (!notification.isRead) {
      onMarkAsRead(notification.id);
    }
  };

  return (
    <div
      className={`notification-item ${!notification.isRead ? "unread" : ""}`}
      onClick={handleClick}
    >
      <div className="notification-content">
        <img
          src={notification.avatar}
          alt={notification.user}
          className="avatar"
        />
        <div className="notification-text">
          <h4 className="user-name">{notification.user}</h4>
          <p className="message">{notification.message}</p>
          <span className="timestamp">{notification.timestamp}</span>
        </div>
      </div>
      <div
        className={`read-indicator ${
          notification.isRead ? "hidden" : "visible"
        }`}
      ></div>
    </div>
  );
};

export default NotificationItem;
