import Image from "next/image";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { buttonVariants } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { profile } from "@/data/profile.data";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="mx-auto grid min-h-[calc(100svh-4rem)] w-full max-w-7xl items-center gap-12 px-5 py-14 md:grid-cols-[1.02fr_0.98fr] md:px-8 lg:gap-16"
    >
      <div className="max-w-3xl">
        <Badge tone="steel">Medellin, Colombia</Badge>
        <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[0.98] text-foreground md:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-5 text-lg font-medium text-steel md:text-xl">
          {profile.role}
        </p>
        <p className="mt-8 max-w-2xl text-xl leading-9 text-muted-foreground">
          {profile.headline}
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a className={buttonVariants()} href="#casos">
            Ver proyectos
            <ArrowDown className="size-4" />
          </a>
          <a
            className={buttonVariants({ variant: "secondary" })}
            href={`mailto:${profile.email}`}
          >
            Contactar
          </a>
          <a
            className={buttonVariants({ variant: "ghost" })}
            href={profile.cvPublicUrl}
            download
          >
            Descargar CV publico
            <Download className="size-4" />
          </a>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-5 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <MapPin className="size-4 text-signal" />
            {profile.location}
          </span>
          {profile.links.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.href}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Icon className="size-4" />
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
      <figure className="relative">
        <div className="absolute -bottom-5 -left-5 h-28 w-44 border-b border-l border-border" />
        <div className="absolute -right-4 -top-4 h-24 w-32 border-r border-t border-border" />
        <div className="relative overflow-hidden rounded-lg border border-border bg-muted shadow-soft">
          <Image
            src="/images/juan-pablo-zapata-profile.webp"
            alt="Retrato profesional de Juan Pablo Zapata Alvarez"
            width={1200}
            height={1468}
            priority
            className="aspect-[4/5] w-full object-cover object-top"
          />
          <div className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-neutral-950/90 p-4 text-white">
            <p className="text-sm font-medium text-white">
              Software interno, automatizacion y observabilidad
            </p>
            <p className="mt-1 font-mono text-[11px] text-white/72">
              APIs / IA aplicada / documentos electronicos
            </p>
          </div>
        </div>
      </figure>
    </section>
  );
}
