import { Button, Heading } from "@radix-ui/themes";
import Link from "next/link";

export default function AppBar() {
  return (
    <header className="w-full h-full flex items-center px-5">
      <Link href="/" className="mr-auto">
        <Heading size="8">El Roi Quilts</Heading>
      </Link>
      <Button asChild>
        <Link href="/quilts">View Quilts</Link>
      </Button>
    </header>
  );
}
