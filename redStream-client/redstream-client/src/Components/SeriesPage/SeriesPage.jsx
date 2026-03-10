import SeriesContainer from "../SeriesContainer/SeriesContainer"
import SeriesFooter from "../SeriesFooter/SeriesFooter"
import SeriesHeader from "../SeriesHeader/SeriesHeader"


const SeriesPage = () => {
  return (
    <>
        <div className="seriesPage">

            <SeriesHeader/>
            <SeriesContainer/>
            <SeriesFooter/>
        
        </div>
    </>
  )
}

export default SeriesPage