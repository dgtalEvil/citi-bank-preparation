// Snippet A — useEffect Dependencies & Cleanup 

// Problem: 

// import { useEffect, useState } from "react"; 
 
// function Users() { 
//   const [users, setUsers] = useState([]); 
//   const [orgId, setOrgId] = useState("acme"); 
 
//   useEffect(() => { 
//     fetch(`/api/users?org=${orgId}`) 
//       .then((r) => r.json()) 
//       .then(setUsers); 
//   }, []); // ❌ orgId not in deps; no cleanup 
 
//   return ( 
//     <div> 
//       <select value={orgId} onChange={e => setOrgId(e.target.value)}> 
//         <option value="acme">Acme</option> 
//         <option value="globex">Globex</option> 
//       </select> 
//       <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul> 
//     </div> 
//   ); 
// } 
 

// What to fix / optimize (expected): 
// Missing orgId in dependency array → data doesn’t refetch on org change. 
// No abort on re-render/unmount → potential race & memory leak. 
// Optional: loading/error states. 

// ---------------------One correct approach: -----------------------------------------------

import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [orgId, setOrgId] = useState("acme");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    const run = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/users?org=${orgId}`, {
          signal: ctrl.signal,
        });
        if (!res.ok) {
          throw new Error("Error fetching users");
        }
        const data = await res.json();
        setUsers(data);
      } catch (e) {
        if (e.name !== "AbortError") setError(e);
      } finally {
        setLoading(false);
      }
    };

    run();
    return () => ctrl.abort();
  }, [orgId]);

  return (
    <div>
      <label>
        Org:
        <select value={orgId} onChange={(e) => setOrgId(e.target.value)}>
          <option value="acme">Acme</option>
          <option value="globex">Globex</option>
        </select>
      </label>
      {loading && <p>Loading...</p>}
      {error && <p>Failed: {String(error)}</p>}
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
}
