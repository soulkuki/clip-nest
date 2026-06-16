export type MediaType = "video" | "images";

export interface ParseAuthor {
  name: string;
  avatar?: string;
}

export interface ParseResult {
  id: string;
  sourceUrl: string;
  type: MediaType;
  platform: string;
  title: string;
  author: ParseAuthor;
  coverUrl: string;
  videoUrl?: string;
  images?: string[];
  createdAt: number;
}

export interface ParseApiResponse {
  type: MediaType;
  platform: string;
  title: string;
  author?: ParseAuthor;
  coverUrl: string;
  videoUrl?: string;
  images?: string[];
}

