import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './HomePageComponent.css';

const pageVariants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } }
};

const HomePageComponent = () => {
  return (
    <motion.div
      className="home-page"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
    >
      <img src="/pictures/Heading.gif" alt="Portfolio" />
      <h1>Hello, I'm Preethi</h1>

      <div className='component-box'>
        <div id='box'>
          <Link to="/aboutme">
            <motion.img 
              src='/pictures/About me.png' 
              alt='aboutMe' 
              height="180px" 
              width="180px" 
              style={{ borderRadius: "50%", marginTop: "10px" }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            />
          </Link>
        </div>
        <div id='box'>
          <Link to="/projects">
            <motion.img 
              src='public/pictures/Project-Logo.png' 
              alt='projects' 
              height="180px" 
              width="180px" 
              style={{ borderRadius: "50%", marginTop: "10px" }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            />
          </Link>
        </div>
        <div id='box'>
          <Link to="/contact">
            <motion.img 
              src='public/pictures/Contact-Logo.png' 
              alt='contact' 
              height="180px" 
              width="180px" 
              style={{ borderRadius: "50%", marginTop: "10px" }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default HomePageComponent;
