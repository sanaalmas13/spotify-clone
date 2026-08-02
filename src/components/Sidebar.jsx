import { useState } from "react";
import "./Sidebar.css";
import AddIcon from '@mui/icons-material/Add';
import QueueMusicIcon from '@mui/icons-material/QueueMusic';
import BubbleChartIcon from '@mui/icons-material/BubbleChart';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';

function Sidebar(){

    const [popup, setPopup] = useState(false);

    return(
    <div className="sidebar bg-dart text-light p-3 rounded-3 mt-4 " >
             
    <div className="header d-flex justify-content-between position-relative">
             <h5>Your Library</h5>    
             <button className="btn btn-dark create-btn rounded-pill px-3 fw-bold"
             onClick={()=>{setPopup(!popup)}}
             >
                <AddIcon />
                Create
             </button>
        { popup && (
           
                <div className="popup">
                 <div className="popup-item">
                    <QueueMusicIcon/>
                    <h5>Playlist</h5>
                    <p>create a playlist with song and episode</p>
                 </div>
                  <div className="popup-item">
                    <BubbleChartIcon/>
                    <h5>Blend</h5>
                    <p>Combine your friends's tastes in your playlist</p>
                 </div>
                  <div className="popup-item">
                    <FolderOpenIcon/>
                    <h5>Folder</h5>
                    <p>Oragnize your folder</p>
                 </div>
                
                
            </div>
        )

        }     
     </div>  
    <div className="sidebar-card p-3 rounded-3 mt-4 ">
       
        <h5 className="fw-bold">
          Create your first playlist
        </h5>

        <p>
          It's easy, we'll help you
        </p>

        <button className="btn btn-light rounded-pill fw-bold px-4">
          Create playlist
        </button>
        
    </div>

    <div className="sidebar-card p-3 rounded mt-4">

        <h5 className="fw-bold">
          Let's find some podcasts to follow
        </h5>

        <p>
          We'll keep you updated on new episodes
        </p>

        <button className="btn btn-light rounded-pill fw-bold px-4">
          Browse podcasts
        </button>

    </div>

     <div className="f-links d-flex flex-wrap gap-3 mt-5 small text-secondary">

        <span>Legal</span>
        <span>Safety & Privacy Center</span>
        <span>Privacy Policy</span>
        <span>Cookies</span>
        <span>About Ads</span>
        <span>Accessibility</span>
        <span>Safety & Privacy Center</span>
        <span>Privacy Policy</span>

      </div>

       <button className="btn btn-outline-light rounded-pill mt-5 px-4">
        🌐 English
      </button>
 
                
</div>
    )
}

export default Sidebar