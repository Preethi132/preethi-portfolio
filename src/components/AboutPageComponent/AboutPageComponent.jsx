import React from 'react';
import { motion } from 'framer-motion';
import './AboutPageComponent.css';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
};

const textVariants = {
  initial: { opacity: 0, y: -10, scale: 0.8 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
  whileHover: { scale: 1.1, transition: { duration: 0.3 } }
};

const AboutPageComponent = () => {
  return (
    <motion.div 
      className="about-page" 
      initial="initial" 
      animate="animate" 
      exit="exit" 
      variants={pageVariants}
    >
      <motion.h1 
        variants={textVariants} 
        initial="initial" 
        animate="animate" 
        whileHover="whileHover"
        style={{ fontSize: "3rem" }}
      >
        About Myself
      </motion.h1>
      <div className="home-page-container">
        <div>
        <motion.img 
          id='preethi' 
          src="/pictures/preethi_picture.jpg" 
          alt="Preethi" 
          height='200px' 
          width='200px' 
          whileHover={{ scale: 1.1 }}
        /></div>
        <motion.div
        variants={textVariants} 
        initial="initial" 
        animate="animate" 
        whileHover="whileHover"
        id='objective-text-area'>
          <h1 style={{ fontSize: "2rem" }}>Hello, I'm Preethi</h1>
          <h4>
            As a Computer Science Engineering student eager for my first work experience, I look forward to applying my
            knowledge and ideas within a team, learning from experienced professionals, and making a positive impact on
            projects. I am excited to leverage my technical skills to contribute effectively and bring innovative ideas to
            company projects in the field of computer science.
          </h4>
          </motion.div> 
      </div>
    </motion.div>
  );
};

export default AboutPageComponent;
