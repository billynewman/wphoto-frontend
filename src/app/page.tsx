import { getClient } from "@/lib/client";
import { GET_POSTS } from "@/lib/queries";
import { Container } from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'wphoto - Professional Photography Portfolio',
  description: 'Browse professional photography portfolios and latest photo collections',
  openGraph: {
    title: 'wphoto - Professional Photography Portfolio',
    description: 'Browse professional photography portfolios and latest photo collections',
    type: 'website',
  },
};

interface Photo {
  id: string;
  title: string;
  imageUrl: string;
}

interface PostNode {
  node: {
    id: string;
    title: string;
    featuredImage?: {
      node: {
        sourceUrl: string;
      };
    };
  };
}

interface PostsQueryResponse {
  posts: {
    edges: PostNode[];
  };
}

export default async function Home() {
  let posts: Photo[] = [];
  try {
    const { data } = await getClient().query<PostsQueryResponse>({ query: GET_POSTS });
    posts = data?.posts?.edges?.map((edge) => ({
      id: edge.node.id,
      title: edge.node.title,
      imageUrl: edge.node.featuredImage?.node?.sourceUrl || '/placeholder.jpg',
    })) || [];
  } catch (e) {
    console.error("Failed to fetch posts:", e);
    // Mock data for demonstration
    posts = [
      { id: '1', title: 'Coastal Sunrise', imageUrl: 'https://picsum.photos/seed/1/800/600' },
      { id: '2', title: 'Mountain Vista', imageUrl: 'https://picsum.photos/seed/2/800/600' },
      { id: '3', title: 'Urban Geometry', imageUrl: 'https://picsum.photos/seed/3/800/600' },
      { id: '4', title: 'Desert Landscape', imageUrl: 'https://picsum.photos/seed/4/800/600' },
      { id: '5', title: 'Forest Path', imageUrl: 'https://picsum.photos/seed/5/800/600' },
      { id: '6', title: 'City Lights', imageUrl: 'https://picsum.photos/seed/6/800/600' },
    ];
  }

  return (
    <main className="min-h-screen bg-[#1a1b26]">
      <Container>
        {/* Hero Section */}
        <section className="py-20 md:py-28">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-[#c0caf5] leading-tight">
              Professional Photography
            </h1>
            <p className="text-xl md:text-2xl text-[#9aa5ce] mb-8 leading-relaxed">
              Capturing moments that tell stories. Explore my collection of landscapes,
              portraits, and visual narratives.
            </p>
            <div className="flex gap-4">
              <Link
                href="/search"
                className="px-8 py-4 bg-[#7aa2f7] text-white font-medium rounded-lg hover:bg-[#89b4f8] transition-all shadow-lg"
              >
                Explore Gallery
              </Link>
              <Link
                href="/faq"
                className="px-8 py-4 bg-[#414868] text-[#c0caf5] font-medium rounded-lg hover:bg-[#565f89] transition-all"
              >
                Learn More
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Work Section */}
        <section className="py-16">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#c0caf5] mb-4">
              Featured Work
            </h2>
            <p className="text-[#9aa5ce] text-lg">
              Recent highlights from my photography portfolio
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((photo) => (
              <article
                key={photo.id}
                className="group relative bg-[#24283b] rounded-lg overflow-hidden border border-[#414868] hover:border-[#7aa2f7] transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={photo.imageUrl}
                    alt={photo.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1b26] via-transparent opacity-60" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-[#c0caf5] group-hover:text-[#7aa2f7] transition-colors">
                    {photo.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section className="py-16 border-t border-[#414868]">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-[#c0caf5] mb-6">
              About My Work
            </h2>
            <p className="text-[#9aa5ce] text-lg leading-relaxed mb-4">
              I&apos;m passionate about capturing the beauty in everyday moments and extraordinary scenes.
              With over a decade of experience, I specialize in landscape, portrait, and documentary photography.
            </p>
            <p className="text-[#9aa5ce] text-lg leading-relaxed">
              Each photograph is carefully composed to tell a story and evoke emotion. Browse my portfolio
              to see the world through my lens.
            </p>
          </div>
        </section>
      </Container>
    </main>
  );
}
