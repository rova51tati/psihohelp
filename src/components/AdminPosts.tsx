import { useState, useEffect } from "react";
import { Plus, Save, Trash2, Eye, EyeOff, Edit2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { useServicePosts, type ServicePost } from "@/hooks/use-service-posts";
import { useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";

const services = [
  { slug: "psihologie-clinica", title: "Psihologie clinică" },
  { slug: "consiliere-1-la-1", title: "Consiliere 1 la 1" },
  { slug: "ateliere-dezvoltare-personala", title: "Ateliere de dezvoltare personală" },
  { slug: "grupuri-suport-adulti", title: "Grupuri Suport Adulți" },
  { slug: "consiliere-dependente", title: "Consiliere în dependențe" },
];

const postTypes = [
  { value: "article", label: "Articol" },
  { value: "study", label: "Studiu" },
  { value: "case-study", label: "Studiu de caz" },
];

const AdminPosts = () => {
  const queryClient = useQueryClient();
  const [filterSlug, setFilterSlug] = useState<string>("all");
  const { data: posts = [], isLoading } = useServicePosts(
    filterSlug === "all" ? undefined : filterSlug,
    false
  );

  const [editing, setEditing] = useState<ServicePost | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    content: "",
    service_slug: services[0].slug,
    post_type: "article",
    published: false,
  });

  useEffect(() => {
    if (editing) {
      setForm({
        title: editing.title,
        content: editing.content,
        service_slug: editing.service_slug,
        post_type: editing.post_type,
        published: editing.published,
      });
    }
  }, [editing]);

  const resetForm = () => {
    setForm({ title: "", content: "", service_slug: services[0].slug, post_type: "article", published: false });
    setEditing(null);
    setIsNew(false);
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      toast({ title: "Eroare", description: "Titlul este obligatoriu", variant: "destructive" });
      return;
    }
    setSaving(true);
    try {
      if (isNew) {
        const { error } = await supabase.from("service_posts" as any).insert({
          title: form.title,
          content: form.content,
          service_slug: form.service_slug,
          post_type: form.post_type,
          published: form.published,
        } as any);
        if (error) throw error;
        toast({ title: "Salvat", description: "Postarea a fost creată" });
      } else if (editing) {
        const { error } = await supabase
          .from("service_posts" as any)
          .update({
            title: form.title,
            content: form.content,
            service_slug: form.service_slug,
            post_type: form.post_type,
            published: form.published,
            updated_at: new Date().toISOString(),
          } as any)
          .eq("id", editing.id);
        if (error) throw error;
        toast({ title: "Salvat", description: "Postarea a fost actualizată" });
      }
      queryClient.invalidateQueries({ queryKey: ["service-posts"] });
      resetForm();
    } catch {
      toast({ title: "Eroare", description: "Nu s-a putut salva postarea", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Sigur vrei să ștergi această postare?")) return;
    const { error } = await supabase.from("service_posts" as any).delete().eq("id", id);
    if (error) {
      toast({ title: "Eroare", description: "Nu s-a putut șterge", variant: "destructive" });
    } else {
      toast({ title: "Șters", description: "Postarea a fost ștearsă" });
      queryClient.invalidateQueries({ queryKey: ["service-posts"] });
      if (editing?.id === id) resetForm();
    }
  };

  const handleTogglePublish = async (post: ServicePost) => {
    const { error } = await supabase
      .from("service_posts" as any)
      .update({ published: !post.published, updated_at: new Date().toISOString() } as any)
      .eq("id", post.id);
    if (error) {
      toast({ title: "Eroare", description: "Nu s-a putut actualiza", variant: "destructive" });
    } else {
      queryClient.invalidateQueries({ queryKey: ["service-posts"] });
    }
  };

  const showEditor = isNew || editing;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Label className="font-body text-sm text-muted-foreground">Filtrează:</Label>
          <Select value={filterSlug} onValueChange={setFilterSlug}>
            <SelectTrigger className="w-56 font-body">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toate serviciile</SelectItem>
              {services.map((s) => (
                <SelectItem key={s.slug} value={s.slug}>{s.title}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {!showEditor && (
          <Button onClick={() => { resetForm(); setIsNew(true); }} className="font-body">
            <Plus className="h-4 w-4 mr-2" />
            Postare nouă
          </Button>
        )}
      </div>

      {showEditor && (
        <div className="border border-border rounded-xl p-6 bg-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-medium text-foreground">
              {isNew ? "Postare nouă" : "Editează postarea"}
            </h3>
            <Button variant="ghost" size="icon" onClick={resetForm}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label className="font-body text-sm mb-1.5 block">Serviciu</Label>
              <Select value={form.service_slug} onValueChange={(v) => setForm((p) => ({ ...p, service_slug: v }))}>
                <SelectTrigger className="font-body">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {services.map((s) => (
                    <SelectItem key={s.slug} value={s.slug}>{s.title}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="font-body text-sm mb-1.5 block">Tip postare</Label>
              <Select value={form.post_type} onValueChange={(v) => setForm((p) => ({ ...p, post_type: v }))}>
                <SelectTrigger className="font-body">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {postTypes.map((t) => (
                    <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label className="font-body text-sm mb-1.5 block">Titlu</Label>
            <Input
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="Titlul postării"
              className="font-body"
            />
          </div>

          <div>
            <Label className="font-body text-sm mb-1.5 block">Conținut</Label>
            <Textarea
              value={form.content}
              onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
              placeholder="Scrie conținutul postării aici... (folosește linii goale pentru paragrafe noi)"
              rows={10}
              className="font-body"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer font-body text-sm">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
                className="rounded border-border"
              />
              Publicat (vizibil pe site)
            </label>
            <Button onClick={handleSave} disabled={saving} className="font-body">
              <Save className="h-4 w-4 mr-2" />
              {saving ? "Se salvează..." : "Salvează"}
            </Button>
          </div>
        </div>
      )}

      {isLoading ? (
        <p className="font-body text-muted-foreground">Se încarcă...</p>
      ) : posts.length === 0 ? (
        <p className="font-body text-muted-foreground text-center py-12">
          Nu există postări. Creează prima postare folosind butonul de mai sus.
        </p>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => {
            const serviceName = services.find((s) => s.slug === post.service_slug)?.title || post.service_slug;
            const typeName = postTypes.find((t) => t.value === post.post_type)?.label || post.post_type;
            return (
              <div
                key={post.id}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-xl border bg-card",
                  post.published ? "border-primary/30" : "border-border"
                )}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-body font-medium text-foreground text-sm truncate">
                      {post.title}
                    </span>
                    {!post.published && (
                      <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full font-body">
                        Draft
                      </span>
                    )}
                  </div>
                  <p className="font-body text-xs text-muted-foreground">
                    {serviceName} · {typeName} · {new Date(post.created_at).toLocaleDateString("ro-RO")}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleTogglePublish(post)}
                    title={post.published ? "Retrage" : "Publică"}
                  >
                    {post.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => { setEditing(post); setIsNew(false); }}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(post.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminPosts;
