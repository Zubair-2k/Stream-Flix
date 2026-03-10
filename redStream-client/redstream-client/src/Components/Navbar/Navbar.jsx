import "./Navbar.css"

const Navbar = () => {
  return (
    <>
        <div className="navbar">
            <div className="textLogo">
                <img src="/textLogoImg.png" alt="textLogo" className='textLogo'/>
            </div>
            <div className="signIn">
                <button className='signInBtn'>Sign In</button>
            </div>
        </div>
    </>
  )
}

export default Navbar