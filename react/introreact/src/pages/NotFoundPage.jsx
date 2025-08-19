import React from 'react'
import { useNavigate } from 'react-router-dom'

const NotFoundPage = () => {
    {/* yo yauta syntax nai ho*/}
     const nagivate = useNavigate()
    const handleNavigate=()=>{
       nagivate ("/")
    }
  return (
    <div>
        404 Page Not Found
        <button onClick={handleNavigate}className='bg-teal-600 text-white px-4 py-2 rounded-md'>
            go back to home page
        </button>
    </div>
  )
}

export default NotFoundPage