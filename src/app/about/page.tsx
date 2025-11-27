import { Container } from "@/components/ui/Container";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: 'About | wphoto',
  description: 'Learn about wphoto studio - our story, team, and approach to professional photography',
};

export default function AboutPage() {
  const team = [
    {
      name: "Alex Morgan",
      role: "Lead Photographer",
      bio: "15+ years capturing moments that tell stories",
      image: "https://picsum.photos/seed/alex/400/400"
    },
    {
      name: "Jordan Lee",
      role: "Portrait Specialist",
      bio: "Expert in natural light and candid photography",
      image: "https://picsum.photos/seed/jordan/400/400"
    },
    {
      name: "Sam Rivera",
      role: "Event Photographer",
      bio: "Documenting life's most important celebrations",
      image: "https://picsum.photos/seed/sam/400/400"
    }
  ];

  return (
    <main className="min-h-screen bg-[#1a1b26]">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-[#24283b] to-[#1a1b26]">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-[#c0caf5]">
              About wphoto
            </h1>
            <p className="text-xl md:text-2xl text-[#9aa5ce] leading-relaxed">
              We&apos;re a team of passionate photographers dedicated to capturing
              life&apos;s most precious moments with artistry and authenticity.
            </p>
          </div>
        </Container>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#c0caf5] mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-[#9aa5ce] text-lg leading-relaxed">
                <p>
                  Founded in 2010, wphoto began as a small studio with a big vision:
                  to create photography that doesn&apos;t just document moments, but tells
                  compelling stories that resonate for generations.
                </p>
                <p>
                  Over the past decade, we&apos;ve grown from a one-person operation to a
                  collaborative team of award-winning photographers, each bringing their
                  unique perspective and expertise to every project.
                </p>
                <p>
                  Today, we&apos;re proud to serve clients worldwide, from intimate family
                  portraits to large-scale commercial campaigns, always with the same
                  commitment to excellence and authentic storytelling.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="https://picsum.photos/seed/studio/800/600"
                alt="wphoto studio"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-[#24283b]">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#c0caf5] mb-4">
              Meet Our Team
            </h2>
            <p className="text-[#9aa5ce] text-lg max-w-2xl mx-auto">
              Talented photographers united by a passion for visual storytelling
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-[#1a1b26] border border-[#414868] rounded-lg overflow-hidden hover:border-[#7aa2f7] transition-all"
              >
                <div className="relative aspect-square">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#c0caf5] mb-1">
                    {member.name}
                  </h3>
                  <p className="text-[#7aa2f7] mb-3 font-medium">
                    {member.role}
                  </p>
                  <p className="text-[#9aa5ce]">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#c0caf5] mb-8 text-center">
              Our Philosophy
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#24283b] border border-[#414868] rounded-lg p-8">
                <div className="text-[#7aa2f7] text-4xl mb-4">📸</div>
                <h3 className="text-xl font-bold text-[#c0caf5] mb-3">
                  Authentic Moments
                </h3>
                <p className="text-[#9aa5ce]">
                  We believe the best photos capture genuine emotion and
                  unscripted moments, not forced poses.
                </p>
              </div>

              <div className="bg-[#24283b] border border-[#414868] rounded-lg p-8">
                <div className="text-[#bb9af7] text-4xl mb-4">🎨</div>
                <h3 className="text-xl font-bold text-[#c0caf5] mb-3">
                  Artistic Vision
                </h3>
                <p className="text-[#9aa5ce]">
                  Every shot is composed with an artist&apos;s eye, balancing
                  technical excellence with creative expression.
                </p>
              </div>

              <div className="bg-[#24283b] border border-[#414868] rounded-lg p-8">
                <div className="text-[#7dcfff] text-4xl mb-4">💎</div>
                <h3 className="text-xl font-bold text-[#c0caf5] mb-3">
                  Timeless Quality
                </h3>
                <p className="text-[#9aa5ce]">
                  We create images that stand the test of time, remaining
                  beautiful and meaningful for decades to come.
                </p>
              </div>

              <div className="bg-[#24283b] border border-[#414868] rounded-lg p-8">
                <div className="text-[#9ece6a] text-4xl mb-4">🤝</div>
                <h3 className="text-xl font-bold text-[#c0caf5] mb-3">
                  Client Partnership
                </h3>
                <p className="text-[#9aa5ce]">
                  Your vision drives our work. We collaborate closely to
                  ensure every project exceeds expectations.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#1a1b26] to-[#24283b]">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#c0caf5] mb-6">
              Ready to Work Together?
            </h2>
            <p className="text-[#9aa5ce] text-lg mb-8">
              Let&apos;s discuss your photography needs and create something amazing.
            </p>
            <div className="flex gap-4 justify-center">
              <a
                href="/contact"
                className="px-8 py-4 bg-[#7aa2f7] text-white font-medium rounded-lg hover:bg-[#89b4f8] transition-all shadow-lg"
              >
                Get in Touch
              </a>
              <a
                href="/work"
                className="px-8 py-4 bg-[#414868] text-[#c0caf5] font-medium rounded-lg hover:bg-[#565f89] transition-all"
              >
                View Our Work
              </a>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
