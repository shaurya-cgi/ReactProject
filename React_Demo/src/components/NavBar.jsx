function NavBar(prop) {
  return (
    <div className="navbar">
      <h2>{prop.logo}</h2>
      <div className='navbar-links'>
        <a href="#">Home </a>
        <a href="#">About Us </a>
        <a href="#">Contact Us </a>
      </div>
    </div>
  )
}

export default NavBar