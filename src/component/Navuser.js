import { Link } from "react-router-dom"

const Navuser =({lol,setlol})=>{
    return(
        <div className="navbar">
            <ul>
                <Link to='/'><li>Home</li></Link>
                {
                    lol ? 
                    <>
                     <Link to='/User'><li>Users</li></Link>
                     <button onClick={()=> setlol(false)}>logout</button>
                    
                    </>
                    :
                    <>
                    <button onClick={()=> setlol(true)}>login</button>
                    
                    </>
                }
                
            </ul>

        </div>

    )
}
export default Navuser