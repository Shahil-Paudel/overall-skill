import React from 'react'


export const UserCard = () => {
    const user=[
        {id:101,username:"john",age:24},
        {id:102,username:"john2",age:23},
        {id:103,username:"john3",age:21},
    ]
  return (
    <div>

    {user.map(user =>(//{} shows output in result but if () shows in same
      <div  key = {user.id} className='border border-slate-400 p-4 rounded-md w-fit '>
            <p>ID: {user.id}</p>
            <p>Username: {user.username}</p>
            <p>Age:{user.age}</p>

        </div>
    )) }
    </div>
  )
}
 export default UserCard