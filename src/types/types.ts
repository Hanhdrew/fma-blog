export type Links = {
  text: string;
  href: string;
  name: string;
}[];

export type TopCharacters = {
  name: string;
  skillset: string;
  votes: number;
}[];

export type Characters = {
  name: string;
  nickname: string | null;
  image: string;
  altImage: string;
  description: string;
}[];
