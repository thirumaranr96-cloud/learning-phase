import React from 'react';
import './Login.css'

const Login=()=>{
    return(
        <>
        <div>
        <h2>sign in with email</h2>
        <p>make a database with json and document with this login</p>
        <form>
            <div><input type="mark"placeholder="Enter your mark"/></div>
            <div><input type="password" placeholder="your cgpa"/></div>
            
            <button type="submit">submit</button>
        </form>
        </div>
        </>
    )
}
export default Login;