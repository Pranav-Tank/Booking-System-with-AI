export const mapBlog = (blog) => ({
  id: blog.id,
  title: blog.title,
  excerpt: blog.excerpt,
  imageUrl: blog.imageUrl,
  author: blog.author,
  publishedAt: blog.publishedAt.toISOString(),
});
