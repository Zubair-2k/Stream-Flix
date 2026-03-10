import "./MoviesPage.css"
import MoviesHeader from '../MoviesHeader/MoviesHeader'
import MoviesContainer from "../MoviesContainer/MoviesContainer"
import MoviesFooter from "../MoviesFooter/MoviesFooter"

const MoviesPage = () => {
  return (
    <>
        <div className="moviesPage">
            <MoviesHeader />
            <MoviesContainer/>
            <MoviesFooter/>
        </div>
    </>
  )
}

export default MoviesPage