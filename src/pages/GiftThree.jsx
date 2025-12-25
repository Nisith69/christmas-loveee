import { useNavigate } from 'react-router-dom'

function GiftThree() {
  const navigate = useNavigate()

  return (
    <div style={styles.page}>
      <h1>🌹 Forever Us</h1>
      <p>
        No matter where life takes us,  
        my heart will always choose you 💕
      </p>

      <button onClick={() => navigate('/')}>⬅ Back</button>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #11998e, #38ef7d)',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    padding: '20px',
    gap: '25px',
  },
}

export default GiftThree
