import { useState } from 'react'
import './Login_Signup.css'

const months = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
]

function Signup() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [month, setMonth] = useState('Jan')
  const [day, setDay] = useState('1')
  const [year, setYear] = useState('2000')
  const [gender, setGender] = useState('Female')
  const [message, setMessage] = useState('')

  const validateForm = () => {
    if (!firstName || !lastName || !email || !password) {
      return 'Please complete all of the fields.'
    }

    if (password.length < 6) {
      return 'Password must be at least 6 characters long.'
    }

    return ''
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const error = validateForm()
    if (error) {
      setMessage(error)
      return
    }

    setMessage(`Welcome, ${firstName}! Your Facebook account has been created.`)
  }

  const yearOptions = Array.from({ length: 60 }, (_, index) => String(2025 - index))
  const dayOptions = Array.from({ length: 31 }, (_, index) => String(index + 1))

  return (
    <div className="app-shell">
      <div className="signup-panel">
        <div className="signup-brand">
          <h1>facebook</h1>
          <p>Facebook helps you connect and share with the people in your life.</p>
        </div>

        <div className="signup-card">
          <h2>Create a new account</h2>
          <p>It's quick and easy.</p>

          <form className="signup-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <input
                type="text"
                placeholder="First name"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
              />
              <input
                type="text"
                placeholder="Last name"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
              />
            </div>

            <input
              type="email"
              placeholder="Mobile number or email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <input
              type="password"
              placeholder="New password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />



            <div className="birthday-row">
              <select value={month} onChange={(event) => setMonth(event.target.value)}>
                {months.map((monthName) => (
                  <option key={monthName} value={monthName}>
                    {monthName}
                  </option>
                ))}
              </select>
              <select value={day} onChange={(event) => setDay(event.target.value)}>
                {dayOptions.map((dayNumber) => (
                  <option key={dayNumber} value={dayNumber}>
                    {dayNumber}
                  </option>
                ))}
              </select>
              <select value={year} onChange={(event) => setYear(event.target.value)}>
                {yearOptions.map((yearValue) => (
                  <option key={yearValue} value={yearValue}>
                    {yearValue}
                  </option>
                ))}
              </select>
            </div>

            <div className="gender-group">
              {['Female', 'Male', 'Custom'].map((option) => (
                <label key={option}>
                  <input
                    type="radio"
                    name="gender"
                    value={option}
                    checked={gender === option}
                    onChange={(event) => setGender(event.target.value)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>

            <button type="submit">Sign Up</button>

            {message && <div className="message">{message}</div>}

            <p className="terms">
              By clicking Sign Up, you agree to our <a href="#">Terms</a>, <a href="#">Privacy Policy</a> and <a href="#">Cookies Policy</a>.
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Signup
