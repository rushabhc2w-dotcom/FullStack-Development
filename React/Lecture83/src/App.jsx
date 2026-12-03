import React, { Suspense } from 'react';

import { use } from 'react';

const fetchData = ()=>fetch('http://localhost:3000/users').then((response)=>response.json());

const userResource = fetchData();
export default function App(){
  return (
    <div>
      <h1>use API in React js</h1>
    <Suspense fallback={<h3>Loading...</h3>}>
      <Users userResource={userResource}/>
    </Suspense>
    </div>
  );

}

const Users=({userResource})=>{
  const userData = use(userResource);
  console.log(userData.users);

  return(
    <div>
      <h1>Users List</h1>
      {
       userData?.map((user) => (
          <h1 key={user.id}>{user.name}</h1>
        ))
      }
    </div>
  )
}