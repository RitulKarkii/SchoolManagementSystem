import { useState } from "react";
import { useEffect } from "react";
import DashboardLayout from "./layouts/DashboardLayout";


function Profile(){
    const [image,setImage] = useState(null);
    // const [userId, setUserId] = useState("1");
    const [imagePath, setImagePath] = useState("");
    const [updateImageFile, setUpdateImageFile] = useState(null);
    const [message,setMessage] = useState("");
    const isLoggedInUser = JSON.parse(localStorage.getItem("user"));
        const Id = isLoggedInUser?.id;
    const [showUpdateProfile, setShowUpdateProfile] = useState(false);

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

    const handleUpload = async (e)=>{
        e.preventDefault();

        if(!image){
            setMessage("Please select an Image");
            return;
        }

        const formData = new FormData();
        
        formData.append("image",image);
        formData.append("id",Id);

        try{
            const response = await fetch("http://127.0.0.1:8000/api/upload-image",
                {
                    method:"POST",
                    body:formData,
                }
            );

            const data = await response.json();

            if(!response.ok){
                throw new Error(data.message || "Upload Faield");
            }

            setImagePath(data.path);
            setMessage(data.message)
        }
        catch(error){
            setMessage(error.message);
        }
    };

    async function updateImage(e){
        e.preventDefault();

        const formData = new FormData();
        formData.append("image",updateImageFile

        );
        try{
            const response = await fetch(`http://127.0.0.1:8000/api/updateProfile/${Id}`,{
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if(!response.ok){
                throw new Error(data.message || "Image update failed");
            }

            setImagePath(data.path);
            setMessage(data.message);
            setUpdateImageFile(null);
        }catch(error){
            setMessage(error.message);
        }
    }

    return(
        <>
        <DashboardLayout>
        <div className="container mt-4">
            <h2>Upload Profile Image</h2>

            <form onSubmit={handleUpload}>
                <p>{Id ?? "Not Logged-In"}</p>
               

                <label>Select Image</label>
                <input
                    type="file"
                    className="form-control mb-3"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                    required    
                />

                <button type="submit" className="btn btn-primary">
                    Upload Image
                </button>
            </form>

            <p className="mt-3">{message}</p>
            {imagePath &&(
                <img 
                src={`http://127.0.0.1:8000/storage/${imagePath}`}
                alt="User profile"
                    width="150"
                    className="mt-3 rounded"
                />
            )}

            <div>
                <button onClick={()=>setShowUpdateProfile(true)} >Update the image </button>
            </div>
        </div>

         

       {showUpdateProfile && (
         <div>
            <form onSubmit={updateImage}>               

                <label>Select Image</label>
                <input
                    type="file"
                    className="form-control mb-3"
                    accept="image/*"
                    onChange={(e) => setUpdateImageFile(e.target.files[0])}
                    required
                />

                <button type="submit" className="btn btn-primary" >
                    Upload Image
                </button>
            </form>
        </div>
       )}
       </DashboardLayout>   
        </>
    )
}

export default Profile;