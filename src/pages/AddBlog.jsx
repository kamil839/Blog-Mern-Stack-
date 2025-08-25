import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";

export default function AddBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    axios.post("http://localhost:5000/addblogs", { title, content }, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(() => navigate("/blogs"))
      .catch(err => console.log(err));
  };

  return (
    <div style={{ background: '#eae2b7', minHeight: '100vh',minWidth: '100vw' }}>
      <Navbar />
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '80vh',
      }}>
        <div style={{
          background: 'linear-gradient(90deg, #355b7de5, #6c5b7bad, #c06c848a)',
          borderRadius: 16,
          boxShadow: '0 2px 12px #0001',
          padding: '40px 32px',
          width: 600,
          maxWidth: '90vw',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          // padding: 20,
        }}>
          <h2 style={{fontSize: 35, fontWeight: 800, marginBottom: 24,marginTop:'-10px', color: '#cbc18dff', letterSpacing: 1, textShadow:'2px 5px 5px black' }}>Add New Blog</h2>
          <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <div style={{ marginBottom: 18 }}>
              <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={inputStyle}
                required
              />
            </div>
            <div style={{ marginBottom: 18 }}>
              <textarea
                placeholder="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                style={{ ...inputStyle, minHeight: 100, resize: 'vertical' }}
                required
              />
            </div>
            <button type="submit" style={buttonStyle}>Add Blog</button>
          </form>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: '95%',
  padding: '12px 16px',
  borderRadius: 8,
  border: '1px solid #ddd',
  background: 'rgba(255,255,255,0.95)',
  color: '#222',
  fontSize: 16,
  outline: 'none',
  boxShadow: '0 1px 4px #0001',
};

const buttonStyle = {
  width: '100%',
  padding: '12px 0',
  borderRadius: 8,
  border: 'none',
  background: 'linear-gradient(90deg, #2a4863ff, #6C5B7B, #C06C84)',
  color: '#fff',
  fontWeight: 600,
  fontSize: 16,
  letterSpacing: 1,
  marginTop: 8,
  cursor: 'pointer',
  boxShadow: '0 2px 8px #0002',
  transition: 'background 0.2s',
};
