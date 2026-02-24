import { Button } from "@/components/ui/button";
import Link from "next/link";

const Home = () => {
  return (
    <div className="flex min-h-screen justify-center items-center text-lg bg-red-400">
      <Button size={"lg"}>Click <Link href="documents/123" className="text-blue-400 underline">here</Link> to the document</Button>
    </div>
  );
};

export default Home;
