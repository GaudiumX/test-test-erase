let nextId = 1;

export function createPost({ title, body, authorId, tags = [] } = {}) {
  return {
    id: nextId++,
    title,
    body,
    authorId,
    tags: [...tags],
    createdAt: new Date().toISOString(),
  };
}

export function getPostsByAuthor(posts, authorId) {
  return posts.filter((p) => p.authorId === authorId);
}

export function countPostsByAuthor(posts, authorId) {
  return posts.filter((p) => p.authorId === authorId).length;
}
