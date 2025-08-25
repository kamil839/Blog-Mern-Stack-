
import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/navbar";

export default function Blogs() {
  const [userBlogs, setUserBlogs] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [showEdit, setShowEdit] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    axios.get("http://localhost:5000/myblogs", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setUserBlogs(res.data))
      .catch(err => console.log(err));
  }, []);

  const deleteBlog = (id) => {
    const token = localStorage.getItem('token');
    axios.delete(`http://localhost:5000/myblogs/${id}`,
      { headers: { Authorization: `Bearer ${token}` } })
      .then(() => setUserBlogs(userBlogs.filter(blog => blog._id !== id)))
      .catch(err => console.log(err));
  };

  const openEdit = (blog) => {
    setEditId(blog._id);
    setEditTitle(blog.title);
    setEditContent(blog.content);
    setShowEdit(true);
  };

  const handleEdit = (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    axios.put(`http://localhost:5000/myblogs/${editId}`,
      { title: editTitle, content: editContent },
      { headers: { Authorization: `Bearer ${token}` } }
    )
      .then(res => {
        setUserBlogs(userBlogs.map(blog => blog._id === editId ? res.data : blog));
        setShowEdit(false);
      })
      .catch(err => console.log(err));
  };

  return (
    <div style={{ 
      minWidth: '100vw',
      minHeight: '100vh',
      background: 'linear-gradient(120deg, #355C7D, #6C5B7B, #C06C84)', }}>
      <Navbar />
      {/* Blog Cards Grid */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: 32,
        flexWrap: 'wrap',
        maxWidth: 1200,
        margin: '0 auto',
        marginTop: 80,
      }}>
        {userBlogs.map((blog, idx) => (
          <div key={blog._id} style={{
            background: '#fff',
            borderRadius: 12,
            boxShadow: '0 2px 12px #0001',
            width: 340,
            marginBottom: 32,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{ height: 180, background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img
                src={`https://source.unsplash.com/400x180/?travel,place,random,${idx}`}
                alt="blog visual"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{ padding: 24, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ marginBottom: 12 }}>
                <span style={{
                  display: 'inline-block',
                  background: '#222',
                  color: '#FFD700',
                  fontWeight: 600,
                  fontSize: 13,
                  borderRadius: 4,
                  padding: '2px 14px',
                  marginBottom: 10,
                  letterSpacing: 1,
                }}>Blog</span>
                <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 8,marginTop: 4, color:'#5c8f5cff'}}>{blog.title}</div>
                <div style={{ color: '#444', fontSize: 15, marginBottom: 8, minHeight: 40 }}>{blog.content}</div>
                <div style={{ color: '#888', fontSize: 13, marginTop: 4 }}>Date: {blog.createdAt}</div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => openEdit(blog)} style={{
                  background: '#3498db',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 6,
                  padding: '8px 0',
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: 'pointer',
                  marginTop: 8,
                  width: '50%',
                  letterSpacing: 1,
                  boxShadow: '0 1px 4px #0001',
                  transition: 'background 0.2s',
                }}>Edit</button>
                <button onClick={() => deleteBlog(blog._id)} style={{
                  background: '#e74c3c',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 6,
                  padding: '8px 0',
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: 'pointer',
                  marginTop: 8,
                  width: '50%',
                  letterSpacing: 1,
                  boxShadow: '0 1px 4px #0001',
                  transition: 'background 0.2s',
                }}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Edit Modal */}
      {showEdit && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }}>
          <div style={{
            background: '#fff',
            borderRadius: 12,
            boxShadow: '0 2px 12px #0002',
            padding: 32,
            minWidth: 320,
            maxWidth: '90vw',
          }}>
            <h3 style={{ marginBottom: 18, color: '#355C7D' }}>Edit Blog</h3>
            <form onSubmit={handleEdit}>
              <input
                type="text"
                value={editTitle}
                onChange={e => setEditTitle(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  border: '1px solid #ddd',
                  marginBottom: 14,
                  fontSize: 16,
                }}
                required
              />
              <textarea
                value={editContent}
                onChange={e => setEditContent(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  border: '1px solid #ddd',
                  minHeight: 80,
                  fontSize: 16,
                  marginBottom: 14,
                  resize: 'vertical',
                }}
                required
              />
              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <button type="submit" style={{
                  background: '#27ae60',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 6,
                  padding: '8px 0',
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: 'pointer',
                  width: '50%',
                  letterSpacing: 1,
                  boxShadow: '0 1px 4px #0001',
                  transition: 'background 0.2s',
                }}>Save</button>
                <button type="button" onClick={() => setShowEdit(false)} style={{
                  background: '#888',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 6,
                  padding: '8px 0',
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: 'pointer',
                  width: '50%',
                  letterSpacing: 1,
                  boxShadow: '0 1px 4px #0001',
                  transition: 'background 0.2s',
                }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
