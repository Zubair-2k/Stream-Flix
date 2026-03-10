import "./Profile.css"

const Profile = () => {
  return (
    <>
        <div className="profile">

            <div className="profileContainer">

                <div className="profileContext">

                    <div className="profileDetailsContainer">

                        <div className="profileHeader">
                            Who's watching?
                        </div>

                        <div className="profileDetails">

                            <div className="profileDetail">

                                <div className="profileImgName">

                                    <div className="profileImg">
                                        <img src="/profileImg1.jpg" alt="" className="profileImgField"/>
                                    </div>

                                    <div className="profileName">
                                        Sugan
                                    </div>

                                </div>

                                <div className="protectedLock">
                                    {/* <span class="material-symbols-outlined">lock</span> */}
                                    <i class="fa-solid fa-lock"></i>
                                </div>

                            </div>

                            <div className="profileDetail">

                                <div className="profileImgName">

                                    <div className="profileImg">
                                        <img src="/profileImg2.jpg" alt="" className="profileImgField"/>
                                    </div>

                                    <div className="profileName">
                                        Friends
                                    </div>

                                </div>

                                <div className="protectedLock">
                                    {/* <span class="material-symbols-outlined">lock</span> */}
                                    <i class="fa-solid fa-lock"></i>
                                </div>

                            </div>

                            <div className="profileDetail">

                                <div className="profileImgName">

                                    <div className="profileImg">
                                        <img src="/profileImg3.jpg" alt="" className="profileImgField"/>
                                    </div>

                                    <div className="profileName">
                                        Friend 2
                                    </div>

                                </div>

                                <div className="protectedLock">
                                    {/* <span class="material-symbols-outlined">lock</span> */}
                                    <i class="fa-solid fa-lock"></i>
                                </div>

                            </div>

                            <div className="profileDetail">

                                <div className="profileImgName">

                                    <div className="profileImg">
                                        <img src="/profileImg4.jpg" alt="" className="profileImgField"/>
                                    </div>

                                    <div className="profileName">
                                        Sis
                                    </div>

                                </div>

                                <div className="protectedLock">
                                    {/* <span class="material-symbols-outlined">lock</span> */}
                                    <i class="fa-solid fa-lock"></i>
                                </div>

                            </div>

                            <div className="profileDetail">

                                <div className="profileImgName">

                                    <div className="profileImg">
                                        <img src="/profileImg5.jpg" alt="" className="profileImgField"/>
                                    </div>

                                    <div className="profileName">
                                        Children
                                    </div>

                                </div>

                                {/* <div className="protectedLock">
                                    <span class="material-symbols-outlined">lock</span>
                                    <i class="fa-solid fa-lock"></i>
                                </div> */}

                            </div>

                        </div>

                    </div>

                    <button className="manageProfileBtn">
                        Manage Profiles
                    </button>


                </div>


            </div>
        </div>
    </>
  )
}

export default Profile