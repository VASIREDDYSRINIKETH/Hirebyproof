import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, BadgeCheck } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  return <header className="site-header"><nav className="container nav-inner">
    <Link to="/" className="brand-lockup"><span className="brand-mark"><BadgeCheck size={19}/></span><span>proofly<span className="brand-period">.</span></span></Link>
    <div className="nav-links"><Link to="/employer">For employers</Link><Link to="/worker">For workers</Link><Link to="/employer" className="nav-about">How it works</Link></div>
    <button className="nav-cta" onClick={() => navigate('/demo/start')}>Try the demo <ArrowUpRight size={15}/></button>
  </nav></header>;
};
export default Navbar;
