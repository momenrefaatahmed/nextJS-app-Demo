export default function ShowArticlePage(props){
  console.log(props);
  return <div>Show Article Page
    <h1>
      {props.params.title}
    </h1>
  </div>;
}