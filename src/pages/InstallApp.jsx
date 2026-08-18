import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./InstallApp.css";
import Bottom from "../components/Bottom";
import ins from "../assets/images/ins.png";
import logo from "../assets/logo.png";


function InstallApp(){
    return(
        <div>
            <Navbar/>
            <div className="container-fluid ">
                <div className="row">
                    <div className="col-lg-3 d-none d-lg-block">
                        <Sidebar/>
                    </div>

                    <div className="col-12 col-lg-9" >
                     <div className="installApp">
                        <div className="inner-box">
                          <img
                          src={ins}
                          />
                          <div className="text-area">
                            <div className="ins-logo">
                          <img src={logo} />
                          <h6>Spotify</h6> 
                          
                          </div> 
                          <div className="detail"><h3>Downlaod Spotify for windows</h3>
                           <p>
                            Enjoy millions of songs and podcasts, anytime and anywhere see what your friend listening to in real time.
                           </p>
                          </div>
                          </div>
                        </div>
                     </div>
                    </div>
                </div>
            </div>
            <Bottom/>
        </div>
    )
}

export default InstallApp