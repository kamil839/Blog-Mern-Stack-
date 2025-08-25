import { NavLink } from "react-router-dom";

export default function Navbar() {

  return (
    <nav style={navStyle}>
      <NavLink to="/home" style={({ isActive }) => isActive ? { ...linkStyle, ...activeStyle } : linkStyle}>Home</NavLink>
      <NavLink to="/blogs" style={({ isActive }) => isActive ? { ...linkStyle, ...activeStyle } : linkStyle}>My Blogs</NavLink>
      <NavLink to="/add-blog" style={({ isActive }) => isActive ? { ...linkStyle, ...activeStyle } : linkStyle}>Add Blog</NavLink>
    </nav>
  );
}

const navStyle = {
  
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '32px',
  background: 'rgba(255, 255, 255, 0.06)',
  // borderRadius: 16,
  boxShadow: '0 2px 8px #0002',
  padding: '16px 32px',
  // margin: '32px auto 24px auto',
  maxWidth: '100%',
  marginBottom: '34px',
  position: 'relative',
};

const linkStyle = {
  color: '#222',
  textDecoration: 'none',
  fontWeight: 600,
  fontSize: 18,
  padding: '8px 20px',
  borderRadius: 8,
  transition: 'background 0.2s, color 0.2s',
  background: 'rgba(255,255,255,0.25)',
  boxShadow: '0 1px 4px #0001',
  margin: '0 4px',
  display: 'inline-block',
};

const activeStyle = {
  background: '#0000003f',
  color: '#fff',
};