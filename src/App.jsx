import React, { useState } from 'react';
import './App.css';

function App() {
  const [isLogin, setIsLogin] = useState(true);

  const handleGoogleLogin = () => {
    // აქ აუცილებლად ჩასვი შენი Render-ის ბექენდის რეალური ლინკი
    window.location.href = "https://your-backend-api.onrender.com/auth/google";
  };

  const handleDiscordLogin = () => {
    window.location.href = "https://your-backend-api.onrender.com/auth/discord";
  };

  return (
    <div className="auth-wrapper">
      <div className="bg-animation">
        <div className="cube cube-1"></div>
        <div className="cube cube-2"></div>
      </div>

      <div className="auth-card">
        <h2>{isLogin ? 'Login' : 'Create Account'}</h2>
        
        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
          {!isLogin && (
            <input type="text" placeholder="Full Name" required className="input-field" />
          )}
          <input type="email" placeholder="Email Address" required className="input-field" />
          <input type="password" placeholder="Password" required className="input-field" />
          
          <button type="submit" className="main-btn">
            {isLogin ? 'LOG IN' : 'SIGN UP'}
          </button>
        </form>

        <div className="divider"><span>OR</span></div>

        <div className="social-group">
          <button onClick={handleGoogleLogin} className="s-btn google">Google</button>
          <button onClick={handleDiscordLogin} className="s-btn discord">Discord</button>
        </div>

        <p className="toggle-text" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "New user? Create an account" : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
}

export default App;