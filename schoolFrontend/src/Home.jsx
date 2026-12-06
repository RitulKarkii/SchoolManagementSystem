import { useEffect, useState } from "react";
import "./Home.css";
import { Link } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";


function Home(){
  const [imagePath, setImagePath] = useState("");

  const isLoggedInUser = JSON.parse(localStorage.getItem("user"));
  const name = isLoggedInUser?.name;
  const Id = isLoggedInUser?.id;

  const [students, setStudents] = useState("");
  const [teachers, setTeachers] = useState("");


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

    // count students

    async function getStudents(){
        try{
            const response = await fetch("http://127.0.0.1:8000/api/studentDashboard");
            const data = await response.json();
            setStudents(data.data);
        }catch(error){
            console.log(error);
        }
    }

    useEffect(() => {
    getStudents();
}, []);

const studentCount = students.length;

// count teachers

async function getTeachers(){
        try{
            const response = await fetch("http://127.0.0.1:8000/api/teacherDashboard");
            const data = await response.json();
            setTeachers(data);
        }catch(error){
            console.log(error);
        }
    }

  useEffect(()=>{
    getTeachers();
  },[]);

  const teacherCount = teachers.length;


    return (
    <div className="layout">
      <DashboardLayout>

            {/* <h2>Teacher Management</h2>

            <p>Here you can manage teachers.</p> */}

        </DashboardLayout>


      <div className="main-content w-75" style={{ marginLeft: "18%" }}>

        <nav className="navbar navbar-expand-lg bg-light">
    <div className="container-fluid">

        {/* Brand */}
        <Link className="navbar-brand" to="/">
            Navbar
        </Link>

        {/* Navigation Links */}
        <ul className="navbar-nav flex-row align-items-center gap-4 ms-auto">

            <li className="nav-item">
                <Link className="nav-link" to="/">
                    Home
                </Link>
            </li>

            <li className="nav-item">
                <Link className="nav-link" to="/features">
                    Features
                </Link>
            </li>

            <li className="nav-item">
                <Link className="nav-link" to="/register">
                    Register
                </Link>
            </li>

            {/* Profile */}
            <li className="nav-item">
                <Link
                    to="/profile"
                    title="Manage Profile"
                    className="d-flex align-items-center gap-2 text-decoration-none"
                >
                    {imagePath && (
                        <img
                            src={`http://127.0.0.1:8000/storage/${imagePath}`}
                            alt="User profile"
                            className="rounded-circle"
                            style={{
                                width: "50px",
                                height: "50px",
                                objectFit: "cover"
                            }}
                        />
                    )}

                    <span className="material-symbols-outlined text-primary">
                        account_circle
                    </span>
                </Link>
            </li>

        </ul>
    </div>
</nav>

        <div className="page-content">
          {/* <h1>School Management</h1> */}

          <div className="row border rounded-4 mb-2">
            <div className="col-8 ">
                  Welcome! {name}
                  <p>Manage your school easily and efficiently</p>
   
            </div>
              <div className="col-4 text-center">{new Date().toLocaleDateString("en-GB")}</div>
          </div>

          <div className="row d-flex justify-content-between">

            <div className="col-4 border w-12 rounded-4 text-center  ">
              <div className="d-flex align-items-center justify-content-center gap-2 ">
                <span className="material-symbols-outlined" style={{ color: "blue" }}>
                  person_add
              </span>
              Total Students</div>
              <div>{studentCount}</div>
            </div>

            <div className="col-4 border w-12 rounded-4 text-center  ">
              <div className=" d-flex align-items-center justify-content-center gap-2">
                <span className="material-symbols-outlined" style={{ color: "blue", fontsize:"24px" }}>
                  person_add
              </span>
              Total Teachers
              </div>
              <div>{teacherCount}</div>
            </div>

            <div className="col-4 border w-12 rounded-4 text-center ">
              <div className="d-flex align-items-center justify-content-center gap-2"><span className="material-symbols-outlined" style={{ color: "blue",fontSize: "24px" }}>
                  menu_book
              </span>
              Total Classes</div>
              </div>
          </div>

        </div>

      </div>
    </div>
  );

}
export default Home;