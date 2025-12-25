import GiftCard from "../components/GiftCard";

function Home() {
  return (
    <div style={styles.outer}>
      <div style={styles.snow}></div>

      <img
        src="https://cdn.pixabay.com/photo/2023/12/02/09/54/santa-8425310_1280.jpg"
        alt="Santa"
        style={styles.santa}
      />

      <img
        src="https://imgs.search.brave.com/rM41uIOlH5ZIbIu4vH8h-pN_gsK2xmA92rhIEtXg-IU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTMv/NjUxLzMwMy9zbWFs/bC9iZWF1dGlmdWwt/Y2hyaXN0bWFzLXRy/ZWUtd2l0aC1jb2xv/cmZ1bC1iYXVibGVz/LW9uLXRyYW5zcGFy/ZW50LWJhY2tncm91/bmQtZnJlZS1wbmcu/cG5n"
        alt="Tree"
        style={styles.tree}
      />

      <div style={styles.container}>
        <h1 style={styles.title}>🎄 Merry Christmas Saniaa ❤️</h1>
        <p style={styles.subtitle}>
          This Christmas and forever, it’s only you in my heart ❤️
        </p>

        <div style={styles.grid}>
          <GiftCard
            emoji="🎁"
            title="My First Love"
            link="/gift-1"
            image="/gift1.jpg"
          />
          <GiftCard
            emoji="💌"
            title="Forever Us"
            link="/gift-2"
            image="/gift2.jpg"
          />
          <GiftCard
            emoji="🌹"
            title="My Heart"
            link="/gift-3"
            image="/gift3.jpg"
          />
        </div>
      </div>
    </div>
  );
}

const styles = {
  outer: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
  },
  container: {
    width: "100%",
    maxWidth: "480px",
    textAlign: "center",
    color: "white",
    padding: "20px",
    zIndex: 2,
  },
  title: {
    fontSize: "32px",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "18px",
    marginBottom: "35px",
    opacity: 0.9,
  },
  grid: {
    display: "grid",
    gap: "20px",
  },

  santa: {
    position: "absolute",
    bottom: "20px",
    right: "20px",
    width: "120px",
    zIndex: 1,
  },


  tree: {
    position: "absolute",
    bottom: "0",
    left: "20px",
    width: "140px",
    zIndex: 1,
  },

 
  snow: {
    position: "absolute",
    inset: 0,
    backgroundImage:
      "url(https://imgs.search.brave.com/uiiVnkbpqfHUs_6ejfXrZfuYvJU7aNZpYM0A2B-U7jw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTkv/OTUwLzU1OC9zbWFs/bC9zbm93Zmxha2Vz/LW9uLWEtdHJhbnNw/YXJlbnQtYmFja2dy/b3VuZC1wbmcucG5n)",
    opacity: 0.3,
    animation: "snow 25s linear infinite",
    pointerEvents: "none",
    zIndex: 0,
  },
};

export default Home;
