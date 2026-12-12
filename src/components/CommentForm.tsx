import React, { useState } from "react";

import styles from "./CommentForm.module.css";

type Props = {
    onAddComment: (author: string, body: string) => void;
};

const CommentForm: React.FC<Props> = ({ onAddComment }: Props) => {
    const [author, setAuthor] = useState<string>("");
    const [comment, setComment] = useState<string>("");

    const addComment = () => {
        if (comment.trim() === "" || author.trim() === "") {
            alert("Author and comment cannot be empty.");
            return;
        }
        onAddComment(author.trim(), comment.trim());
        setAuthor("");
        setComment("");
    };

    return (
        <form
            className={styles.commentForm}
            onSubmit={(event) => {
                event.preventDefault();
                addComment();
            }}
        >
            <label htmlFor="author-input">Author:</label>
            <input id="author-input" value={author} onChange={(e) => setAuthor(e.target.value)} />
            <label htmlFor="comment-input">Comment:</label>
            <textarea id="comment-input" value={comment} onChange={(e) => setComment(e.target.value)} rows={4} />
            <button type="submit">Add comment</button>
        </form>
    );
};

export default CommentForm;
