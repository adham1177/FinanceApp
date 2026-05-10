using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.DTOs.Comment;
using api.Helpers;
using api.Models;

namespace api.Interfaces
{
    public interface ICommentRepository
    {
        Task<List<Comment>> GetAllAsync(CommentQueryObject queryObject);

        Task<Comment?> GetByIdAsync(int id); // Can be null if not found

        Task<Comment> CreateAsync(Comment comment);

        Task<Comment?> UpdateAsync(int id, Comment updatedComment); // Returns updated comment or null if not found

        Task<Comment?> DeleteAsync(int id);
    }
}