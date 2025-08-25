// export default App
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
// import './App.css';

function App() {
  const [showSignUp, setShowSignUp] = useState(false);
  const navigate = useNavigate();
  // SignUp form state
  const [signUpData, setSignUpData] = useState({ 
    name: '', 
    email: '', 
    age: '', 
    password: '' 
  });
  // SignIn form state
  const [signInData, setSignInData] = useState({ 
    email: '', 
    password: '' 
  });
  // Loading and error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignUpChange = (e) => {
    const { name, value } = e.target;
    setSignUpData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignInChange = (e) => {
    const { name, value } = e.target;
    setSignInData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignUpSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await axios.post('http://localhost:5000/signup', signUpData);
      if (response.data && response.data.token) {
        localStorage.setItem('token', response.data.token);
        alert('Signup successful!');
        navigate('/home'); // Redirect to home after successful signup
      } else {
        alert('Signup successful, but no token received.');
        navigate('/home');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Please try again.');
      console.error('Signup error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSignInSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await axios.post('http://localhost:5000/login', signInData);
      if (response.data && response.data.token) {
        localStorage.setItem('token', response.data.token);
        alert('Login successful!');
        navigate('/home'); // Redirect to home after successful login
      } else {
        setError('Login failed: No token received.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  console.log(localStorage.getItem('token'));

  return (
    <div style={{
      minWidth: '100vw',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(120deg, #355C7D, #6C5B7B, #C06C84)',
    }}>
      <div style={{
        background: 'rgba(255,255,255,0.08)',
        borderRadius: 16,
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        padding: '50px',
        width: 500,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <div style={{ marginBottom: 24 }}>
          <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="avatar" style={{ width: 80, height: 80, borderRadius: '50%', background: '#fff', boxShadow: '0 2px 8px #0002' }} />
        </div>
        {error && <div style={{ color: '#e74c3c', marginBottom: 12 }}>{error}</div>}
        {showSignUp ? (
          <form style={{ width: '100%' }} onSubmit={handleSignUpSubmit}>
            <div style={{ marginBottom: 16 }}>
              <input type="text" name="name" placeholder="Name" value={signUpData.name} onChange={handleSignUpChange} style={inputStyle} required />
            </div>
            <div style={{ marginBottom: 16 }}>
              <input type="email" name="email" placeholder="Email" value={signUpData.email} onChange={handleSignUpChange} style={inputStyle} required />
            </div>
            <div style={{ marginBottom: 16 }}>
              <input type="number" name="age" placeholder="Age" value={signUpData.age} onChange={handleSignUpChange} style={inputStyle} required />
            </div>
            <div style={{ marginBottom: 16 }}>
              <input type="password" name="password" placeholder="Password" value={signUpData.password} onChange={handleSignUpChange} style={inputStyle} required />
            </div>
            <button type="submit" style={buttonStyle} disabled={loading}>{loading ? 'Signing Up...' : 'Signup'}</button>
            <div style={{ marginTop: 16, textAlign: 'center', color: '#eae8deff' }}>
              Already have an account?{' '}
              <span style={{ color: '#00e6e6', cursor: 'pointer' }} onClick={() => setShowSignUp(false)}>Sign in now</span>
            </div>
          </form>
        ) : (
          <form style={{ width: '100%' }} onSubmit={handleSignInSubmit}>
            <div style={{ marginBottom: 16 }}>
              <input type="text" name="email" placeholder="Username" value={signInData.email} onChange={handleSignInChange} style={inputStyle} required />
            </div>
            <div style={{ marginBottom: 16 }}>
              <input type="password" name="password" placeholder="Password" value={signInData.password} onChange={handleSignInChange} style={inputStyle} required />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
              <input type="checkbox" style={{ marginRight: 8 }} disabled />
              <span style={{ color: '#eae8deff', fontSize: 14 }}>Remember me</span>
              <span style={{ marginLeft: 'auto', color: '#ccc', fontSize: 13, cursor: 'pointer' }}>Forgot Password?</span>
            </div>
            <button type="submit" style={buttonStyle} disabled={loading}>{loading ? 'Logging In...' : 'LOGIN'}</button>
            <div style={{ marginTop: 16, textAlign: 'center', color: '#eae8deff' }}>
              Not a member?{' '}
              <span style={{ color: '#00e6e6', cursor: 'pointer' }} onClick={() => setShowSignUp(true)}>Signup now</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );

}

// Inline styles for modern login/signup card
const inputStyle = {
  width: '95%',
  padding: '12px 16px',
  borderRadius: 8,
  border: 'none',
  marginBottom: 4,
  background: 'rgba(255, 255, 255, 0.38)',
  color: '#fff',
  fontSize: 18,
  outline: 'none',
  boxShadow: '0 1px 4px #0001',
};

const buttonStyle = {
  width: '100%',
  padding: '12px 0',
  borderRadius: 8,
  border: 'none',
  background: 'rgba(44,62,80,0.95)',
  color: '#fff',
  fontWeight: 600,
  fontSize: 16,
  letterSpacing: 1,
  marginTop: 8,
  cursor: 'pointer',
  boxShadow: '0 2px 8px #0002',
  transition: 'background 0.2s',
};


export default App;