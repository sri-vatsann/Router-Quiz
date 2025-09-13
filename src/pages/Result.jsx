import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Result = ({user, score}) => {
    const navigator = useNavigate();
   
   useEffect(() =>{
    if(!user){
        navigator("/")
    }
   },[user])
   
    

  return (
    <div>

        <h2 className='text-4xl font-bold'> Quiz Completed..!</h2>
        <h2 className='mt-2 font-semibold' >Hello <span
             style={{
                textTransform:"uppercase"
             }}>
                 {user}
            </span>, your Score is {score}</h2>
        <button className='mt-2'><a href="/home">Back to Home</a></button>
    
    </div>
  )
}

export default Result