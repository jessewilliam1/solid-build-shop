import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface CTASectionProps {
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonLink: string;
  variant?: "primary" | "accent";
}

const CTASection = ({ title, subtitle, buttonText, buttonLink, variant = "accent" }: CTASectionProps) => {
  return (
    <section className={`py-16 ${variant === "primary" ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}`}>
      <div className="container mx-auto px-4 text-center">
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
