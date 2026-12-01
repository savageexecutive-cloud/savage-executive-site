type QuoteBlockProps = {
  quote: string;
  citation?: string;
};

export function QuoteBlock({ quote, citation }: QuoteBlockProps) {
  return (
    <blockquote>
      <p className="display-md text-bone">&ldquo;{quote}&rdquo;</p>
      {citation && (
        <cite className="block mt-3 text-base text-gold not-italic">
          {citation}
        </cite>
      )}
    </blockquote>
  );
}
