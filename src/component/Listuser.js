import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const Listuser=()=>{
 const [users,setusers] =useState([])
 const [loading,setloading]= useState(false)
 useEffect(()=>{
    axios.get("https://jsonplaceholder.typicode.com/users")
    .then((res)=> setusers(res.data))
    .then(()=>setloading(true))
    .catch((error)=>console.log(error))
    

 },[])
    return(
        <div className="user-list">
        {
            loading ? users.map((el,i,t)=><Link to={`/Profile/${el.id}`}><h2>{el.name}</h2></Link>)
            :<h2>loading</h2>
        }
        </div>

    )
}
export default Listuser