import HomeNavbar from "../HomeNavbar/HomeNavbar"
import "./HomeHeader.css"

const HomeHeader = () => {
  return (
    <>
        <div className="homeHeader">

            <HomeNavbar />

            <div className="movieTitlePlayInfo">

              <div className="movieTitle">
                  <img src="/Tere_Ishq_Mein_Title_Img_Edited.png" alt="" className="movieTitleImg"/>
              </div>

              <div className="playInfoContainer">

                <div className="playContainer">

                  <div className="playIcon">

                    <i class="fa-solid fa-play"></i> 
                  
                  </div>

                  <div className="playText">Play</div>

                </div>

                <div className="infoContainer">

                  <div className="infoIcon">

                    <i class="fa-solid fa-circle-info"></i> 
                  
                  </div>

                  <div className="infoText">More Info</div>

                </div>
              </div>


            </div>
            
            <div className="volumeCensorContainer"> 

              <div className="volumeIcon">

                <i class="fa-solid fa-volume-high"></i>

              </div>

              <div className="censorContainer">

                <div className="censorContent">

                  <div className="censorValue">
                    U/A 16+
                  </div>

                </div>

              </div>

            </div>

            {/* <div className="topPicksForYou">

              <div className="topPicksForYouHeader">

                <div className="topPicksForYouHeading">
                  Today's Top Picks For You
                </div>

                <span className="getStartedRightIcon">{'\u276F'}</span>    

              </div>

              <div className="topPicksForYouList">

                <div className="topPicksForYouImg">
                  <img src="/12th_Fail_Img.jpg" alt="" className="topPicksForYouImgField"/>
                </div>

                <div className="topPicksForYouImg">
                  <img src="/Aaranya_Kaandam_Img.jpg" alt="" className="topPicksForYouImgField"/>
                </div>

                <div className="topPicksForYouImg">
                  <img src="/karnanImg.jpg" alt="" className="topPicksForYouImgField"/>
                </div>

                <div className="topPicksForYouImg">
                  <img src="/leoImg.jpg" alt="" className="topPicksForYouImgField"/>
                </div>

                <div className="topPicksForYouImg">
                  <img src="/vikramImg.jpg" alt="" className="topPicksForYouImgField"/>
                </div>

                <div className="topPicksForYouImg">
                  <img src="/donImg.jpg" alt="" className="topPicksForYouImgField"/>
                </div>

                <div className="topPicksForYouImg">
                  <img src="/Tere_Ishq_Mein_Movie_Edited.png" alt="" className="topPicksForYouImgField"/>
                </div>

                

              </div>



            </div> */}


        </div>
    </>
  )
}

export default HomeHeader