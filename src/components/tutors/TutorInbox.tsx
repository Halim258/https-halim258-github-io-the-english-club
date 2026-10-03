import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Send } from "lucide-react";

type Msg = { id: string; sender_id: string; content: string; created_at: string };

export function TutorInbox({ tutorId, tutorName }: { tutorId: string; tutorName: string }) {
  const { user } = useAuth();
  const [convId, setConvId] = useState<string | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user || user.id === tutorId) return;
    let active = true;
    let channel: ReturnType<typeof supabase.channel> | null = null;
    (async () => {
      const { data: id, error } = await supabase.rpc("get_or_create_direct_conversation", { _other_user: tutorId });
      if (error || !active) return;
      setConvId(id as string);
      const { data } = await supabase.from("messages").select("id, sender_id, content, created_at")
        .eq("conversation_id", id as string).order("created_at").limit(200);
      if (active) setMsgs((data as Msg[]) || []);
      channel = supabase.channel(`tutor-inbox-${id}`)
        .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: `conversation_id=eq.${id}` },
          (p) => setMsgs((m) => (m.some((x) => x.id === (p.new as Msg).id) ? m : [...m, p.new as Msg])))
        .subscribe();
    })();
    return () => { active = false; if (channel) supabase.removeChannel(channel); };
  }, [user, tutorId]);

  useEffect(() => { endRef.current?.scrollIntoView({ block: "nearest" }); }, [msgs.length]);

  const send = async () => {
    const content = text.trim();
    if (!convId || !user || !content) return;
    if (content.length > 2000) return toast.error("Message is too long (2000 characters max).");
    setBusy(true);
    const { data, error } = await supabase.from("messages")
      .insert({ conversation_id: convId, sender_id: user.id, content }).select("id, sender_id, content, created_at").single();
    setBusy(false);
    if (error) return toast.error(error.message);
    setText("");
    setMsgs((m) => (m.some((x) => x.id === data.id) ? m : [...m, data as Msg]));
  };

  return (
    <section className="space-y-3">
      <h2 className="font-serif text-2xl font-bold">Message {tutorName}</h2>
      {!user ? (
        <p className="text-muted-foreground"><Link to="/login" className="text-primary underline">Sign in</Link> to send {tutorName} a message.</p>
      ) : user.id === tutorId ? (
        <p className="text-muted-foreground">Students' messages arrive in your <Link to="/messages" className="text-primary underline">inbox</Link>.</p>
      ) : (
        <div className="rounded-lg border bg-card">
          <div className="max-h-80 min-h-32 overflow-y-auto space-y-2 p-4">
            {msgs.length === 0 && <p className="text-sm text-muted-foreground">Ask about levels, times or anything before you book.</p>}
            {msgs.map((m) => {
              const mine = m.sender_id === user.id;
              return (
                <div key={m.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] rounded-lg px-3 py-2 text-sm whitespace-pre-line ${mine ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>
                    {m.content}
                    <div className="mt-1 text-[10px] opacity-70">{new Date(m.created_at).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}</div>
                  </div>
                </div>
              );
            })}
            <div ref={endRef} />
          </div>
          <div className="flex gap-2 border-t p-3">
            <Textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} rows={2} placeholder={`Write to ${tutorName}…`}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} />
            <Button onClick={send} disabled={busy || !text.trim() || !convId} className="min-h-11" aria-label="Send message"><Send className="h-4 w-4" /></Button>
          </div>
          {convId && <div className="px-3 pb-3 text-xs text-muted-foreground"><Link to={`/messages/${convId}`} className="underline">Open in my inbox</Link></div>}
        </div>
      )}
    </section>
  );
}
