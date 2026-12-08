export type VideoItem = { file: string; title: string; duration: string; vertical?: boolean };

export const videos: VideoItem[] = [
  { file: "video-1", title: "Apresentação da turma · parte 1", duration: "1:40" },
  { file: "video-2", title: "Apresentação da turma · parte 2", duration: "6:03" },
  { file: "video-3", title: "Apresentação da turma · parte 3", duration: "2:39", vertical: true },
];
