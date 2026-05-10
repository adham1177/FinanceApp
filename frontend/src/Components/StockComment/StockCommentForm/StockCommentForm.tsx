import React from 'react'
import * as Yup from "yup";
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

type Props = {
    symbol:string;
    handleComment :(e: CommentFormInputs) => void
};

type CommentFormInputs = {
    title: string;
    content: string;
};

const validation = Yup.object().shape({
 title: Yup.string().required("Title is required"),
 content: Yup.string().required("Content is required")
});

const StockCommentForm = ({symbol, handleComment}: Props) => {
    const {register, handleSubmit, formState: {errors}} = useForm<CommentFormInputs>({resolver: yupResolver(validation)})
  return (
    <form className="mt-4" onSubmit={handleSubmit(handleComment)}>
      <input
        type="text"
        id="title"
        className="mb-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 placeholder-gray-400 dark:placeholder-gray-500"
        placeholder="Title"
        {...register("title")}
      />
      {errors.title && <p className="text-red-500 text-sm mb-2">{errors.title.message}</p>}
      <div className="py-2 px-4 mb-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <label htmlFor="comment" className="sr-only">Your comment</label>
        <textarea
          id="comment"
          rows={4}
          className="px-0 w-full text-sm text-gray-900 dark:text-white border-0 focus:ring-0 focus:outline-none bg-transparent placeholder-gray-400 dark:placeholder-gray-500"
          placeholder="Write a comment..."
          {...register("content")}
        ></textarea>
      </div>
      {errors.content && <p className="text-red-500 text-sm mb-2">{errors.content.message}</p>}
      <button
        type="submit"
        className="inline-flex items-center py-2.5 px-4 text-xs font-medium text-white bg-lightGreen rounded-lg hover:opacity-80 transition-opacity"
      >
        Post comment
      </button>
    </form>
  )
}

export default StockCommentForm
