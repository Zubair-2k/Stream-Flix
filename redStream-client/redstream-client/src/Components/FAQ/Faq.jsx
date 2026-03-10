import React, { useState } from 'react';
import "./Faq.css"

const Faq = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const handleToggle = (index)=>{
        setActiveIndex(activeIndex === index ? null : index)
    }
    
  return (
    <>
        <div className="faq">
            <div className="faqContainer">
                
                <div className="faqHeading">
                    Frequently Asked Questions
                </div>

                <div className="faqTabContainer">
                    
                    <div className="faqTabContent">

                        <div className="faqQuestions" onClick={()=>handleToggle(0)}>

                            <div className="faqQuestion">
                                What is Netflix?
                            </div>

                            {activeIndex === 0 ? <i class="fa-solid fa-xmark crossIcon"></i> : <i class="fa-solid fa-plus plusIcon"></i>}

                        </div>
                        
                        <div className={activeIndex === 0 ? "faqAnswers openAnswer" : "faqAnswers"}>

                            <div className="faqAnswer">
                                Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices.
                            </div>

                            <div className="faqAnswer">
                                You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!
                            </div>

                        </div>

                    </div>
                    
                    <div className="faqTabContent">

                        <div className="faqQuestions" onClick={()=>handleToggle(1)}>

                            <div className="faqQuestion">
                                How much does Netflix cost?
                            </div>

                             {activeIndex === 1 ? <i class="fa-solid fa-xmark crossIcon"></i> : <i class="fa-solid fa-plus plusIcon"></i>}

                            {/* <i class="fa-solid fa-minus"></i> */}
                        </div>
                        
                        <div className={activeIndex === 1 ? "faqAnswers openAnswer" : "faqAnswers"}>

                            <div className="faqAnswer">
                                Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649/month.
                            </div>

                        </div>

                    </div>

                    <div className="faqTabContent">

                        <div className="faqQuestions" onClick={()=>handleToggle(2)}>

                            <div className="faqQuestion">
                               Where can I watch?
                            </div>

                             {activeIndex === 2 ? <i class="fa-solid fa-xmark crossIcon"></i> : <i class="fa-solid fa-plus plusIcon"></i>}

                            {/* <i class="fa-solid fa-minus"></i> */}
                        </div>
                        
                        <div className={activeIndex === 2 ? "faqAnswers openAnswer" : "faqAnswers"}>

                            <div className="faqAnswer">
                                Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.
                            </div>

                            <div className="faqAnswer">                    
                                You can also download your favourite shows with the iOS or Android app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere.
                            </div>

                        </div>

                    </div>

                    <div className="faqTabContent">

                        <div className="faqQuestions" onClick={()=>handleToggle(3)}>

                            <div className="faqQuestion">
                                How do I cancel?
                            </div>

                             {activeIndex === 3 ? <i class="fa-solid fa-xmark crossIcon"></i> : <i class="fa-solid fa-plus plusIcon"></i>}

                            {/* <i class="fa-solid fa-minus"></i> */}
                        </div>
                        
                        <div className={activeIndex === 3 ? "faqAnswers openAnswer" : "faqAnswers"}>

                            <div className="faqAnswer">
                                Netflix is flexible. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.
                            </div>

                        </div>

                    </div>

                    <div className="faqTabContent">

                        <div className="faqQuestions" onClick={()=>handleToggle(4)}>

                            <div className="faqQuestion">
                                What can I watch on Netflix?
                            </div>

                             {activeIndex === 4 ? <i class="fa-solid fa-xmark crossIcon"></i> : <i class="fa-solid fa-plus plusIcon"></i>}

                            {/* <i class="fa-solid fa-minus"></i> */}
                        </div>
                        
                        <div className={activeIndex === 4 ? "faqAnswers openAnswer" : "faqAnswers"}>

                            <div className="faqAnswer">
                                Netflix has an extensive library of feature films, documentaries, shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.
                            </div>

                        </div>

                    </div>

                    <div className="faqTabContent">

                        <div className="faqQuestions" onClick={()=>handleToggle(5)}>

                            <div className="faqQuestion">
                                Is Netflix good for kids?
                            </div>

                             {activeIndex === 5 ? <i class="fa-solid fa-xmark crossIcon"></i> : <i class="fa-solid fa-plus plusIcon"></i>}

                            {/* <i class="fa-solid fa-minus"></i> */}
                        </div>
                        
                        <div className={activeIndex === 5 ? "faqAnswers openAnswer" : "faqAnswers"}>

                            <div className="faqAnswer">
                                The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space.
                            </div>

                            <div className="faqAnswer">
                                Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don’t want kids to see.
                            </div>

                        </div>

                    </div>


                </div>

                <div className="faqGetStarted">

                    <div className="faqGetStartedSummary">Ready to watch? Enter your email to create or restart your membership.</div>

                    <div className="faqGetStartedEmail">

                        <div className="faqGetStartedEmailContainer">
                            
                            {/* <div className="getStartedEmailText">Email Address</div> */}

                            <input type="text" className="faqGetStartedEmailInput" placeholder="Email Address"/>

                        </div>

                        <button className="faqGetStartedBtn">

                            <div className="faqGetStartedText">Get Started</div>
                            {/* <span class="material-symbols-outlined">keyboard_arrow_right</span> */}
                            <span className="faqGetStartedRightIcon">{'\u276F'}</span>
                            

                        </button>

                    </div>

                </div>

            </div>

        </div>
    </>
  )
}

export default Faq