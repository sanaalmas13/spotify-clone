import './Navbar.css';
import logo from "../assets/logo.png";
import HomeFilledIcon from '@mui/icons-material/HomeFilled';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import BrowseGalleryIcon from '@mui/icons-material/BrowseGallery';
import { Link } from 'react-router-dom';

function Navbar(){
    return(
        <nav className='navbar navbar-expand-lg navbar-dark bg-black px-4'>
            <div className='container-fluid'>
               <div className='nav-left d-flex '>
                    <img  src={logo} alt='spotify'
                    title="Spotify"
                    />
                    <div className="home-icon">
                     <HomeFilledIcon />
            
                    </div>
                    <div className='search-bar d-flex align-items-center d-none d-lg-flex'>
                      <SearchOutlinedIcon />  
                      <input
                      className='input-box'
                      type="text"
                    placeholder='what do you want to play    '
                      />
                      
                      <BrowseGalleryIcon className="browse-icon" />
                    </div>
                    <div className="mobile-search d-flex d-lg-none">
                   <SearchOutlinedIcon />
                    </div>
                     
                </div>
                <div className='nav-right ms-auto d-flex align-items-center justify-content-center gap-4 fw-bold '>
                    <div className='d-flex align-items-center justify-content-center gap-4 fw-bold d-none d-lg-flex'>
                  <Link to="/premium" className="nav-link">
                   Premium
                  </Link>

                <Link to="/download" className="nav-link">
                 Download
                </Link>

                 <Link to="/support" className="nav-link">
                  Support
                 </Link>
                </div>
                <div className="vr"></div>
                 <div className='d-flex align-items-center justify-content-center gap-2 gap-lg-4 fw-bold'>
                <Link to="/installApp" className='nav-link'>
                 InstallApp
                </Link>

                <Link to="/signup" className='nav-link'>Signup</Link>

                <Link to="/login" className='nav-link'>
                <button className='btn btn-light rounded-pill px-4 login-btn'>Login</button>
                </Link>
                </div>

                </div>
            </div>
        </nav>
    )
}

export default Navbar;