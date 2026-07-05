function CommentList({ comments }) {
  return (
    <div style={{ marginTop: 30 }}>
      <h2>Комментарии</h2>

      {comments.map((comment) => (
        <div
          key={comment.id}
          style={{
            marginTop: 15,
            padding: 15,
            border: "1px solid teal",
          }}
        >
          <h4>{comment.email}</h4>
          <strong>{comment.name}</strong>
          <div>{comment.body}</div>
        </div>
      ))}
    </div>
  );
}

export default CommentList;