//------------------------------------------------question-----------------------------
// import React,{useState,useEffect} from 'react'
// const useUser = () => {
//     const [users,setUsers] = useState(null), 
// [error,setError] = useState(null); 

// useEffect(()=>{ 
// 	fetch(url) 
// 	.then((res)=>res.json()) 
// 	.then((data)=>setUsers(data)) 
// },[]); 

// return [users,error]; 
// };

// export const Loading = () => {
//   return (
//     <div>Loading...</div>
//   )
// }

// const User = () => {
//     const [users, error] = useUser();
//     if(error){
//         return <Loading></Loading>
//     }
//   return (
//     {users.map((rec,idx)=>{
//         return <div key = {rec.id}>{rec.name}</div>
//     })}
//   )
// }

//------------------------fix------------------------------------------------

import { useState, useEffect } from "react";

const url = "https://jsonplaceholder.typicode.com/users";

const useUser = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error("Error fetching users");
        }
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        setError(err);
      }
    };
    fetchUsers();
  }, []);

  return [users, error];
};

export const Loading = () => {
  return <div>Loading...</div>;
};

const User = () => {
  const [users, error] = useUser();

  if (error) {
    return <div>Error loading users</div>;
  }

  if (!users.length) {
    return <Loading />;
  }

  return (
    <>
      {users.map((rec) => {
        return <div key={rec.id}>{rec.name}</div>;
      })}
    </>
  );
};
