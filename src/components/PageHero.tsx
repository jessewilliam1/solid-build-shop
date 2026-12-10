import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const PageHero = ({
  eyebrow,
  title,
  subtitle,
  crumb,
  image,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  crumb?: string;
  image?: string;
  children?: ReactNode;
}) => (
  <section className="relative overflow-hidden bg-navy text-white">
    {image ? (
      <>
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/50" />
      </>
    ) : (
      <div className="absolute inset-0 grid-paper" />
    )}
    <div className="relative container py-9 md:py-12">
      {crumb && (
        <nav className="mb-3 flex items-center gap-1 text-[13px] text-white/60" aria-label="Você está em">
          <Link to="/" className="hover:text-white">Início</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-white/90">{crumb}</span>
        </nav>
      )}
      {eyebrow && <p className="eyebrow text-gold">{eyebrow}</p>}
      <h1 className="mt-1 font-display text-4xl font-extrabold uppercase leading-[0.95] md:text-5xl">{title}</h1>
      {subtitle && <p className="mt-3 max-w-2xl text-white/75 md:text-lg">{subtitle}</p>}
      {children}
    </div>
  </section>
);

export default PageHero;
