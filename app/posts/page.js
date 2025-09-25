import Todo from "../components/todo";
import Link from "next/link";
export default async function PostsPage() {
  const respose = await fetch("https://jsonplaceholder.typicode.com/posts", {
    next: { revalidate: 120 },
  });
  const posts = await respose.json();

  const postsJSX = posts.map((post) => {
    return (
      <Link
        style={{
          width: "70%",
          padding: "10px",
          borderRadius: "10px",
          backgroundColor: "white",
          color: "black",
          marginBottom: "20px",
        }}
        key={post.id}
        href={`/posts/${post.id}`}
      >
        <div>
          <h1>{post.title}</h1>
          <hr />
          <p>{post.body}</p>
        </div>
      </Link>
    );
  });
  return (
    <div>
      <h1>Posts Page</h1>
      <h1>{posts.title}</h1>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        {postsJSX}
      </div>
    </div>
  );
}
