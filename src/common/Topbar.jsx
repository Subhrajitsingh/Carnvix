const TopBar = () => {
  const pages = [
    "Dashboard",
    "Dashboard",
    "Profile",
    "Settings",
    "Logout",
  ];

  return (
    <div style={styles.topbar}>
      <h2 style={styles.logo}>MyApp</h2>

      <ul style={styles.menu}>
        {pages.map((page) => (
          <li key={page} style={styles.item}>
            {page}
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  topbar: {
    height: "60px",
    backgroundColor: "#111827",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    padding: "0 20px",
    justifyContent: "space-between",
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold",
  },
  menu: {
    listStyle: "none",
    display: "flex",
    gap: "20px",
    margin: 0,
    padding: 0,
  },
  item: {
    cursor: "pointer",
  },
};

export default TopBar;
