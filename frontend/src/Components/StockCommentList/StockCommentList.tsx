import React from 'react'
import { CommentGet } from '../../Models/Comment';
import StockCommentListItem from '../StockCommentListItem/StockCommentListItem';

type Props = {
    comments: CommentGet[];
}

const StockCommentList = ({comments}: Props) => {
  return (
    <>
    {comments ? comments.map((comment) => {
        return <StockCommentListItem key={comment.title} comment={comment}/>
    }) : ""}
    </>
  )
}

export default StockCommentList