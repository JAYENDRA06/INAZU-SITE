import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function HomeImage({ src, alt, className = "", priority = false }: Props) {
  return (
    <div className={`flex w-full ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={720}
        height={900}
        priority={priority}
        sizes="(max-width: 1024px) 100vw, 480px"
        className="h-auto w-full max-w-md object-contain"
      />
    </div>
  );
}
