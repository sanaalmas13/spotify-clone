import "./Bottom.css";

function Bottom(){
    return(
        <div className="bottom d-flex justify-content-between align-items-center px-5 text-light fw-bold">
            <div>
                <h6 className="text-light fw-bold"> Preview of Spotify </h6>
                <p>signup to get unlimited songs and podcasts with ocasional ads . No credit card is needed</p>
            </div>
            <div className="btn btn-light rounded-pill border-1 fw-bold btn-lg">Signup for free</div>
        </div>
    )
}

export default Bottom