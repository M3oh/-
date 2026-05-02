import { cn } from "@/lib/utils";

type BookCoverProps = {
  title: string;
  author: string;
  cover: {
    from: string;
    via: string;
    to: string;
    foil: string;
  };
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "w-28",
  md: "w-40 sm:w-48",
  lg: "w-56 sm:w-72 lg:w-80",
};

export function BookCover({ title, author, cover, className, size = "md" }: BookCoverProps) {
  return (
    <div
      role="img"
      aria-label={`${title} book cover`}
      className={cn("book-shadow relative aspect-[3/4] overflow-hidden rounded-r-md rounded-l-sm", sizes[size], className)}
      style={{
        background: `linear-gradient(135deg, ${cover.from} 0%, ${cover.via} 56%, ${cover.to} 100%)`,
      }}
    >
      <div className="absolute inset-y-0 left-0 w-[10%] bg-black/25" />
      <div className="absolute inset-y-0 left-[10%] w-px bg-white/20" />
      <div
        className="absolute inset-x-[12%] top-[10%] h-px"
        style={{ backgroundColor: cover.foil }}
      />
      <div
        className="absolute inset-x-[12%] bottom-[10%] h-px"
        style={{ backgroundColor: cover.foil }}
      />
      <div className="absolute inset-x-[14%] top-[18%] flex flex-col gap-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em]" style={{ color: cover.foil }}>
          Thaqib Editions
        </p>
        <h3
          className="font-serif text-2xl leading-[1.02] sm:text-3xl"
          style={{ color: cover.foil }}
        >
          {title}
        </h3>
      </div>
      <p
        className="absolute bottom-[17%] left-[14%] right-[14%] text-xs font-semibold uppercase tracking-[0.18em]"
        style={{ color: cover.foil }}
      >
        {author}
      </p>
      <div className="absolute -right-10 top-8 h-40 w-40 rotate-12 rounded-full bg-white/12 blur-2xl" />
      <div className="absolute bottom-0 right-0 h-20 w-full bg-gradient-to-t from-black/18 to-transparent" />
    </div>
  );
}
