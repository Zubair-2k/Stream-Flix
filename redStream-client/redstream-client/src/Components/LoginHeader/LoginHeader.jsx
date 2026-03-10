import "./LoginHeader.css"
import Navbar from '../Navbar/Navbar'

const LoginHeader = () => {
  return (
    <>
        <div className="LoginHeader">
            <div className="headerBackground"></div>

            <Navbar/>

            <div className="loginHeaderContainer">

                <div className="loginHeaderText">

                    <div className="loginHeaderText1">Unlimited movies, shows, and more</div>

                    <div className="loginHeaderText2">Starts at ₹149. Cancel at any time.</div>

                </div>

                <div className="getStarted">

                    <div className="getStartedSummary">Ready to watch? Enter your email to create or restart your membership.</div>

                    <div className="getStartedEmail">

                        <div className="getStartedEmailContainer">
                            
                            {/* <div className="getStartedEmailText">Email Address</div> */}

                            <input type="text" className="getStartedEmailInput" placeholder="Email Address"/>

                        </div>

                        <button className="getStartedBtn">

                            <div className="getStartedText">Get Started</div>
                            {/* <span class="material-symbols-outlined">arrow_forward_ios</span> */}
                            {/* <span class="material-symbols-outlined">keyboard_arrow_right</span> */}
                            <span className="getStartedRightIcon">{'\u276F'}</span>
                            

                        </button>

                    </div>

                </div>

            </div>
            
        </div>
    </>
  )
}

export default LoginHeader