import { profile } from "@/data/profile.data";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
        <p>Juan Pablo Zapata Alvarez - Portafolio profesional.</p>
        <a
          className="transition-colors hover:text-foreground"
          href={`mailto:${profile.email}`}
        >
          {profile.email}
        </a>
      </div>
    </footer>
  );
}
