import React from 'react'
import { CommentGet } from '../../Models/Comment';

type Props = {
    comment: CommentGet;
}

const StockCommentListItem = ({comment}: Props) => {
  return (
    <div className="relative grid grid-cols-1 gap-4 ml-4 p-4 mb-4 w-full border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 shadow-lg">
      <div className="relative flex gap-4">
        <div className="flex flex-col w-full">
          <div className="flex flex-row justify-between">
            <p className="relative text-xl whitespace-nowrap truncate overflow-hidden text-gray-900 dark:text-white">
              {comment.title}
            </p>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">@{comment.createdBy}</p>
        </div>
      </div>
      <p className="-mt-4 text-gray-500 dark:text-gray-400">{comment.content}</p>
    </div>
  )
}

export default StockCommentListItem
