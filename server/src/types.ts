export type MediaType = "video" | "images";

export interface ParseAuthor {
  name: string;
  avatar?: string;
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

export interface AdapterParseResult extends ParseApiResponse {
  coverUrl: string;
  videoUrl?: string;
  images?: string[];
}

export interface PlatformAdapter {
  platform: string;
  canHandle(url: URL): boolean;
  parse(url: URL): Promise<AdapterParseResult>;
}
