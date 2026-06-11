
import { useState } from 'react'
import './Login_Signup.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const validatePassword = (pwd) => {
    const minLength = 8
    const hasUppercase = /[A-Z]/.test(pwd)
    const hasNumber = /[0-9]/.test(pwd)
    const hasSymbol = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd)

    if (pwd.length < minLength) {
      return 'Password must be at least 8 characters long.'
    }
    if (!hasUppercase) {
      return 'Password must contain at least 1 uppercase letter.'
    }
    if (!hasNumber) {
      return 'Password must contain at least 1 number.'
    }
    if (!hasSymbol) {
      return 'Password must contain at least 1 special character (!@#$%^&* etc).'
    }
    return null
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email || !password) {
      setMessage('Please enter both email and password.')
      return
    }

    const passwordError = validatePassword(password)
    if (passwordError) {
      setMessage(passwordError)
      return
    }

    setMessage(`Logging in with ${email}`)
    // Add real authentication logic here.
  }

  return (
    <div className="app-shell">
      <div className="login-panel">
        <div className="brand-area">
          <h1>facebook</h1>
          <p>Connect with friends and the world around you on Facebook.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email address or phone number"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <button type="submit">Log In</button>

          {message && <div className="message">{message}</div>}

          <div className="actions">
            <a href="#">Forgot password?</a>
            <button type="button" className="create-account">
              Create new account
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login
