import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface CTASectionProps {
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonLink: string;
  variant?: "primary" | "accent";
  backgroundImage?: string;
}

const CTASection = ({ title, subtitle, buttonText, buttonLink, variant = "accent", backgroundImage }: CTASectionProps) => {
  return (
    <section className={`relative py-16 overflow-hidden ${variant === "primary" ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}`}>
      {backgroundImage && (
        <>
          <img src={backgroundImage} alt="" className="absolute inset-0 w-full h-full object-cover opacity-25" />
          <div className={`absolute inset-0 ${variant === "primary" ? "bg-primary/70" : "bg-accent/70"}`} />
        </>
      )}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold md:text-3xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>{title}</h2>
        {subtitle && <p className="mt-2 text-sm opacity-80">{subtitle}</p>}
        <Link to={buttonLink}>
          <Button
            size="lg"
            className={`mt-6 ${variant === "primary" ? "bg-accent text-accent-foreground hover:bg-accent/90" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}
          >
            {buttonText}
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
