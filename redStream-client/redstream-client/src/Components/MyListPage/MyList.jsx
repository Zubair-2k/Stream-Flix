import "./MyList.css"
import HomeNavbar from '../HomeNavbar/HomeNavbar'
import HomeFooter from '../HomeFooter/HomeFooter'

const MyList = () => {
  return (
    <>
        <div className="myListPage">

            <HomeNavbar />

            <div className="myListPageContainer">

                <div className="myListPageHeader">My List</div>

                <div className="myListPageMovies">
                
                    <div className="myListPageMovie">
                        <img src="/karnanImg.jpg" alt="" className="myListPageMovieImg" />
                    </div>
                
                    <div className="myListPageMovie">
                        <img src="/leoImg.jpg" alt="" className="myListPageMovieImg" />
                    </div>  
                
                </div>
            
            </div>

            <HomeFooter />

        </div>
    </>
  )
}

export default MyList