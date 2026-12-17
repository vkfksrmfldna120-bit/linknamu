// 링크나무 페이지에 보여 줄 프로필과 링크 정보
// TODO: 지금은 보여 주기용 더미 값이에요. 진짜 내용으로 바꿔 주세요.

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  // public/ 폴더에 넣은 사진 경로 (예: "/profile.jpg") 또는 이미지 주소(https://...)
  image: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "김소완",
  bio: "윤리 교사. 다양한 생각을 나누는 수업방",
  image: "https://placehold.co/128x128/orange/white",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
    { id: "blog", title: "Blog", url: "https://example.com/" },
  ],
};
