import PostDetils from "@/app/components/postDetils";
import { Suspense } from "react";
export default async function PostDetilsPage({ params }) {
  const postId = params.postId;
  const loadingJSX = (
    <div>
      <h1>Loading...</h1>
    </div>
  );

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <h1>Post Details Pag</h1>
      <div
        style={{
          width: "70%",
          padding: "10px",
          borderRadius: "10px",
          backgroundColor: "white",
          color: "black",
          marginTop: "20px",
        }}
      >
        <Suspense fallback={loadingJSX}>
          <PostDetils postId={postId} />
        </Suspense>
      </div>
    </div>
  );
}
