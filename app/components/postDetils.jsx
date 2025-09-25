export default async function PostDetils({ postId }) {
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 2000);
  });
  const respose = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`,
    {
      next: { revalidate: 120 },
    }
  );
  const post = await respose.json();

  return (
    <div
      style={{
        width: "100%",
        padding: "10px",
        borderRadius: "10px",
        backgroundColor: "white",
        color: "black",
      }}
    >
      <h1>{post.title}</h1>
      <hr />
      <p>{post.body}</p>
    </div>
  );
}
