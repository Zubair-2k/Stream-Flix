import "./MoviesHeader.css"
import MoviesNavbar from "../MoviesNavbar/MoviesNavbar"
import { useState } from "react"

const MoviesHeader = () => {

  return (
    <>
        <div className="moviesHeader">
            
            <MoviesNavbar/>

            <div className="movieHeaderNavbar">

              <div className="moviesHeaderHeadingGenres">

                <div className="moviesHeaderHeading">Movies</div>

                <div className="moviesHeaderGenres">

                  <div className="moviesHeaderGenresDropDown">

                    <div className="moviesHeaderGenresDropDownText">
                      Genres
                    </div>

                    <div className="moviesHeaderGenresDropDownIcon">
                      <i class="fa-solid fa-angle-down"></i>
                    </div>

                  </div>

                  <div className="moviesHeaderGenresContent">

                      <div className="moviesHeaderGenresValue">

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

                      <div className="moviesHeaderGenresValue">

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

                      <div className="moviesHeaderGenresValue">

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

            <div className="moviesHeaderMovieTitlePlayInfo">

              <div className="moviesHeaderMovieTitleDesc">

                  <div className="moviesHeaderMovieTitle">
                      <img src="/Leo_removebg_Enchanced.png" alt="" className="moviesHeaderMovieTitleImg"/>
                  </div>

                  <div className="moviesHeaderMovieDesc">
                      Action Star Vijay reunites with Lokesh Kanagaraj for this thriller about a cafe owner who unwillingly becomes ensnared in the crime world.
                  </div>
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
            

        </div>
    </>
  )
}

export default MoviesHeader