import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft, BookOpen, FlaskConical, FileText } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { ServicePost } from "@/hooks/use-service-posts";

const typeConfig: Record<string, { icon: typeof BookOpen; label: string }> = {
  article: { icon: BookOpen, label: "Articol" },
  study: { icon: FlaskConical, label: "Studiu" },
  "case-study": { icon: FileText, label: "Studiu de caz" },
};

const PostPage = () => {
  const { postId } = useParams<{ slug: string; postId: string }>();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [postId]);

  const { data: post, isLoading } = useQuery({
    queryKey: ["service-post", postId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("service_posts")
        .select("*")
        .eq("id", postId!)
        .eq("published", true)
        .single();
      if (error) throw error;
      return data as unknown as ServicePost;
    },
    enabled: !!postId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="font-body text-muted-foreground">Se încarcă...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-display text-4xl font-medium text-foreground mb-4">
              Postare negăsită
            </h1>
            <Button asChild>
              <Link to="/">Înapoi la pagina principală</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const { icon: TypeIcon, label: typeLabel } = typeConfig[post.post_type] || typeConfig.article;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-24 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <Link
              to={`/servicii/${post.service_slug}`}
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8 font-body"
            >
              <ArrowLeft className="w-4 h-4" />
              Înapoi la serviciu
            </Link>

            <div className="flex items-center gap-2 mb-4">
              <TypeIcon className="h-4 w-4 text-primary" />
              <span className="font-body text-xs uppercase tracking-wider text-primary">
                {typeLabel}
              </span>
              <span className="font-body text-xs text-muted-foreground ml-auto">
                {new Date(post.created_at).toLocaleDateString("ro-RO", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>

            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-8">
              {post.title}
            </h1>

            <div className="font-body text-muted-foreground leading-relaxed text-lg space-y-4">
              {post.content.split("\n\n").map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PostPage;
