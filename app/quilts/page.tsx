import QuiltCarousel from "@/components/QuiltCarousel";
import { Heading } from "@radix-ui/themes";

const quiltImages = [
  {
    src: "/quilt-background.jpg",
    alt: "Quilt 1",
  },
  {
    src: "/quilt-background.jpg",
    alt: "Quilt 2",
  },
  {
    src: "/quilt-background.jpg",
    alt: "Quilt 3",
  },
];

export default function Quilts() {
  return (
    <div className="min-h-screen flex items-center justify-center py-8">
      <div className="w-full flex flex-col gap-4">
        <Heading className="text-center">Quilt Showcase</Heading>
        <QuiltCarousel images={quiltImages} />
      </div>
    </div>
  );
}
