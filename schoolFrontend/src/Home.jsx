import { useEffect, useState } from "react";
import "./Home.css";
import { Link } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";


function Home(){
  const [imagePath, setImagePath] = useState("");

  const isLoggedInUser = JSON.parse(localStorage.getItem("user"));
  const name = isLoggedInUser?.name;
  const Id = isLoggedInUser?.id;


  useEffect(()=>{
        if(!Id) return ;

        fetch(`http://127.0.0.1:8000/api/profile/${Id}`)
        .then(response=>{
            if(!response.ok){
                throw new Error("Faield to fetch profile");
            }
            return response.json();
        })
        .then(data=>{
            setImagePath(data.image || "")
        })
        .catch(error=>{
            console.error(error);
        })
    },[Id]);


    return (
    <div className="layout">
      <DashboardLayout>

            {/* <h2>Teacher Management</h2>

            <p>Here you can manage teachers.</p> */}

        </DashboardLayout>


      <div className="main-content">

        <nav className="navbar bg-light">
          <div className="container-fluid">
            <a className="navbar-brand" href="/">Navbar</a>

            <ul className="navbar-nav flex-row gap-4">
              <li className="nav-item">
                <a className="nav-link" href="/">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/features">Features</a>
              </li>
              <li className="nav-item">
                <span>
                  <Link to="/profile" title="Manage Profile">
                  {imagePath && (
                    <img
                        src={`http://127.0.0.1:8000/storage/${imagePath}`}
                        alt="User profile"
                        width="150"
                        className="mt-3 rounded"
                    />
                )}
                  </Link>
                  </span>
              </li>
            </ul>
          </div>
        </nav>

        <div className="page-content">
          <h1>School Management</h1>

          <div className="row">
            <div className="col-4 mx-auto">
              <div className="card">
                <div className="card-body">
                  Welcome! {name}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );

}
export default Home;