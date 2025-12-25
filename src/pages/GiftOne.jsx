import { useNavigate } from 'react-router-dom'

function GiftOne() {
  const navigate = useNavigate()

  return (
    <div style={styles.page}>
      <h1>🎁 Gift For My Love</h1>
      <p>
        Saniaa ❤️ <br /><br />
        You are the reason behind my smile.  
        This Christmas, I just want to remind you  
        how deeply I love you 💖
      </p>

      <button onClick={() => navigate('/')}>⬅ Back</button>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #ff758c, #ff7eb3)',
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

export default GiftOne
