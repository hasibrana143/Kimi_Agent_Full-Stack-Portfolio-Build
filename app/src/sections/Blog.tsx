import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Clock, MessageSquare } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  coverImage: string;
  tags: string[];
  readTime: string;
  date: string;
}

const mockPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Future of Web Development in 2026",
    excerpt: "Exploring the next generation of web technologies, from AI-driven development to advanced edge computing.",
    coverImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    tags: ["Technology", "Trends"],
    readTime: "5 min",
    date: "Mar 25, 2026",
  },
  {
    id: "2",
    title: "Mastering TypeScript: Pro Tips & Best Practices",
    excerpt: "Deep dive into advanced TypeScript patterns that will help you write cleaner and safer code.",
    coverImage: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=800&q=80",
    tags: ["TypeScript", "Programming"],
    readTime: "8 min",
    date: "Mar 20, 2026",
  },
  {
    id: "3",
    title: "Building Scalable AI-Integrated Applications",
    excerpt: "How to effectively integrate artificial intelligence into your existing web architecture for maximum performance.",
    coverImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    tags: ["AI", "Architecture"],
    readTime: "12 min",
    date: "Mar 15, 2026",
  },
];

export function Blog() {
  const [posts] = useState<BlogPost[]>(mockPosts);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation<HTMLHeadingElement>();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation<HTMLDivElement>();

  const loadMorePosts = () => {
    if (loading || !hasMore) return;
    setLoading(true);
    // Simulate API call for infinite scroll
    setTimeout(() => {
      // In a real app, this would fetch from /api/blog?page=X
      setHasMore(false); // No more posts in mock
      setLoading(false);
    }, 1500);
  };

  return (
    <section id="blog" className="relative py-24 lg:py-32 bg-dark-light/30">
      <div className="max-w-[1440px] mx-auto px-5 relative z-10">
        <div 
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-white mb-4">
            Latest Insights
          </h2>
          <p className="text-[#ccc]/60 max-w-xl mx-auto">
            Thoughts on software engineering, technology trends, and the future of coding.
          </p>
        </div>

        <div 
          ref={gridRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {posts.map((post, index) => (
            <article 
              key={post.id}
              className={`group glass rounded-2xl overflow-hidden relative
                         transition-all duration-500 hover:border-coral/40 hover:shadow-[0_8px_40px_rgba(255,90,101,0.15)]
                         ${gridVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Shimmer Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none overflow-hidden z-10 w-full h-full">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" style={{ animation: 'shimmer 2s infinite' }} />
              </div>

              {/* Cover Image */}
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={post.coverImage} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4 flex gap-2">
                  {post.tags.map(tag => (
                    <Badge key={tag} className="bg-coral/20 text-coral border-coral/30 hover:bg-coral/30">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-[#ccc]/40 mb-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-3 h-3" />
                    0 Comments
                  </span>
                  <span>{post.date}</span>
                </div>
                <h3 className="text-xl font-medium text-white mb-3 group-hover:text-coral transition-colors duration-300">
                  {post.title}
                </h3>
                <p className="text-[#ccc]/60 text-sm leading-relaxed mb-6">
                  {post.excerpt}
                </p>
                <button className="flex items-center gap-2 text-sm text-coral font-medium group/btn">
                  Read Article
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {hasMore && (
          <div className="text-center">
            <Button 
              onClick={loadMorePosts}
              disabled={loading}
              variant="outline"
              className="border-dark-lighter text-[#ccc] hover:border-coral hover:text-coral px-8 py-6 h-auto"
            >
              {loading ? "Loading..." : "Load More Insights"}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
