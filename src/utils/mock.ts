import type { ParseApiResponse } from "@/types/parse";
import { guessPlatform } from "./link";

const imageSet = [
  "https://picsum.photos/id/1015/900/1200",
  "https://picsum.photos/id/1025/900/1200",
  "https://picsum.photos/id/1035/900/1200",
  "https://picsum.photos/id/1043/900/1200",
];

export function mockParse(url: string): Promise<ParseApiResponse> {
  const platform = guessPlatform(url);
  const isImages =
    platform === "小红书" ||
    url.toLowerCase().includes("image") ||
    url.toLowerCase().includes("photo");

  return new Promise((resolve) => {
    setTimeout(() => {
      if (isImages) {
        resolve({
          type: "images",
          platform,
          title: "图集解析示例",
          author: { name: "Clip Nest Mock" },
          coverUrl: imageSet[0],
          images: imageSet,
        });
        return;
      }

      resolve({
        type: "video",
        platform,
        title: "视频解析示例",
        author: { name: "Clip Nest Mock" },
        coverUrl: "https://picsum.photos/id/1062/1200/800",
        videoUrl:
          "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      });
    }, 700);
  });
}

