import React from "react";

const PageHeader = ({ title, buttonText, onAdd }) => {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      <h4 className="fw-semibold">{title}</h4>

      <div className="d-flex align-items-center gap-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search anything..."
          style={{ width: "250px" }}
        />

        {buttonText && (
          <button
            className="btn btn-primary px-4 rounded-3"
            onClick={onAdd}
          >
            {buttonText}
          </button>
        )}

        <div
          className="rounded-circle bg-light"
          style={{ width: "40px", height: "40px" }}
        ></div>
      </div>
    </div>
  );
};

export default PageHeader;
