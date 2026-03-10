import "./Home.css"

import HomeContainer from '../HomeContainer/HomeContainer'
import HomeHeader from '../HomeHeader/HomeHeader'
import HomeFooter from "../HomeFooter/HomeFooter"

const Home = () => {
  return (
    <>  
      <div className="home">

        <HomeHeader />
        <HomeContainer />
        <HomeFooter />
      
      </div>
    </>
  )
}

export default Home



{/* <div className="moviesHeader">

            <HomeNavbar />

            <div className="moviesHeaderTitlePlayInfo">

              <div className="moviesHeaderMovieTitle">
                  <img src="/leoImg.png" alt="" className="moviesHeaderMovieTitleImg"/>
              </div>

              <div className="moviesHeaderPlayInfoContainer">

                <div className="moviesHeaderPlayContainer">

                  <div className="moviesHeaderPlayIcon">

                    <i class="fa-solid fa-play"></i> 
                  
                  </div>

                  <div className="moviesHeaderPlayText">Play</div>

                </div>

                <div className="moviesHeaderInfoContainer">

                  <div className="moviesHeaderInfoIcon">

                    <i class="fa-solid fa-circle-info"></i> 
                  
                  </div>

                  <div className="moviesHeaderInfoText">More Info</div>

                </div>
              </div>


            </div>
            
            <div className="moviesHeaderVolumeCensorContainer"> 

              <div className="moviesHeaderVolumeIcon">

                <i class="fa-solid fa-volume-high"></i>

              </div>

              <div className="moviesHeaderCensorContainer">

                <div className="moviesHeaderCensorContent">

                  <div className="moviesHeaderCensorValue">
                    U/A 16+
                  </div>

                </div>

              </div>

            </div>

        </div> */}