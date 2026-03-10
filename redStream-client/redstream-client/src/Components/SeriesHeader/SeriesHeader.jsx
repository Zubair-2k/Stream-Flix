import "./SeriesHeader.css"
import MoviesNavbar from "../MoviesNavbar/MoviesNavbar"

const SeriesHeader = () => {
  return (
    <>
        <div className="seriesHeader">

            <MoviesNavbar/>

            <div className="seriesHeaderNavbar">

              <div className="seriesHeaderHeadingGenres">

                <div className="seriesHeaderHeading">TV Shows</div>

                <div className="seriesHeaderGenres">

                  <div className="seriesHeaderGenresDropDown">

                    <div className="seriesHeaderGenresDropDownText">
                      Genres
                    </div>

                    <div className="seriesHeaderGenresDropDownIcon">
                      <i class="fa-solid fa-angle-down"></i>
                    </div>

                  </div>

                  <div className="seriesHeaderGenresContent">

                      <div className="seriesHeaderGenresValue">

                        <p>2026 Netflix Oscars</p>
                        <p>Yash Raj Films</p>
                        <p>It's a Strange World</p>
                        <p>Your Zodiac Watchlist</p>
                        <p>Hindi</p>
                        <p>Tamil</p>
                        <p>Telugu</p>
                        <p>Malayalam</p>
                        <p>English</p>
                        <p>International</p>
                      
                      </div>

                      <div className="seriesHeaderGenresValue">

                        <p>Independent</p>
                        <p>Comedies</p>
                        <p>Action</p>
                        <p>Romance</p>
                        <p>Dramas</p>
                        <p>Thriller</p>
                        <p>Horror</p>
                        <p>Sci-Fi</p>
                        <p>Crime</p>
                        <p>Fantasy</p>
                      
                      </div>

                      <div className="seriesHeaderGenresValue">

                        <p>Bollywood</p>
                        <p>Hollywood</p>
                        <p>Children & Family</p>
                        <p>Sports</p>
                        <p>Award-Winning</p>
                        <p>Documentaries</p>
                        <p>Shorts</p>
                        <p>Stand-Up Comedy</p>
                        <p>Anime</p>
                      
                      </div>
                    
                  </div>
                
                </div>

              </div>
            
            </div>

            <div className="seriesHeaderMovieTitlePlayInfo">


                <div className="seriesHeaderMovieTitle">
                    <img src="/Stranger_things_S5_removebg_Enchanced.png" alt="" className="seriesHeaderMovieTitleImg"/>
                </div>


              <div className="seriesHeaderPlayInfoContainer">

                <div className="seriesHeaderPlayContainer">

                  <div className="seriesHeaderPlayIcon">

                    <i class="fa-solid fa-play"></i> 
                  
                  </div>

                  <div className="seriesHeaderPlayText">Play</div>

                </div>

                <div className="seriesHeaderInfoContainer">

                  <div className="seriesHeaderInfoIcon">

                    <i class="fa-solid fa-circle-info"></i> 
                  
                  </div>

                  <div className="seriesHeaderInfoText">More Info</div>

                </div>

              </div>

            </div>

            <div className="seriesHeaderVolumeCensorContainer"> 

              <div className="seriesHeaderVolumeIcon">

                <i class="fa-solid fa-volume-high"></i>

              </div>

              <div className="seriesHeaderCensorContainer">

                <div className="seriesHeaderCensorContent">

                  <div className="seriesHeaderCensorValue">
                    A
                  </div>

                </div>

              </div>

            </div>

        </div>
    </>
  )
}

export default SeriesHeader