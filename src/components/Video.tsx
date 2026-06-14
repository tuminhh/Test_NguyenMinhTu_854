"use client";

import { useEffect, useRef, useState } from "react";
import { Heart, MessageCircle, Share2, Play } from "lucide-react";
import { VideoData } from "../data/mockData";

interface VideoCardProps {
  data: VideoData;
}

export default function VideoCard({ data }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  
  
  const [likes, setLikes] = useState<number>(data.likesCount);

  //Intersection Observer
  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.6, 
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          videoRef.current?.play();
          setIsPlaying(true);
        } else {
          videoRef.current?.pause();
          setIsPlaying(false);
        }
      });
    }, options);

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) observer.unobserve(videoRef.current);
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      videoRef.current?.pause();
      setIsPlaying(false);
    } else {
      videoRef.current?.play();
      setIsPlaying(true);
    }
  };

  const toggleLike = () => {
    if (isLiked) {
      setLikes((prev: number) => prev - 1);
      setIsLiked(false);
    } else {
      setLikes((prev: number) => prev + 1);
      setIsLiked(true);
    }
  };

  return (
    <div className="relative w-full h-full bg-black snap-start flex justify-center items-center">
      <div className="relative w-full h-full sm:w-[400px] sm:h-[90%] sm:rounded-xl overflow-hidden shadow-lg bg-black">
        <video
          ref={videoRef}
          src={data.videoUrl}
          className="w-full h-full object-cover cursor-pointer"
          loop
          muted
          onClick={togglePlay}
          playsInline
        />

        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Play className="w-16 h-16 text-white opacity-50 fill-current" />
          </div>
        )}

        <div className="absolute bottom-4 left-4 right-16 text-white">
          <h3 className="font-bold text-lg mb-1">{data.authorName}</h3>
          <p className="text-sm line-clamp-2">{data.description}</p>
        </div>

        <div className="absolute bottom-4 right-4 flex flex-col items-center space-y-6">
          <button onClick={toggleLike} className="flex flex-col items-center">
            <div className="p-2 bg-gray-800/50 rounded-full">
              <Heart
                className={`w-7 h-7 transition-colors ${
                  isLiked ? "text-red-500 fill-red-500" : "text-white"
                }`}
              />
            </div>
            <span className="text-white text-xs mt-1 font-semibold">{likes}</span>
          </button>

          <button className="flex flex-col items-center">
            <div className="p-2 bg-gray-800/50 rounded-full">
              <MessageCircle className="w-7 h-7 text-white" />
            </div>
            <span className="text-white text-xs mt-1 font-semibold">
              {data.commentsCount}
            </span>
          </button>

          <button className="flex flex-col items-center">
            <div className="p-2 bg-gray-800/50 rounded-full">
              <Share2 className="w-7 h-7 text-white" />
            </div>
            <span className="text-white text-xs mt-1 font-semibold">
              {data.sharesCount}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}