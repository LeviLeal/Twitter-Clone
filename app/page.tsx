const navItems = [
  { label: "Home", active: true },
  { label: "Explore", active: false },
  { label: "Notifications", active: false },
  { label: "Messages", active: false },
  { label: "Profile", active: false },
];

const feedPosts = [
  {
    id: 1,
    name: "Levi",
    handle: "levi",
    time: "2h",
    content:
      "Building a Twitter clone UI with Next.js and Tailwind. No database yet — just vibes.",
    likes: 42,
    replies: 7,
    reposts: 12,
  },
  {
    id: 2,
    name: "Next.js",
    handle: "nextjs",
    time: "4h",
    content:
      "Ship fast, iterate faster. The App Router makes it easy to compose layouts like this one.",
    likes: 1280,
    replies: 89,
    reposts: 312,
  },
  {
    id: 3,
    name: "Tailwind CSS",
    handle: "tailwindcss",
    time: "6h",
    content:
      "Utility-first styling keeps the markup close to the design. Dark mode included.",
    likes: 956,
    replies: 54,
    reposts: 201,
  },
];

const trends = [
  { category: "Technology · Trending", topic: "#NextJS", posts: "12.4K posts" },
  { category: "Design · Trending", topic: "Tailwind CSS", posts: "8,291 posts" },
  { category: "Trending", topic: "Twitter Clone", posts: "3,102 posts" },
  { category: "Programming · Trending", topic: "TypeScript", posts: "21.7K posts" },
];

function NavIcon({ label }: { label: string }) {
  const className = "h-[26px] w-[26px]";

  switch (label) {
    case "Home":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M12 1.696L.622 8.807l1.06 1.696L3 9.679V19.5C3 20.881 4.119 22 5.5 22h13c1.381 0 2.5-1.119 2.5-2.5V9.679l1.318.824 1.06-1.696L12 1.696zM12 16.5c-1.933 0-3.5-1.567-3.5-3.5s1.567-3.5 3.5-3.5 3.5 1.567 3.5 3.5-1.567 3.5-3.5 3.5z" />
        </svg>
      );
    case "Explore":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M10.25 3.75c-3.59 0-6.5 2.91-6.5 6.5s2.91 6.5 6.5 6.5c1.795 0 3.419-.726 4.596-1.904 1.178-1.177 1.904-2.801 1.904-4.596 0-3.59-2.91-6.5-6.5-6.5zm-8.5 6.5c0-4.694 3.806-8.5 8.5-8.5s8.5 3.806 8.5 8.5c0 1.986-.682 3.815-1.824 5.262l4.781 4.781-1.414 1.414-4.781-4.781c-1.447 1.142-3.276 1.824-5.262 1.824-4.694 0-8.5-3.806-8.5-8.5z" />
        </svg>
      );
    case "Notifications":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M19.993 9.042C19.936 5.317 16.784 2.25 12.993 2.25s-6.943 3.067-7 6.792v.003A4.932 4.932 0 0 1 4.84 12.6c0 1.399.594 2.659 1.542 3.548l-1.068 3.179 3.276-1.093a7.127 7.127 0 0 0 3.404.865 4.932 4.932 0 0 1 4.84-3.548 4.943 4.943 0 0 1 1.853.361 9.018 9.018 0 0 0-1.901-5.86zM12 22.75c-1.892 0-3.633-.632-5.025-1.696l4.46-1.487c.964.234 1.969.36 3.015.36 2.56 0 4.902-.932 6.711-2.476A9.024 9.024 0 0 1 12 22.75zm9-5.5v.003a7.045 7.045 0 0 1-1.371 2.042l2.132 2.132-1.414 1.414-2.132-2.132A7.045 7.045 0 0 1 12 20.25c-1.792 0-3.433-.528-4.822-1.437l-3.082 1.027 1.107-3.292A7.006 7.006 0 0 1 5 14.252v-.003a9.025 9.025 0 0 1 2.582-6.252A8.963 8.963 0 0 1 12 5.25c3.866 0 7.14 2.429 8.418 5.842a9.035 9.035 0 0 1 1.582-.592z" />
        </svg>
      );
    case "Messages":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M1.998 5.5c0-1.381 1.119-2.5 2.5-2.5h15c1.381 0 2.5 1.119 2.5 2.5v13c0 1.381-1.119 2.5-2.5 2.5h-15c-1.381 0-2.5-1.119-2.5-2.5v-13zm2.5-.5c-.276 0-.5.224-.5.5v2.764l8 3.638 8-3.636V5.5c0-.276-.224-.5-.5-.5h-15zm15.5 5.463l-8 3.636-8-3.638V18.5c0 .276.224.5.5.5h15c.276 0 .5-.224.5-.5v-8.037z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M5.651 19h12.698c-.337-1.8-1.023-3.21-1.945-4.19C15.318 13.688 13.838 13 12 13s-3.317.688-4.404 1.81c-.922.98-1.608 2.39-1.945 4.19zm.486-5.56C7.627 11.85 9.648 11 12 11s4.373.85 5.863 2.44c1.477 1.58 2.366 3.8 2.632 6.46l.11 1.1H3.395l.11-1.1c.266-2.66 1.155-4.88 2.632-6.46zM12 4c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2z" />
        </svg>
      );
  }
}

function ActionIcon({ type }: { type: "reply" | "repost" | "like" }) {
  const className = "h-[18px] w-[18px]";

  if (type === "reply") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M1.751 10c0-4.42 3.584-8 8.005-8h4.366c4.49 0 8.129 3.64 8.129 8.13 0 2.96-1.607 5.68-4.196 7.11l-8.054 4.46v-3.69h-.067c-4.49.1-8.183-3.51-8.183-8.01zm8.005-6c-3.317 0-6.005 2.69-6.005 6 0 3.37 2.77 6.08 6.138 6.01l.351-.01h3.897v3.617l7.947-4.588c1.878-1.08 3.043-3.11 3.043-5.31 0-3.39-2.744-6.13-6.129-6.13H9.756z" />
      </svg>
    );
  }

  if (type === "repost") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09H6.787l.88-1.68c1.326-2.518 3.314-3.58 5.034-3.692C14.583 2.5 16.5 4.22 16.697 5.5zM17 8.75H3.08c-.562 0-1.018.446-1.018.998v.004c0 .276.224.498.5.498h13.432c.276 0 .5-.222.5-.498a.992.992 0 0 0-.494-.86zM4.5 20.5h6v-2.969l-.36.661-1.12 1.243C8.51 20.137 8.018 20.5 7.5 20.5c-.653 0-1.209-.466-1.44-1.066L4.5 17.5l5.5 1.5 5.5-1.5-1.56 1.934c-.231.6-.787 1.066-1.44 1.066-.518 0-1.01-.363-1.62-1.075l-1.12-1.243-.36-.661V20.5z" />
    </svg>
  );
}

function formatCount(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(n);
}

export default function Home() {
  return (
    <div className="mx-auto flex min-h-screen max-w-[1280px] justify-center">
      {/* Left sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[275px] shrink-0 flex-col justify-between px-3 py-2 xl:flex">
        <div>
          <div className="mb-2 flex h-[53px] w-[52px] items-center justify-center rounded-full transition-colors hover:bg-hover">
            <svg viewBox="0 0 24 24" className="h-[30px] w-[30px]" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </div>

          <nav className="flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.label}
                href="#"
                className={`group flex w-fit items-center gap-5 rounded-full px-4 py-3 transition-colors hover:bg-hover ${
                  item.active ? "font-bold" : "font-normal"
                }`}
              >
                <NavIcon label={item.label} />
                <span className="text-xl">{item.label}</span>
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="mt-4 w-[90%] rounded-full bg-accent py-3.5 text-[17px] font-bold text-white transition-colors hover:bg-[#1a8cd8]"
          >
            Post
          </button>
        </div>

        <button
          type="button"
          className="mb-3 flex w-full items-center gap-3 rounded-full p-3 transition-colors hover:bg-hover"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-700 text-sm font-bold">
            L
          </div>
          <div className="hidden text-left xl:block">
            <p className="text-[15px] font-bold leading-5">Levi</p>
            <p className="text-[15px] leading-5 text-muted">@levi</p>
          </div>
        </button>
      </aside>

      {/* Center feed */}
      <main className="w-full max-w-[600px] border-x border-border sm:w-[600px]">
        <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-md">
          <h1 className="px-4 py-3 text-xl font-bold">Home</h1>
        </header>

        {/* Compose */}
        <div className="flex gap-3 border-b border-border px-4 py-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-700 text-sm font-bold">
            L
          </div>
          <div className="flex-1">
            <textarea
              placeholder="What is happening?!"
              rows={3}
              className="w-full resize-none bg-transparent pt-2 text-xl outline-none placeholder:text-muted"
            />
            <div className="mt-3 flex items-center justify-end border-t border-border pt-3">
              <button
                type="button"
                className="rounded-full bg-accent px-5 py-2 text-[15px] font-bold text-white transition-colors hover:bg-[#1a8cd8]"
              >
                Post
              </button>
            </div>
          </div>
        </div>

        {/* Feed */}
        {feedPosts.map((post) => (
          <article
            key={post.id}
            className="flex cursor-pointer gap-3 border-b border-border px-4 py-3 transition-colors hover:bg-hover/50"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-700 text-sm font-bold">
              {post.name[0]}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1 text-[15px]">
                <span className="truncate font-bold">{post.name}</span>
                <span className="truncate text-muted">@{post.handle}</span>
                <span className="text-muted">·</span>
                <span className="text-muted">{post.time}</span>
              </div>
              <p className="mt-1 whitespace-pre-wrap text-[15px] leading-5">
                {post.content}
              </p>
              <div className="mt-3 flex max-w-[425px] justify-between text-muted">
                <button
                  type="button"
                  className="group flex items-center gap-1.5 transition-colors hover:text-accent"
                >
                  <span className="rounded-full p-2 transition-colors group-hover:bg-accent/10">
                    <ActionIcon type="reply" />
                  </span>
                  <span className="text-[13px]">{formatCount(post.replies)}</span>
                </button>
                <button
                  type="button"
                  className="group flex items-center gap-1.5 transition-colors hover:text-green-500"
                >
                  <span className="rounded-full p-2 transition-colors group-hover:bg-green-500/10">
                    <ActionIcon type="repost" />
                  </span>
                  <span className="text-[13px]">{formatCount(post.reposts)}</span>
                </button>
                <button
                  type="button"
                  className="group flex items-center gap-1.5 transition-colors hover:text-pink-600"
                >
                  <span className="rounded-full p-2 transition-colors group-hover:bg-pink-600/10">
                    <ActionIcon type="like" />
                  </span>
                  <span className="text-[13px]">{formatCount(post.likes)}</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </main>

      {/* Right sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[350px] shrink-0 px-6 py-2 lg:block">
        <div className="sticky top-2">
          <div className="group flex items-center rounded-full bg-hover px-4 py-3 focus-within:bg-background focus-within:ring-1 focus-within:ring-accent">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 text-muted"
              fill="currentColor"
            >
              <path d="M10.25 3.75c-3.59 0-6.5 2.91-6.5 6.5s2.91 6.5 6.5 6.5c1.795 0 3.419-.726 4.596-1.904 1.178-1.177 1.904-2.801 1.904-4.596 0-3.59-2.91-6.5-6.5-6.5zm-8.5 6.5c0-4.694 3.806-8.5 8.5-8.5s8.5 3.806 8.5 8.5c0 1.986-.682 3.815-1.824 5.262l4.781 4.781-1.414 1.414-4.781-4.781c-1.447 1.142-3.276 1.824-5.262 1.824-4.694 0-8.5-3.806-8.5-8.5z" />
            </svg>
            <input
              type="search"
              placeholder="Search"
              className="ml-3 w-full bg-transparent text-[15px] outline-none placeholder:text-muted"
            />
          </div>

          <div className="mt-4 overflow-hidden rounded-2xl bg-hover">
            <h2 className="px-4 py-3 text-xl font-extrabold">
              Trends for you
            </h2>
            {trends.map((trend) => (
              <a
                key={trend.topic}
                href="#"
                className="block px-4 py-3 transition-colors hover:bg-background/40"
              >
                <p className="text-[13px] text-muted">{trend.category}</p>
                <p className="font-bold">{trend.topic}</p>
                <p className="text-[13px] text-muted">{trend.posts}</p>
              </a>
            ))}
            <a
              href="#"
              className="block px-4 py-4 text-[15px] text-accent transition-colors hover:bg-background/40"
            >
              Show more
            </a>
          </div>

          <footer className="mt-4 px-4 text-[13px] text-muted">
            <p>Terms · Privacy · Cookies</p>
            <p className="mt-1">© 2026 Twitter Clone</p>
          </footer>
        </div>
      </aside>
    </div>
  );
}
