import Image from "next/image";

type CoverImageProps = {
  src: string;
  priority?: boolean;
  className?: string;
};

export function CoverImage({ src, priority = false, className = "" }: CoverImageProps) {
  return (
    <Image
      src={src}
      alt=""
      width={1200}
      height={675}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={`bg-pitch object-cover ${className}`}
    />
  );
}
