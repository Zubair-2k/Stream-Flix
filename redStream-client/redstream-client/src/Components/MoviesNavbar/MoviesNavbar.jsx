import "./MoviesNavbar.css"

const MoviesNavbar = () => {
  return (
    <>
        <div className="moviesNavbar">

            <div className="moviesNavbarContainer">

            <div className="moviesNavbarContext1">

              <div className="moviesNavbarTextLogo">
                <img src="/textLogoImg.png" alt="moviesNavbarTextLogoImg" className="moviesNavbarTextLogoImg"/>
              </div>

              <div className="moviesNavbarContent">

                <div className="moviesNavbarText">Home</div>
                <div className="moviesNavbarText">Shows</div>
                <div className="moviesNavbarText">Movies</div>
                <div className="moviesNavbarText">Games</div>
                <div className="moviesNavbarText">New & Popular</div>
                <div className="moviesNavbarText">My List</div>
                <div className="moviesNavbarText">Browse By Languages</div>
              
              </div>

            </div>
            
            <div className="moviesNavbarContext2">

              <div className="moviesNavbarSearchIcon">

                <i class="fa-solid fa-magnifying-glass"></i>

              </div>


              <div className="moviesNavbarChildrenText">Children</div>

              <div className="moviesNavbarNotification">

                <div className="badge">2</div>

                <div className="moviesNavbarNotificationIcon">

                  <i class="fa-regular fa-bell"></i>
                
                </div>
                
              </div>

              <div className="moviesNavbarProfile">

                <div className="moviesNavbarProfileImg">
                  <img src="/profileImg1.jpg" alt="" className="moviesNavbarProfileImgField"/>
                </div>

                <div className="moviesNavbarAngleDown">
                  <i class="fa-solid fa-angle-down"></i>
                </div>


              </div>

            </div>
            

          </div>

        </div>
    </>
  )
}

export default MoviesNavbar