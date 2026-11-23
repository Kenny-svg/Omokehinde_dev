"use client";

import Image from "next/image";
import { useState } from "react";

export function WorkShot({
  src,
  alt,
  variant,
}: {
  src: string;
  alt: string;
  variant: number;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) return <ProjectSketch variant={variant} />;

  return (
    <Image
      src={src}
      alt={alt}
      width={1440}
      height={960}
      sizes="(min-width: 1024px) 540px, 100vw"
      data-parallax=""
      onError={() => setFailed(true)}
      className="aspect-[3/2] h-auto w-full object-cover object-top"
    />
  );
}

function ProjectSketch({ variant }: { variant: number }) {
  const marks = [
    "M28 36 H92 V52 H28 Z M28 60 H70 V108 H28 Z M78 60 H132 V84 H78 Z M78 92 H132 V108 H78 Z",
    "M36 40 H124 M36 56 H100 M36 72 H112 M28 96 H132 V112 H28 Z",
    "M40 48 A28 28 0 1 0 40 104 A28 28 0 1 0 40 48 M84 52 H132 M84 72 H120 M84 92 H128",
    "M30 100 H130 M40 100 V64 H58 V100 M70 100 V48 H90 V100 M102 100 V72 H122 V100",
    "M32 44 H128 V108 H32 Z M32 60 H128 M56 60 V108 M72 76 H112 M72 92 H100",
    "M70 36 V104 M48 58 H92 M40 80 H100 M54 104 H86",
  ];

  return (
    <svg
      viewBox="0 0 160 140"
      className="aspect-[3/2] h-auto w-full bg-paper text-ink"
      role="img"
      aria-label="Line drawing of an interface"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="8" y="8" width="144" height="124" />
      <path d={marks[variant % marks.length]} />
      <rect x="112" y="16" width="18" height="10" fill="var(--copper)" stroke="none" />
    </svg>
  );
}
