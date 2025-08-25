import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/navbar";
export default function Home() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/allblogs")
      .then(res => setBlogs(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ background: '#f7f7f7', minHeight: '100vh',minWidth: '100vw' }}>
      
      {/* Header Section */}
      <div style={{
        minHeight: '40vh',
        background: 'url(https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80) center/cover',
        color: '#fff',
        // paddingTop: '40px',
        paddingBottom: '60px',
        textAlign: 'center',
        marginBottom: 40,
        position: 'relative',
      }}>
        <div style={{
          background: 'rgba(0,0,0,0.35)',
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
        }}></div>
        <Navbar />
        <div style={{ position: 'relative', zIndex: 2,marginTop:'60px', display: 'flex', alignItems: 'center', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: 1, marginBottom: 8 }}>Tours & Travels</div>
          <div style={{ fontSize: 36, fontWeight: 700, marginBottom: 8 }}>Amazing Places on Earth</div>
          <div style={{ fontSize: 16, opacity: 0.9 }}>August 5, 2025</div>
        </div>
      </div>

      {/* Blog Cards Grid */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: 52,
        flexWrap: 'wrap',
        maxWidth: '100%',
        margin: '0 auto',
      }}>
        {blogs.map((blog, idx) => (
          <div key={blog._id} style={{
            background: '#fff',
            borderRadius: 12,
            boxShadow: '0 2px 12px #0001',
            width: 440,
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
                <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 8, color:'#5c8f5cff' }}>{blog.title}</div>
                <div style={{ color: '#444', fontSize: 15, marginBottom: 8, minHeight: 40 }}>{blog.content}</div>
                <div style={{ color: '#888', fontSize: 13 }}>By: {blog.author?.name || "User"}</div>
                <div style={{ color: '#888', fontSize: 13, marginTop: 4 }}>Date: {blog.createdAt}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}