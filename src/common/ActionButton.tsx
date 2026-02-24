import React from "react";

const ActionButtons = ({ onView, onDisable }) => {
  return (
    <>
      <button
        className="btn btn-link text-primary p-0 me-3"
        onClick={onView}
      >
        View
      </button>

      <button
        className="btn btn-link text-danger p-0"
        onClick={onDisable}
      >
        Disable
      </button>
    </>
  );
};

export default ActionButtons;
