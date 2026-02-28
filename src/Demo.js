import React from'react'
import './Demo.css'

const Demo=({test:{name}})=>{
    console.log(name)
    return (
        <>
        <h1>DEMO</h1>
        <h2>{name}</h2>
        
        </>
    )
}
export default Demo