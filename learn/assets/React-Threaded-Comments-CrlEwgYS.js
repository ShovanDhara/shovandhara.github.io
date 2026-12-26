var e=`// Problem: Threaded comments
// Show comments and replies. Add a reply under a comment.

import { useState } from 'react';

const INITIAL = [
  {
    id: 1,
    text: 'First comment',
    replies: [{ id: 2, text: 'A reply', replies: [] }],
  },
];

function Comment({ comment, onReply }) {
  const [draft, setDraft] = useState('');

  return (
    <div style={{ marginLeft: 12 }}>
      <p>{comment.text}</p>
      <input value={draft} onChange={(event) => setDraft(event.target.value)} />
      <button
        type="button"
        onClick={() => {
          if (!draft.trim()) return;
          onReply(comment.id, draft.trim());
          setDraft('');
        }}
      >
        Reply
      </button>
      {comment.replies.map((reply) => (
        <Comment key={reply.id} comment={reply} onReply={onReply} />
      ))}
    </div>
  );
}

function addReply(comments, parentId, text) {
  return comments.map((comment) => {
    if (comment.id === parentId) {
      return {
        ...comment,
        replies: [...comment.replies, { id: Date.now(), text, replies: [] }],
      };
    }
    return { ...comment, replies: addReply(comment.replies, parentId, text) };
  });
}

export function ThreadedComments() {
  const [comments, setComments] = useState(INITIAL);

  return comments.map((comment) => (
    <Comment
      key={comment.id}
      comment={comment}
      onReply={(id, text) => setComments((current) => addReply(current, id, text))}
    />
  ));
}
`;export{e as default};
//# sourceMappingURL=React-Threaded-Comments-CrlEwgYS.js.map