import React from "react";
import Post from "./components/Post";
import AddPostFoem from "./components/AddPostForm";
import './App.css';

export default function App() {
  const [posts, setPosts] = React.useState([
    { id: 1, title: "First Post", content: "this is the content of the first post.", data: ""},
    {id: 2, title: "Second Post", content: "this is the content of the secont post", date: ""}
  ]);

  const addPost = (newPost) => {
    setPosts([newPost, ...posts])
  };

  return (
    <div className="App">
      <h1>My Blog</h1>
      <AddPostFoem onAddPost={addPost} />
      {posts.length === 0 ? (
        <p>No posts yet!</p>
      ) : (
        posts.map((post) => (
          <Post 
            key={post.id}
            title={post.title}
            content={post.content}
            date={post.data} 
          />
        ))
      )}
    </div>
  );
}