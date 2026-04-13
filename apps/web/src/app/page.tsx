export default function Home() {
  return (
    <main style={styles.container}>
      <h1 style={styles.title}>StretchFlow</h1>

      <p style={styles.subtitle}>
        Pre-workout warm-up.
        <br />
        Post-workout recovery.
      </p>

      <div style={styles.buttonGroup}>
        <button style={styles.primaryButton}>Start</button>

        <button style={styles.secondaryButton}>View Sample Routine</button>
      </div>

      <div style={styles.sports}>
        <p>Supported Sports</p>
        <ul>
          <li>Running</li>
          <li>Strength Training</li>
          <li>Basketball</li>
        </ul>
      </div>
    </main>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "center",
    alignItems: "center",
    background: "#0f172a",
    color: "#ffffff",
    textAlign: "center" as const,
  },

  title: {
    fontSize: "56px",
    fontWeight: "700",
    marginBottom: "20px",
  },

  subtitle: {
    fontSize: "18px",
    color: "#cbd5f5",
    marginBottom: "40px",
  },

  buttonGroup: {
    display: "flex",
    gap: "16px",
    marginBottom: "40px",
  },

  primaryButton: {
    background: "#4f46e5",
    color: "#fff",
    padding: "12px 30px",
    borderRadius: "10px",
    border: "none",
    fontSize: "16px",
    cursor: "pointer",
  },

  secondaryButton: {
    background: "transparent",
    color: "#4f46e5",
    padding: "12px 30px",
    borderRadius: "10px",
    border: "1px solid #4f46e5",
    fontSize: "16px",
    cursor: "pointer",
  },

  sports: {
    marginTop: "20px",
    color: "#cbd5f5",
  },
};
