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
        // SVG나 외부 주소의 사진은 이미지 최적화를 거치지 않고 그대로 불러와요.
        // (외부 SVG를 내 사이트 주소로 대신 전달하지 않아 더 안전해요.)
        unoptimized={image.endsWith(".svg") || /^https?:\/\//.test(image)}
        className="h-32 w-32 rounded-full border border-gray-300 object-cover"
        priority
      />
      <h1 className="mt-5 text-xl font-bold">{name}</h1>
      <p className="mt-2 text-lg text-gray-600">{bio}</p>
    </header>
  );
}
