import { useState } from "react";
import { Flag, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface ReportFlagProps {
  itemTitle: string;
  itemType: "test" | "joc";
}

const reportCategories = [
  { value: "exprimare", label: "Exprimare necorespunzătoare" },
  { value: "eroare", label: "Eroare de conținut" },
  { value: "recomandare", label: "Recomandare / sugestie" },
  { value: "altele", label: "Altele" },
];

export default function ReportFlag({ itemTitle, itemType }: ReportFlagProps) {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async () => {
    if (!category || !message.trim()) {
      toast.error("Te rugăm să selectezi o categorie și să descrii problema.");
      return;
    }

    setSending(true);
    try {
      const { error } = await supabase.functions.invoke("send-report", {
        body: {
          itemTitle,
          itemType,
          category,
          message: message.trim(),
          email: email.trim() || undefined,
        },
      });
      if (error) throw error;

      toast.success("Raportul a fost trimis. Mulțumim!");
      setOpen(false);
      setCategory("");
      setMessage("");
      setEmail("");
    } catch {
      toast.error("Nu s-a putut trimite raportul. Încearcă din nou.");
    } finally {
      setSending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 hover:bg-destructive/10 hover:text-destructive"
          title="Raportează o problemă"
        >
          <Flag className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif">Raportează o problemă</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            {itemType === "test" ? "Test" : "Joc"}: <strong>{itemTitle}</strong>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          <div className="space-y-2">
            <Label htmlFor="report-category">Categorie *</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="report-category">
                <SelectValue placeholder="Selectează categoria" />
              </SelectTrigger>
              <SelectContent>
                {reportCategories.map((c) => (
                  <SelectItem key={c.value} value={c.value}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="report-message">Descriere *</Label>
            <Textarea
              id="report-message"
              placeholder="Descrie problema sau sugestia ta..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={1000}
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="report-email">Email (opțional)</Label>
            <Input
              id="report-email"
              type="email"
              placeholder="Pentru a primi un răspuns"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              maxLength={255}
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={sending || !category || !message.trim()}
            className="w-full gap-2"
          >
            {sending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Se trimite...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Trimite raportul
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
