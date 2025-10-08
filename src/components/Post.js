export default function Post({ title, content, date }){
    return(
        <div className="card">
            <h2>{ title}</h2>
            <p>{ content}</p>
            {date && <small>Published on: {date}</small>}
        </div>
    );
}