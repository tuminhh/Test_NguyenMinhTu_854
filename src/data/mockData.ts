export interface VideoData {
  id: string;
  videoUrl: string;
  authorName: string;
  description: string;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
}

export const videos: VideoData[] = [
  {
    id: "v1",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    authorName: "@bigbuckbunny",
    description: "Big Buck Bunny is an animated comedy short film. 🐰",
    likesCount: 1250,
    commentsCount: 120,
    sharesCount: 45,
  },
  {
    id: "v2",
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4",
    authorName: "@friday_vibes",
    description: "Friday vibes! Getting ready for the weekend 🎉",
    likesCount: 8900,
    commentsCount: 432,
    sharesCount: 102,
  },
  {
    id: "v3",
    videoUrl: "https://media.w3.org/2010/05/sintel/trailer.mp4",
    authorName: "@sintel_movie",
    description: "Sintel Trailer - A compelling 3D animated short. 🐉",
    likesCount: 5432,
    commentsCount: 89,
    sharesCount: 210,
  },
];