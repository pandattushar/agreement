import { Heart } from '@/components/icons';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function AgreementPage() {
  const clauses = [
    {
      title: "Clause I: Mutual Trust",
      text: "Both Parties agree to foster an environment of trust, built on honesty, reliability, and open communication. Each shall act in a manner that reinforces the other's confidence in their character and intentions."
    },
    {
      title: "Clause II: Unwavering Respect",
      text: "Both Parties shall treat one another with the utmost respect in all interactions, public and private. This includes valuing each other's opinions, boundaries, and individual identities, and communicating without contempt or derision."
    },
    {
      title: "Clause III: Shared Commitment",
      text: "The Parties commit to nurturing the relationship's growth and stability. This involves dedicating quality time, effort, and emotional energy to the partnership, and actively working together to navigate challenges and celebrate successes."
    },
    {
      title: "Clause IV: Reciprocal Support",
      text: "Each Party pledges to be a source of strength and encouragement for the other. They shall support each other's personal, professional, and emotional aspirations, offering comfort in times of hardship and sharing joy in times of triumph."
    },
    {
      title: "Clause V: Cherished Companionship",
      text: "The Parties agree to cultivate a deep and meaningful companionship. This includes creating shared experiences, enjoying mutual interests, and providing a consistent presence of warmth, affection, and understanding in each other's lives."
    }
  ];

  return (
    <main className="bg-background min-h-screen w-full flex items-center justify-center p-4 sm:p-8 print:p-0">
      <Card className="printable-area w-full max-w-5xl mx-auto my-8 relative overflow-hidden print:shadow-none print:border-none print:my-0 shadow-2xl">
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none -z-0">
          <Heart className="w-2/3 h-2/3 text-primary" />
        </div>

        <div className="relative z-10">
          <CardHeader className="text-center pt-12 sm:pt-16">
            <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold tracking-wider text-foreground/80">
              Relationship Agreement
            </h1>
            <CardDescription className="font-body text-base sm:text-lg text-muted-foreground mt-3 tracking-wide">
              A Mutual Understanding of Partnership
            </CardDescription>
          </CardHeader>
          <CardContent className="px-6 sm:px-12 py-8 font-body text-base leading-relaxed text-foreground/90">
            <section className="mb-12">
              <p className="text-center italic">
                This Agreement is made and entered into by and between
                <br />
                <span className="font-bold text-xl tracking-wide">Tushar Parashar</span>
                <br />
                and
                <br />
                <span className="font-bold text-xl tracking-wide">Manya Gupta</span>
                <br />
                hereinafter referred to as the "Parties," who mutually agree to uphold the principles and commitments outlined herein as the foundation of their relationship.
              </p>
              <p className="text-center italic mt-4">
                From 28 jan 2026 onwards, they will be called as couples.
              </p>
            </section>
            
            <Separator className="my-10" />

            <section className="space-y-8">
              {clauses.map((clause, index) => (
                <div key={index}>
                  <h2 className="font-headline text-2xl font-semibold mb-3 text-foreground/80">{clause.title}</h2>
                  <p className="text-foreground/70">{clause.text}</p>
                </div>
              ))}
            </section>
            
            <Separator className="my-10" />

            <section className="text-center my-12">
              <h2 className="font-headline text-2xl font-semibold mb-3 text-foreground/80">Declaration of Mutual Consent</h2>
              <p className="italic text-foreground/70">
                The Parties acknowledge that they have read, understood, and voluntarily accepted the terms of this Relationship Agreement. They enter into this commitment with clear minds, open hearts, and a shared vision for a harmonious partnership.
              </p>
            </section>
          </CardContent>
        </div>
      </Card>
    </main>
  );
}
