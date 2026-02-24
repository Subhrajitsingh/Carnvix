import React from "react";
import CommonTable from "../../common/CommonTable";

const Users = () => {

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    {
      header: "Status",
      render: (row) => (
        <span
          className={`badge rounded-pill px-3 py-2 ${
            row.status === "Active"
              ? "bg-success-subtle text-success"
              : "bg-danger-subtle text-danger"
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      header: "Actions",
      className: "text-end",
      render: () => (
        <div className="d-flex justify-content-end gap-3">
          <span
            className="text-primary fw-medium"
            style={{ cursor: "pointer" }}
          >
            View
          </span>
          <span
            className="text-danger fw-medium"
            style={{ cursor: "pointer" }}
          >
            Disable
          </span>
        </div>
      ),
    },
  ];

  const data = [
    { id: "#1", name: "Sample User 1", status: "Active" },
    { id: "#2", name: "Sample User 2", status: "Active" },
    { id: "#3", name: "Sample User 3", status: "Active" },
    { id: "#4", name: "Sample User 4", status: "Active" },
    { id: "#5", name: "Sample User 5", status: "Active" },
  ];

  return (
    <div className="container-fluid bg-light min-vh-100 p-4">

      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
        <h3 className="fw-bold mb-2">Users</h3>

        <div className="d-flex align-items-center gap-3">
          <input
            type="text"
            className="form-control shadow-sm"
            placeholder="Search users..."
            style={{ maxWidth: "250px" }}
          />
          <div
            className="rounded-circle bg-secondary shadow-sm"
            style={{ width: "40px", height: "40px" }}
          ></div>
        </div>
      </div>

      {/* Main Card */}
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">

          {/* Top Section */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="fw-bold mb-0">Users Management</h5>

            <button className="btn btn-primary px-4 rounded-3 shadow-sm">
              Add New
            </button>
          </div>

          {/* Table */}
          <CommonTable columns={columns} data={data} />

        </div>
      </div>

    </div>
  );
};

export default Users;
