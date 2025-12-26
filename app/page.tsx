import { Card, Text } from "@radix-ui/themes";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col gap-8 justify-center px-4 grow relative">
      <div
        className="w-full h-full antialiased absolute left-0 top-0 overflow-hidden -z-10"
        style={{ clipPath: "polygon(60% 0%, 100% 0%, 100% 100%, 40% 100%)" }}
      >
        <Image
          src="/cross-background.jpg"
          alt="Cross Background"
          width={1920}
          height={1080}
          className="object-cover h-full blur-md brightness-75"
        />
      </div>
      <div
        className="w-full h-full antialiased absolute left-0 top-0 overflow-hidden -z-10"
        style={{ clipPath: "polygon(0% 0%, 60% 0%, 40% 100%, 0% 100%)" }}
      >
        <Image
          src="/quilt-background.jpg"
          alt="Quilt Background"
          width={1920}
          height={1080}
          className="object-cover h-full blur-md brightness-75"
        />
      </div>
      <Card className="basis-1/2 flex items-center justify-center p-4 max-w-1/2">
        <Text size="6">
          At El Roi Quilts we handcraft quilts that serve a single purpose: to
          glorify God through our workmanship.
        </Text>
      </Card>
      <Card className="basis-1/2 flex items-center justify-center p-4 max-w-1/2">
        <Text size="6">
          We stand on the gospel of Jesus Christ. In the beginning when God
          created the world, he created it perfect. Humanity was a part of this
          perfect creation. However, sin entered the world through the actions
          of Adam. After sin entered the world, humanity was separated from God
          and in need of a savior. God promised that this savior would come in
          the form of a son, a descendant of Adam. After waiting many years,
          Jesus Christ came into the world. He did not enter the world as a
          conquering king, but rather a suffering servant. He took our sin on
          the cross, dying as a wrath absorbing sacrifice. Through his death and
          resurrection, Jesus Christ made a way for humanity to be reconciled
          with God and be restored to a right relationship with Him. This is the
          foundation of our faith and the guiding principle behind everything we
          do at El Roi Quilts.
        </Text>
      </Card>
    </div>
  );
}
