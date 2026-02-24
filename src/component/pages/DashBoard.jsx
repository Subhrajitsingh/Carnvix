import React from "react";
import CommonTable from "../../common/CommonTable";

const DashBoard = () => {

  // Table Columns
  const columns = [
    { header: "Booking ID", accessor: "id" },
    { header: "User", accessor: "user" },
    { header: "Service", accessor: "service" },
    {
      header: "Status",
      render: (row) => (
        <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">
          {row.status}
        </span>
      ),
    },
    {
      header: "Action",
      className: "text-end",
      render: () => (
        <span className="text-primary text-decoration-none" style={{ cursor: "pointer" }}>
          View
        </span>
      ),
    },
  ];

  // Table Data
  const data = [
    { id: "#BK1", user: "User 1", service: "Wedding", status: "Completed" },
    { id: "#BK2", user: "User 2", service: "Wedding", status: "Completed" },
    { id: "#BK3", user: "User 3", service: "Wedding", status: "Completed" },
    { id: "#BK4", user: "User 4", service: "Wedding", status: "Completed" },
  ];

  return (
    <div className="container-fluid bg-light min-vh-100 p-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
        <h3 className="fw-bold mb-2">Dashboard</h3>

        <div className="d-flex align-items-center gap-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search anything..."
            style={{ maxWidth: "250px" }}
          />
          <div
            className="rounded-circle bg-secondary"
            style={{ width: "40px", height: "40px" }}
          ></div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="row g-4 mb-4">
        {[
          { title: "Total Bookings", value: "1,245" },
          { title: "Completed", value: "1,045" },
          { title: "Cancelled", value: "200" },
          { title: "Revenue", value: "₹ 85,000" },
        ].map((item, index) => (
          <div key={index} className="col-12 col-sm-6 col-lg-3">
            <div className="card shadow-sm border-0 rounded-4 p-3 h-100">
              <p className="text-muted mb-2">{item.title}</p>
              <h4 className="fw-bold">{item.value}</h4>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Bookings */}
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body">
          <h5 className="fw-bold mb-3">Recent Bookings</h5>

          <CommonTable columns={columns} data={data} />

        </div>
      </div>

    </div>
  );
};

export default DashBoard;
