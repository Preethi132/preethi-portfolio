import React from 'react'

const ProjectPageComponent = () => {
  return (
    <div>
      <nav className="nav-menu">
        <ul>
              <li><Link to="/" >Home</Link></li>  
              <li><Link to="/aboutme" >AboutMe</Link></li>  
              <li><Link to="/projects" >Projects</Link></li>  
              <li><Link to="/contact" >Contact</Link></li>  
        </ul>
      </nav>
    </div>
  )
}

export default ProjectPageComponent