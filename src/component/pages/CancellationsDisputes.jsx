import React from "react";
import CommonTable from "../../common/CommonTable";
import PageHeader from "../../common/PageHeader";
import ActionButtons from "../../common/ActionButton";

const CancellationAndDisputes = () => {
  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Status", accessor: "status" },
    { header: "Actions", accessor: "actions" },
  ];

  const data = [
    {
      id: "#1",
      name: "Sample User 1",
      status: (
        <span className="badge rounded-pill px-3 py-2 text-success bg-success bg-opacity-25">
          Active
        </span>
      ),
      actions: (
        <ActionButtons
          onView={() => console.log("View 1")}
          onDisable={() => console.log("Disable 1")}
        />
      ),
    },
    {
      id: "#2",
      name: "Sample User 2",
      status: (
        <span className="badge rounded-pill px-3 py-2 text-success bg-success bg-opacity-25">
          Active
        </span>
      ),
      actions: (
        <ActionButtons
          onView={() => console.log("View 2")}
          onDisable={() => console.log("Disable 2")}
        />
      ),
    },
  ];

  return (
    <div
      className="container-fluid py-4"
      style={{ backgroundColor: "#f5f7fb", minHeight: "100vh" }}
    >
      {/* ===== Top Header ===== */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Cancellation And Disputes</h2>

        <div className="d-flex align-items-center gap-3">
          <input
            type="text"
            className="form-control shadow-sm"
            placeholder="Search users..."
            style={{ width: "250px", borderRadius: "10px" }}
          />
          <div
            className="rounded-circle bg-secondary"
            style={{ width: "42px", height: "42px" }}
          ></div>
        </div>
      </div>

      {/* ===== Card Section ===== */}
      <div
        className="card border-0 shadow-sm rounded-4"
        style={{ padding: "10px" }}
      >
        <div className="card-body p-4">
          
          {/* Card Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="fw-bold mb-0">Cancellation And Disputes</h5>

            <button className="btn btn-primary px-4 py-2 rounded-3 shadow-sm">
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

export default CancellationAndDisputes;
