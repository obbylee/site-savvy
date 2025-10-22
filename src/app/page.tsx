import Link from "next/link";

export default function Home() {
  return (
    <div className="h-full flex flex-col gap-4 items-center justify-center font-mono">
      <span>Enter a website URL as the route to get started</span>
      <span className="mb-5">example:</span>
      <Link
        className="block underline"
        href="/https://en.wikipedia.org/wiki/Paul_Alexander_Sutton"
      >
        {"https://en.wikipedia.org/wiki/Paul_Alexander_Sutton"}
      </Link>
    </div>
  );
}
