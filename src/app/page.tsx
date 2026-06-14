import VideoCard from "../components/Video";
import { videos } from "../data/mockData";

export default function Home() {
  return (
    
    <div className="h-full w-full overflow-y-auto snap-y snap-mandatory sm:pb-0 pb-14 hide-scrollbar bg-black">
      {videos.map((video) => (
        <VideoCard key={video.id} data={video} />
      ))}
    </div>
  );
}