import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import '../auth.form.scss'

const Login = () => {
    const { loading, handleLogin } = useAuth()
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        const success = await handleLogin({ email, password })
        if (success) navigate('/')
    }

    if (loading) {
        return (
            <main className='loading-screen'>
                <h1>Logging you in...</h1>
            </main>
        )
    }

    return (
        <main>
            <div className="form-container">
                <div className="form-brand">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ff2d78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" /></svg>
                    <span>InterviewAI</span>
                </div>
                <h1>Welcome back</h1>
                <p className="form-subtitle">Sign in to access your interview strategies.</p>

                <form onSubmit={handleSubmit}>

                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            onChange={(e) => { setEmail(e.target.value) }}
                            type="email" id="email" name='email' placeholder='you@example.com' required />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            onChange={(e) => { setPassword(e.target.value) }}
                            type="password" id="password" name='password' placeholder='Min 6 characters' required />
                    </div>

                    <button className='button primary-button' disabled={!email || !password || loading}>Sign In</button>

                </form>

                <p>Don't have an account? <Link to={"/register"}>Create one</Link></p>
            </div>
        </main>
    )
}

export default Login