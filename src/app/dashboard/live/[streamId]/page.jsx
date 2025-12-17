// 'use client'
// import React, { useEffect, useRef, useState } from 'react';
// import ChatMessages from '@/components/PagesComponent/Chat/ChatMessages';
// import Link from 'next/link';

// export default function LiveStreamPage({ params }) {
//   const videoRef = useRef(null);
//   const [broadcast, setBroadcast] = useState(null);
//   const [expired, setExpired] = useState(false);
 
//   useEffect(() => { 
//     // 1) Fetch broadcast metadata by streamId
//     fetch(`/api/broadcasts/${params.streamId}`)
//       .then(res => res.json()) 
//       .then((data) => {
//         setBroadcast(data);
//         const now = new Date();
//         const exp = new Date(data.expiresAt);
//         setExpired(now > exp);

//         if (now >= new Date(data.startsAt) && now < exp) {
//           videoRef.current.src = data.videoUrl;
//           videoRef.current.play().catch(() => {});
//         }
//       })
//       .catch(console.error);
//   }, [params.streamId]);

//   if (!broadcast) { 
//     return <p>Loading broadcast...</p>;
//   }
//   if (expired) {
//     return <p>This promotion has ended.</p>;
//   } 

//   return (
//     <div className="p-4">
//       <h2 className="text-2xl font-bold mb-4">🔴 Live Broadcasting</h2>

//       <div className="flex flex-col md:flex-row gap-4">
//         {/* Video + business overlay */}
//         <div className="flex-1 relative">
//           <video
//             ref={videoRef}
//             controls
//             className="w-full h-auto rounded shadow border"
//           />
//           {/* Business info overlay */}
//           <div className="absolute bottom-4 left-4 bg-white bg-opacity-75 p-3 rounded shadow">
//             <h3 className="font-semibold">{broadcast.business.name}</h3>
//             <Link href={broadcast.business.link}>
//               <a target="_blank" className="text-blue-600 underline">
//                 Learn more
//               </a>
//             </Link>
//           </div>
//         </div>
 
//         {/* Chat */}
//         <div className="w-full md:w-[30%] max-h-[500px] overflow-y-auto rounded border shadow p-3 bg-white">
//           <h3 className="text-lg font-semibold mb-3">💬 Live Chat</h3>
//           <ChatMessages streamId={params.streamId} isLive={true} />
//         </div>
//       </div>
//     </div>
//   );
// }

// "use client";
// import { useState } from "react";

// export default function CreateLive() {
//   const [data, setData] = useState(null);
//   const [userId, setUserId] = useState(""); // user table id

//   const createLive = async () => {
//     if (!userId) {
//       alert("Enter valid user ID");
//       return;
//     }

//     const res = await fetch("https://admin.libwana.com/api/live/create", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         user_id: userId, // ONLY user_id needed
//       }),
//     });

//     const response = await res.json();
//     setData(response.live); // Laravel sends data inside "live"
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Create Live Stream</h2>

//       <input
//         type="number"
//         placeholder="Enter User ID (from users table)"
//         value={userId}
//         onChange={(e) => setUserId(e.target.value)}
//         style={{ padding: 8, marginBottom: 10, width: 250 }}
//       />

//       <br />

//       <button onClick={createLive} style={{ padding: "10px 20px" }}>
//         Start Live Stream
//       </button>

//       {data && (
//         <div style={{ marginTop: 20 }}>
//           <a
//             href={`/live/host?appID=${data.appID}&serverSecret=${data.serverSecret}&liveID=${data.liveID}&userID=${data.userID}&userName=${data.userName}`}
//             style={{ color: "blue", textDecoration: "underline" }}
//           >
//             Go to Host Page
//           </a>
//         </div>
//       )}
//     </div>
//   );
// }

// "use client";
// import { useEffect, useState } from "react";

// export default function CreateLive() {
//   const [users, setUsers] = useState([]);
//   const [userId, setUserId] = useState("");
//   const [data, setData] = useState(null);
 
//   // Load users
//   useEffect(() => {
//     fetch("https://admin.libwana.com/api/zegocloudUsers")
//       .then((res) => res.json())
//       .then((d) => setUsers(d));
//   }, []);

//   const createLive = async () => {
//     if (!userId) return alert("Select a user");

//     const res = await fetch("https://admin.libwana.com/api/live/create", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ user_id: userId }),
//     });
 
//     const response = await res.json();
//     setData(response.live);
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Create Live Stream</h2>

//       {/* Dropdown */}
//       <select
//         value={userId}
//         onChange={(e) => setUserId(e.target.value)}
//         style={{ padding: 8, width: 250 }}
//       >
//         <option value="">Select User</option>
//         {users.map((u) => (
//           <option key={u.id} value={u.id}>
//             {u.id} — {u.name}
//           </option>
//         ))}
//       </select>
 
//       <br /><br />

//       <button onClick={createLive}>Start Live Stream</button>

//       {data && (
//         <div>
//           <a href={`/dashboard/live/host?appID=${data.appID}&serverSecret=${data.serverSecret}&liveID=${data.liveID}&userID=${data.userID}&userName=${data.userName}`}>
//             Go to Host Page
//           </a>
//         </div>
//       )}
//     </div>
//   );
// }
// pages/live/[liveId].tsx  (or app directory equivalent)
// This example uses React + Next.js pages dir. Make sure it runs client-side only.
"use client";

import { useEffect, useState } from "react";
import api from "@/utils/axios";
import { useRouter } from "next/navigation";

export default function LivePage() {
  const [streams, setStreams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const router = useRouter();

  // ---------------------------------------------------------
  // FETCH MY LIVE STREAMS
  // ---------------------------------------------------------
  const loadStreams = async () => {
    try {
      const res = await axios.get("/my-live-streams");
      setStreams(res.data.streams);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStreams();
  }, []);

  // ---------------------------------------------------------
  // START LIVE STREAM
  // ---------------------------------------------------------
  const startLive = async () => {
    if (!title) return alert("Please enter a title");

    try {
      // const res = await axios.post("/live/start", {
      const res = await api.post("/live/start", {
        title: title,
      });

      const live = res.data.stream;

      // Redirect to host page
      router.push(`/dashboard/live/${live.live_id}`);
    } catch (err) {
      console.log(err);
      alert("Failed to start live");
    }
  };

  // ---------------------------------------------------------
  // STOP LIVE STREAM
  // ---------------------------------------------------------
  const stopLive = async (liveId) => {
    try {
      await axios.post("/live/stop", { live_id: liveId });
      loadStreams(); // refresh list
    } catch (err) {
      console.log(err);
      alert("Failed to stop live");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Live Streaming</h1>

      {/* START LIVE FORM */}
      <div className="p-4 border rounded-lg mb-6">
        <h2 className="text-lg font-semibold mb-2">Start New Live Stream</h2>

        <input
          type="text"
          className="border p-2 w-full rounded mb-3"
          placeholder="Enter live title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          onClick={startLive}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Start Live
        </button>
      </div>

      {/* SHOW MY LIVE STREAMS */}
      <h2 className="text-xl font-semibold mb-3">My Live Streams</h2>

      {loading ? (
        <p>Loading...</p>
      ) : streams.length === 0 ? (
        <p>No live streams found.</p>
      ) : (
        streams.map((stream) => (
          <div
            key={stream.id}
            className="border p-4 rounded mb-3 flex justify-between"
          >
            <div>
              <p><b>Title:</b> {stream.title}</p>
              <p><b>Live ID:</b> {stream.live_id}</p>
              <p>
                <b>Status:</b>{" "}
                {stream.is_live ? (
                  <span className="text-red-600">🔴 LIVE</span>
                ) : (
                  "⏹️ Offline"
                )}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {stream.is_live ? (
                <>
                  <button
                    onClick={() =>
                      router.push(`/dashboard/live/${stream.live_id}`)
                    }
                    className="bg-green-600 text-white px-3 py-2 rounded"
                  >
                    Go Live Room
                  </button>

                  <button
                    onClick={() => stopLive(stream.live_id)}
                    className="bg-red-600 text-white px-3 py-2 rounded"
                  >
                    Stop Live
                  </button>
                </>
              ) : (
                <p className="text-gray-500">Not Live</p>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
