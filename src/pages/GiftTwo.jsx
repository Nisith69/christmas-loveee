import { useNavigate } from "react-router-dom";

function GiftTwo() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <h1>💌 A Love Note</h1>
      <p>
        Every moment with you feels magical ✨ You are my today and all my
        tomorrows ❤️
      </p>

      <button onClick={() => navigate("/")}>⬅ Back</button>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "20px",
    gap: "25px",
  },
};

export default GiftTwo;
