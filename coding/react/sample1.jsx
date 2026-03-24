import { useState, useEffect, useRef } from "react";

export default function CommentsFeed() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const lastIdRef = useRef(null);
  const[newIds, setNewIds]=useState(new Set());

  const fetchNewComments = async () => {
    const ctrl = new AbortController();
    try {
      const res = await fetch(
        `/api/comments?afterId=${lastIdRef.current}&limit=5`,
        { signal: ctrl.signal },
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.length === 0) return;
      //   setComments((prev) => [...data, ...prev]);
      setComments((prev) => {
        const existingIds = new Set(prev.map((c) => c.id));
        const newItems = data.filter((c) => !existingIds.has(c.id));
        const next = [...newItems, ...prev];
        lastIdRef.current = Math.max(
          lastIdRef.current,
          ...newItems.map((c) => c.id),
        );
        setNewIds(prevIds=> new Set([...prevIds, ...newItems.map(i=> i.id)]));
        return next;
      });
      setTimeout(()=> {
        setNewIds(prev=>{
            const updated = new Set(prev);
            newItems.forEach(c=> updated.delete(c.id));
            return updated;
        })
        
      }, 8000);
    } catch (e) {
      if (e.name !== "AbortError") setError(e);
    }
    return () => ctrl.abort();
  };

  useEffect(() => {
    const fetchComments = async () => {
      const ctrl = new AbortController();
      try {
        setLoading(true);
        const res = await fetch("/api/comments?limit=20", {
          signal: ctrl.signal,
        });
        if (!res.ok) {
          throw new Error("Failed to fetch");
        }
        const data = await res.json();
        setComments(data.reverse());
        lastIdRef.current = data[0]?.id ?? null;
      } catch (e) {
        if (e.name !== "AbortError") setError(e);
      } finally {
        setLoading(false);
      }
    };
    fetchComments();
    return () => ctrl.abort();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      fetchNewComments();
    }, 5000);
    return () => clearInterval(interval);
  });

  return (
    <div>
      <h2>Comments</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error:{error}</p>}
      <ul>
        {comments.map((c) => (
          <li key={c.id} className= {newIds.has(c.id)? "highlight" : ""}>
            {c.author}:{c.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
