import { useState } from "react"
import LoginNavbar from "../LoginNavbar/LoginNavbar"
import "./Login.css"

const Login = () => {

  // const notVerified = true;
  const notVerified = false;

  const loginBoolean = true;
  const linkEmailBoolean = false;
  const linkEmailCodeBoolean = false;
  
  // const loginBoolean = false;
  // const linkEmailBoolean = true;
  // const linkEmailCodeBoolean = false;
  
  // const loginBoolean = false;
  // const linkEmailBoolean = false;
  // const linkEmailCodeBoolean = true;
  
  return (
    <>
      <div className="login">
        
        <LoginNavbar/>
        
        {linkEmailCodeBoolean && <div className="linkEmailCode">
          
          <div className="linkEmailCodeContainer">

            <div className="linkEmailCodeContext">

              <div className="linkEmailCodeHeader">
                Enter the code we sent to your email
              </div>

              <div className="confirmEmailCodeContainer">

                <div className="confirmEmailCodeContext">

                  <div className="confirmEmailIdCode">
                    template@gmail.com
                  </div>

                  <a href="#">Change</a>

                </div>
                
                <div className="confirmCodeContainer">

                  <div className="confirmCodeContext">

                    <div className="confirmCodeInput">
                      <input type="text" className="confirmCodeInputField" />
                    </div>

                    
                    <div className="confirmCodeInput">
                      <input type="text" className="confirmCodeInputField" />
                    </div>

                    <div className="confirmCodeInput">
                      <input type="text" className="confirmCodeInputField" />
                    </div>

                    <div className="confirmCodeInput">
                      <input type="text" className="confirmCodeInputField" />
                    </div>

                  </div>

                  <div className="confirmCodeDetails">

                    <div className="expireCode">
                      This code will expire in 15 minutes.
                    </div>

                    <div className="getCodeQues">
                      Did not get a code? <a href="#">Resend code.</a>
                    </div>

                  </div>

                </div>
                
              </div>

            </div>

            <div className="linkEmailCodeGetHelp">
              <a href="#">Get Help</a>
            </div>

          </div>


        </div>}

        {linkEmailBoolean && <div className="linkEmail">

          <div className="linkEmailContainer">

            <div className="linkEmailContext">

              <div className="linkEmailHeader">

                <div className="linkEmailHeader1">
                  Tap the link in your email
                </div>

                <div className="linkEmailHeader2">
                  We sent a sign-up link to the email below. Simply tap the link to create you account.
                </div>

              </div>

              <div className="confirmEmailContainer">
                
                <div className="confirmEmailId">
                  cooketamil@gmail.com
                </div>

                <a href="#">Change</a>
                
              </div>

              <div className="linkEmailCheckIns">
                Did not get a link? Check your spam or <a href="#">resend it.</a>
              </div>

            </div>

            <div className="linkEmailGetHelp">

              <a href="#">Get Help</a>
              
            </div>


          </div>

        </div>}

        {loginBoolean && <div className="loginEmail">

          <div className="loginEmailContainer">

            {notVerified && <div className="notVerifiedNotification">
              
              <i class="fa-solid fa-circle-info"></i>

              <div className="notVerifiedNotificationText">
                New to Netflix? Enter your email address to get started or check your mobile number and try again.
              </div>

            </div>}

            <div className="emailContainer">

              <div className="emailHeader">

                <div className="emailHeader1">
                  Enter your info to sign in
                </div>

                <div className="emailHeader2">
                  Or get started with a new account.
                </div>

              </div>

              <div className="emailBoxContext">

                <div className="emailInputContainer">

                  <input type="text" className="emailInput" placeholder="Email or mobile number"/>
                
                </div>

                <button className="emailBtn">Continue</button>

              </div>

            </div>

            <div className="getHelp">

              <a href="#">Get Help</a>
              
            </div>

            <div className="footerLoginRecaptchaIns">
              
              This page is protected by Google reCAPTCHA to ensure you're not a bot. <a href="#">Learn more.</a>
            
            </div>

          </div>

        </div>}


      </div>
    </>
  )
}

export default Login