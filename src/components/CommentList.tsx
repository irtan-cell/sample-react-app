import CommentItem from "./CommentItem";
import Comment from "../types/Comment";

import React, { useState } from "react";
import CommentForm from "./CommentForm";

type Props = {
    styled: boolean;
};

const BasicCommentList: React.FC<Props> = ({ styled }: Props) => {
    const [comments, setComments] = useState<Comment[]>([
        {
            id: "comment-1",
            body:
                "Any fool can write code that a computer can understand.\n" +
                "Good programmers write code that humans can understand.\n" +
                " ~ Martin Fowler",
            author: "Benedict",
            timestamp: new Date(2022, 10, 28, 10, 33, 30),
        },
        {
            id: "comment-2",
            body: "Code reuse is the Holy Grail of Software Engineering.\n" + " ~ Douglas Crockford",
            author: "Casey",
            timestamp: new Date(2022, 11, 1, 11, 11, 11),
        },
        {
            id: "comment-3",
            body: "Nine people can't make a baby in a month.\n" + " ~ Fred Brooks",
            author: "Duuet",
            timestamp: new Date(2022, 11, 2, 10, 30, 0),
        },
    ]);

    const addComment = (author: string, body: string) => {
        const newComment: Comment = {
            id: crypto.randomUUID(),
            author,
            body,
            timestamp: new Date(),
        };

        setComments((currentComments) => [...currentComments, newComment]);
    };

    return (
        <>
            <ul>
                {comments.map((comment) => (
                    <CommentItem comment={comment} styled={styled} key={comment.id} />
                ))}
            </ul>

            <CommentForm onAddComment={addComment} />
        </>
    );
};

export default BasicCommentList;
