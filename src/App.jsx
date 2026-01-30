import { useState, useEffect, useRef } from 'react'
import Desktop from './components/Desktop'
import BootScreen from './components/BootScreen'
import LoginScreen from './components/LoginScreen'
import ShutdownScreen from './components/ShutdownScreen'
import portfolioData from './data/portfolioData'
import './App.css'

function App() {
  const [bootComplete, setBootComplete] = useState(false)
  const [loggedIn, setLoggedIn] = useState(false)
  const [shutdownMode, setShutdownMode] = useState(false)
  const loginSoundRef = useRef(null)
  const logoutSoundRef = useRef(null)

  useEffect(() => {
    // Preload sounds
    loginSoundRef.current = new Audio('/sounds/login.mp3')
    logoutSoundRef.current = new Audio('/sounds/logout.mp3')
  }, [])

  const handleLogin = () => {
    if (loginSoundRef.current) {
      loginSoundRef.current.play().catch(e => console.log('Audio play failed:', e))
    }
    setLoggedIn(true)
  }

  const handleLogout = () => {
    if (logoutSoundRef.current) {
      logoutSoundRef.current.play().catch(e => console.log('Audio play failed:', e))
    }
    setLoggedIn(false)
  }

  const handleShutdown = () => {
    if (logoutSoundRef.current) {
      logoutSoundRef.current.play().catch(e => console.log('Audio play failed:', e))
    }
    setShutdownMode(true)
  }

  const handlePowerOn = () => {
    setShutdownMode(false)
    setBootComplete(false)
    setLoggedIn(false)
  }

  if (shutdownMode) {
    return <ShutdownScreen onPowerOn={handlePowerOn} />
  }

  return (
    <div className="app">
      {!bootComplete ? (
        <BootScreen onBootComplete={() => setBootComplete(true)} />
      ) : !loggedIn ? (
        <LoginScreen onLogin={handleLogin} />
      ) : (
        <Desktop 
          items={portfolioData} 
          onLogout={handleLogout}
          onShutdown={handleShutdown}
        />
      )}
    </div>
  )
}

export default App
