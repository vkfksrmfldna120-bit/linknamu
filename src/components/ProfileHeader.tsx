import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={128}
        height={128}
        // SVG 더미 사진은 이미지 최적화를 거치지 않아요. 진짜 사진(jpg, png)으로 바꾸면 지워도 돼요.
        unoptimized={image.endsWith(".svg")}
        className="h-32 w-32 rounded-full border border-gray-300 object-cover"
        priority
      />
      <h1 className="mt-5 text-xl font-semibold">{name}</h1>
      <p className="mt-2 text-lg text-gray-600">{bio}</p>
    </header>
  );
}
