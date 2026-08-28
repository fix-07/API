import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Profile =()=>{
    const{id}=useParams()
    const [user,setuser] =useState({})
 const [loading,setloading]= useState(false)
 useEffect(()=>{
    axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
    .then((res)=> setuser(res.data))
    .then(()=>setloading(true))
    .catch((error)=>console.log(error))}
    ,[])
    
    return(
        <div className="profile-page">
        {
            loading ?
            <div className="profile-card">
                <h1>{user.name}</h1>
                <h1>{user.email}</h1>
                <h2>{user.address.street}</h2>
            </div>
            :<h1>loading</h1>
        }

        </div>
    )
}
export default Profile;