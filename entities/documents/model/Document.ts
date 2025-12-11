export interface Document {
  id: number
  file_name: string
  version: string
  size: string
  upload_date: string
  body?: string
  userId?: number
}

export interface Post {
  id: number
  title: string
  body: string
  userId: number
}


export function transformPostToDocument(post: Post, index: number): Document {
  const versions = ['1.0', '1.1', '2.0', '2.1', '1.5']
  const sizes = ['2.5 MB', '1.8 MB', '3.2 MB', '950 KB', '4.1 MB', '1.2 MB', '2.9 MB', '1.5 MB', '3.7 MB', '2.1 MB']
  
  const uploadDate = new Date()
  uploadDate.setDate(uploadDate.getDate() - index)
  
  return {
    id: post.id,
    file_name: post.title,
    version: versions[index % versions.length],
    size: sizes[index % sizes.length],
    upload_date: uploadDate.toLocaleDateString('ru-RU'),
    body: post.body,
    userId: post.userId,
  }
}
