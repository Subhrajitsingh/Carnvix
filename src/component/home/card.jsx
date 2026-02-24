const Card = () => {
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <div style={cardStyle}>
        <h4>Total Customers</h4>
        <h2>1200</h2>
      </div>

      <div style={cardStyle}>
        <h4>Active Customers</h4>
        <h2>980</h2>
      </div>

      <div style={cardStyle}>
        <h4>New Customers</h4>
        <h2>85</h2>
      </div>

      <div style={cardStyle}>
        <h4>Blocked Customers</h4>
        <h2>12</h2>
      </div>
    </div>
  );
};

const cardStyle = {
  padding: "20px",
  backgroundColor: "#f3f4f6",
  borderRadius: "8px",
  width: "200px",
};

export default Card;
