import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/Button";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile.data";

export function ContactSection() {
  return (
    <MotionSection id="contacto" className="py-24">
      <div className="border-y border-border py-10">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <SectionHeading
            eyebrow="Contacto"
            title="Conversemos sobre software que haga mas clara la operacion."
            description={profile.availability}
          />
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            {profile.links.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className={buttonVariants({ variant: "secondary" })}
                >
                  <Icon className="size-4" />
                  {link.label}
                  <ArrowUpRight className="size-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
