import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  city: string;
  text: string;
  rating: number;
}

const TestimonialCard = ({ name, city, text, rating }: TestimonialCardProps) => {
  return (
    <div className="rounded-lg border bg-card p-6 shadow-sm">
      <div className="mb-3 flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i < rating ? "fill-accent text-accent" : "text-muted"}`}
          />
        ))}
      </div>
      <p className="text-sm text-muted-foreground italic">"{text}"</p>
      <div className="mt-4">
        <p className="text-sm font-semibold text-foreground">{name}</p>
        <p className="text-xs text-muted-foreground">{city}</p>
      </div>
    </div>
  );
};

export default TestimonialCard;
