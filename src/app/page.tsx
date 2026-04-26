"use client";
import { useState } from "react";

export default function Page() {
  const [page, setPage] = useState("home");

  const posts = [
    { title: "Post 1", img: "https://images.unsplash.com/photo-1499750310107-5fef28a66643" },
    { title: "Post 2", img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2" },
  ];

  return (
    <div className="min-h-screen">
      <nav className="flex justify-between p-4 bg-pink-400 text-white">
        <h1>Blog</h1>
        <div className="flex gap-6">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("posts")}>Posts</button>
          <button onClick={() => setPage("contact")}>Contact</button>
        </div>
      </nav>

      {page === "posts" && (
        <div className="grid grid-cols-2 gap-4 p-6">
          {posts.map((p, i) => (
            <div key={i} className="shadow rounded p-3">
              <img src={p.img} className="h-40 w-full object-cover" />
              <h3 className="mt-2">{p.title}</h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}