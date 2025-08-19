import React from 'react'
import UserAddress from './UserAddress'

const UserProfile = (props) => {//{props ko thau na id,username,age } direct lekhda pani vayo and tala props .id ko thau ma id matra lekhda vayo
  return (
    <div className='border border-slate-300 w-[300px] p-4 rounded-md mb-4 ml-4'>
      <p>ID:{props.id}</p> 
      <p>UserName:{props.username}</p>
      <p>Age :{props.age}</p>
      
      <UserAddress address={props.address}/>
    </div>
  )
}

export default UserProfile