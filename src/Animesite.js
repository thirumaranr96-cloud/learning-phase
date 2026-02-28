import React from 'react';
import './Animesite.css'

const Animesite=()=>{
    return(
        <center>
        <div className='card'>
        <h2>sing in with email</h2>  
         <p>make a database with json and document with this login</p> 
         <form>
         <div className='control'>
            <div><input type="text" placeholder="Name" /></div>
            <div><input type="Email"placeholder="Enter your email"/></div>
            <div><input type="password"placeholder="Enetr your password"/></div>
            
            <div><a href='#'className='forget'>Forget password?</a></div>
            <div><button type="submit">Login</button></div>
         </div>
         </form>
         </div>
        </center>
        
    )
}
export default Animesite