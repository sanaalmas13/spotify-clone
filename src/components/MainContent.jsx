import homeData from "../components/data/homeData";
import Card from "./Card";
import "./MainContent.css";
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import XIcon from '@mui/icons-material/X';

function MainContent(){
    return(
        <div className="main-content mt-4 rounded-3">

        {homeData.map((section) => (
            <div className="section" key={section.id}>

                <h2 className="section-title text-white m-3
                 mt-4 mb-5"
                >
                    {section.heading}
                </h2>

                <div className="row g-3">

                    {section.items.map((item) => (

                        <div 
                          className="col-6 col-md-4 col-lg-2" 
                          key={item.id}
                        >

                            <Card
                              key={item.id}
                              image={item.image}
                              title={item.title}
                              description={item.description}
                              circle={section.heading === "Popular Artists"}
                            />
                            

                        </div>

                    ))}

                </div>

                

            </div>
        ))}
         <footer className="spotify-footer ">

            <div className="footer-links d-flex justify-content-around  mt-5">

                <div>
                    <h5>Company</h5>
                    <p>About</p>
                    <p>Jobs</p>
                    <p>For the Record</p>
                </div>

                <div>
                    <h5>Communities</h5>
                    <p>For Artists</p>
                    <p>Developers</p>
                    <p>Advertising</p>
                </div>
                 <div>
                    <h5>Useful Links</h5>
                    <p>Support</p>
                    <p>Free Mobile App</p>
                </div>
                 <div className="social-icons d-flex gap-2">

                <div className="social-circle">
                    <FacebookIcon />
                </div>

                <div className="social-circle">
                    <LinkedInIcon />
                </div>

                <div className="social-circle">
                    <InstagramIcon />
                </div>

                <div className="social-circle">
                    <XIcon />
                </div>

            </div>



            </div>
                         <hr className="footer-line"/>

            <p className="copyright text-center fw-bold">
                © 2026 Spotify Clone
            </p>

        </footer>


        </div>
    )
}

export default MainContent;