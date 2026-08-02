import "./Home.css";
import Sidebar from "../components/Sidebar";
import MainContent from "../components/MainContent";

function Home(){
  return(
    <div className="home-page bg-dark">

      <div className="container-fluid">
        <div className="row">

          <div className="col-lg-3 d-none d-lg-block">
            <Sidebar />
          </div>

          <div className="col-12 col-lg-9">
            <MainContent />
          </div>

        </div>
      </div>

    </div>
  )
}

export default Home;