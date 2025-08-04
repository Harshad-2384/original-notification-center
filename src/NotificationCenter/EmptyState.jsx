import React from "react";
import { Bell } from "lucide-react";

const EmptyState = () => (
  <div className="empty-state">
    <Bell size={48} color="#e2e8f0" />
    <p>No notifications yet</p>
  </div>
);

export default EmptyState;
