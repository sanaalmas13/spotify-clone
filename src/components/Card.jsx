import "./Card.css";
import PlayCircleIcon from '@mui/icons-material/PlayCircle';


function Card({image, title, description,circle}){
    return(
        <div className=" spotify-card  border-0">
            <img src={image} alt={title} 
            className={`card-img-top ${circle ? "artist-img" : ""}`} 
           
            />


            <div className="play-btn">
             <PlayCircleIcon/>
            </div>

            <div className="card-body">
                <h6 className="card-title fw-bold text-white">{title}</h6>
                <p className="card-text text-secondary">{description}</p>
            </div>
      
        </div>
    )
}

export default Card