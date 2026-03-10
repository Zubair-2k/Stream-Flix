import React, { useEffect, useRef, useState } from 'react'
import "./TrendingNow.css"

const TrendingNow = () => {
    const rowRef = useRef(null);

    const [scrollLeft, setScrollLeft] = useState(false);
    const [scrollRight, setScrollRight] = useState(true);

    const scrollLeftReg = () =>{
        rowRef.current.scrollBy({
            left:-1200,
            behavior: "smooth"
        });
    }

    const scrollRightReg = () =>{
        rowRef.current.scrollBy({
            left:1200,
            behavior: "smooth"
        });
    }

    const updateScrollButtons = () =>{
        const el = rowRef.current;
        
        if (!el) return;

        setScrollLeft(el.scrollLeft > 0)
        setScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth -5);
    };

    useEffect(()=>{
        updateScrollButtons();

        const el = rowRef.current;
        if(!el) return;

        el.addEventListener("scroll",updateScrollButtons);

        return ()=>{
            el.removeEventListener("scroll",updateScrollButtons)
        }

    },[])

  return (
    <>
        <div className="trendingNow">
            <div className="trendingNowReasonToJoin">
                
                <div className="trendingNowContainer">
                    
                    <div className="trendingNowHeading">Trending Now</div>

                    <div className="trendingNowSlider">

                        <button className={scrollLeft ? "sliderBtn left disabled" : "sliderBtn left"} onClick={scrollLeftReg} disabled={!scrollLeft}>
                           <span className="leftIcon">{'\u276E'}</span>
                        </button>

                        <div className="trendingNowList" ref={rowRef}>

                            <div className="trendingNowContent">
                                <div className="trendingNowRank">1</div>
                                <img src="/Stranger_Things_5.jpg" alt="Stranger_Things" className='trendingNowImg'/>
                                
                            </div>

                            <div className="trendingNowContent">
                                <div className="trendingNowRank">2</div>
                                <img src="/IT_Welcome_To_Derry.jpg" alt="IT_Welcome_To_Derry" className='trendingNowImg'/>
                                
                            </div>

                            <div className="trendingNowContent">
                                <div className="trendingNowRank">3</div>
                                <img src="/Eko.jpg" alt="Eko" className='trendingNowImg'/>
                                
                            </div>

                            <div className="trendingNowContent">
                                <div className="trendingNowRank">4</div>
                                <img src="/Dude.jpg" alt="Dude" className='trendingNowImg'/>
                                
                            </div>

                            <div className="trendingNowContent">

                                <div className="trendingNowRank">5</div>
                                <img src="/Ponman_2025.jpg" alt="Ponman" className='trendingNowImg'/>
                                
                            </div>

                            <div className="trendingNowContent">

                                <div className="trendingNowRank">6</div>
                                <img src="/PeakyBlinders.jpg" alt="PeakyBlinders" className='trendingNowImg'/>
                                
                            </div>

                            <div className="trendingNowContent">

                                <div className="trendingNowRank">7</div>
                                <img src="/From.jpg" alt="From" className='trendingNowImg'/>
                                
                            </div>

                            <div className="trendingNowContent">

                                <div className="trendingNowRank">8</div>
                                <img src="/TheyCallHimOG.jpg" alt="TheyCallHimOG" className='trendingNowImg'/>
                                
                            </div>

                            <div className="trendingNowContent">

                                <div className="trendingNowRank">9</div>
                                <img src="/LittleHearts.jpg" alt="LittleHearts" className='trendingNowImg'/>
                                
                            </div>

                            <div className="trendingNowContent">

                                <div className="trendingNowRank">10</div>
                                <img src="/OfficerOnDuty.jpg" alt="OfficerOnDuty" className='trendingNowImg'/>
                                
                            </div>

                        </div>

                        <button className={scrollRight ? "sliderBtn right disabled" : "sliderBtn right"} onClick={scrollRightReg} disabled={!scrollRight}>
                            {/* <span class="material-symbols-outlined">arrow_forward_ios</span> */}
                            <span className="rightIcon">{'\u276F'}</span>
                        </button>
                        
                    </div>
                    

                </div>

                <div className="reasonToJoinContainer">
                    
                    <div className="reasonToJoinHeading">
                        More Reason To Join
                    </div>

                    <div className="reasonToJoinList">

                        <div className="reasonToJoinContent">

                            <div className="reasonToJoinContentHeading">Enjoy on your TV</div>

                            <div className="reasonToJoinContentSubText">
                                Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more
                            </div>

                            <img src="/monitorImg.png" alt="Monitor" className='reasonToJoinContentImg'/>

                        </div>
                        
                        <div className="reasonToJoinContent">

                            <div className="reasonToJoinContentHeading">Download your shows to watch offline</div>

                            <div className="reasonToJoinContentSubText">
                                Save your favourites easily and always have something to watch.                        
                            </div>

                            <img src="/DownloadImg.png" alt="Downloading" className='reasonToJoinContentImg'/>
                        </div>

                        <div className="reasonToJoinContent">

                            <div className="reasonToJoinContentHeading">Watch everywhere</div>

                            <div className="reasonToJoinContentSubText">
                            Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.
                            </div>

                            <img src="/WatchingImg.png" alt="Watching" className='reasonToJoinContentImg'/>
                        </div>

                        <div className="reasonToJoinContent">

                            <div className="reasonToJoinContentHeading">Create profiles for kids</div>

                            <div className="reasonToJoinContentSubText">
                                Send kids on adventures with their favourite characters in a space made just for them — free with your membership.
                            </div>

                            <img src="/KidsProfileImg.png" alt="KidsProfileImg" className='reasonToJoinContentImg'/>
                        </div>


                    </div>

                </div>

            </div>
            
        </div>
    </>
  )
}

export default TrendingNow