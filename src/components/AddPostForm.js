import React from "react";

export default function AddPostFoem({onAddPost }){
    const [title, setTitle] = React.useState("");
    const [content, setContent] = React.useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !content) return;
        onAddPost({
            id: Date.now(),
            title,
            content,
            date: new Date().toISOString().split('T')[0],
        });
        setTitle("");
        setContent("");
    };

    return (
        <form onSubmit={handleSubmit} className="add-post-form">
            <input 
              type="text"
              placeholder="Post title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea 
              placeholder="Post content"
              value={content}
              onChange={(e) => setContent(e.target.value)} 
            />
            <button type="submit">Add Post</button>
        </form>
    )
}