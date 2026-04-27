import './AuthPage.css';

function AuthPage({
  mode,
  email,
  password,
  name,
  error,
  onModeChange,
  onEmailChange,
  onPasswordChange,
  onNameChange,
  onSubmit,
}) {
  const isRegister = mode === 'register';

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>{isRegister ? 'Create account' : 'Sign in'}</h2>
        <p className="auth-subtitle">
          {isRegister
            ? 'Make a new account to start shopping.'
            : 'Welcome back. Sign in to continue.'}
        </p>

        <div className="auth-switch">
          <button
            type="button"
            className={mode === 'login' ? 'active' : ''}
            onClick={() => onModeChange('login')}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === 'register' ? 'active' : ''}
            onClick={() => onModeChange('register')}
          >
            Register
          </button>
        </div>

        <form className="auth-form" onSubmit={onSubmit}>
          {isRegister && (
            <label>
              <span>Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => onNameChange(e.target.value)}
                placeholder="Your name"
              />
            </label>
          )}

          <label>
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => onEmailChange(e.target.value)}
              placeholder="you@example.com"
            />
          </label>

          <label>
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => onPasswordChange(e.target.value)}
              placeholder="Enter your password"
            />
          </label>

          <button type="submit" className="auth-submit">
            {isRegister ? 'Create account' : 'Sign in'}
          </button>
        </form>

        {error && <p className="auth-error">{error}</p>}

        <p className="auth-hint">
          Starter file only: connect state, validation, and storage in `App.js`.
        </p>
      </div>
    </div>
  );
}

export default AuthPage;
