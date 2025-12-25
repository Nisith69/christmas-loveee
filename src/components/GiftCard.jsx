import { Link } from 'react-router-dom'

function GiftCard({ emoji, title, link, image }) {
  return (
    <Link to={link} style={styles.card}>
      <img src={image} alt={title} style={styles.image} />
      <div style={styles.emoji}>{emoji}</div>
      <h3>{title}</h3>
    </Link>
  )
}

const styles = {
  card: {
    background: 'white',
    borderRadius: '16px',
    padding: '15px',
    textDecoration: 'none',
    color: '#333',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '12px',
    marginBottom: '10px',
  },
  emoji: {
    fontSize: '26px',
    marginTop: '5px',
  },
}

export default GiftCard
