import "./HomeNavbar.css"

const HomeNavbar = () => {
  return (
    <>
        <div className="homeNavbar">

          <div className="homeNavbarContainer">

            <div className="homeNavbarContext1">

              <div className="homeTextLogo">
                <img src="/textLogoImg.png" alt="homeTextLogoImg" className="homeTextLogoImg"/>
              </div>

              <div className="homeNavbarContent">

                <div className="homeNavbarText">Home</div>
                <div className="homeNavbarText">Shows</div>
                <div className="homeNavbarText">Movies</div>
                <div className="homeNavbarText">Games</div>
                <div className="homeNavbarText">New & Popular</div>
                <div className="homeNavbarText">My List</div>
                <div className="homeNavbarText">Browse By Languages</div>
              
              </div>

            </div>
            
            <div className="homeNavbarContext2">

              <div className="homeNavbarSearchIcon">

                <i class="fa-solid fa-magnifying-glass"></i>

              </div>


              <div className="childrenText">Children</div>

              <div className="notification">

                <div className="badge">2</div>

                <div className="homeNavbarNotificationIcon">

                  <i class="fa-regular fa-bell"></i>
                
                </div>
                
              </div>

              <div className="homeProfile">

                <div className="homeProfileImg">
                  <img src="/profileImg1.jpg" alt="" className="homeProfileImgField"/>
                </div>

                <div className="angleDown">
                  <i class="fa-solid fa-angle-down"></i>
                </div>


              </div>

            </div>
            

          </div>

        </div>
    </>
  )
}

export default HomeNavbar