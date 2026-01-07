import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { MessageSquare, Send, Quote } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface Message {
  id: string;
  author_name: string;
  content: string;
  created_at: string;
}

export function MessageBoard() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from('message_board')
      .select('id, author_name, content, created_at')
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
      .limit(10);

    if (!error && data) {
      setMessages(data);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      toast.error('Faça login para deixar um recado');
      return;
    }

    if (!newMessage.trim() || !authorName.trim()) {
      toast.error('Preencha todos os campos');
      return;
    }

    setIsSubmitting(true);

    const { error } = await supabase
      .from('message_board')
      .insert({
        user_id: user?.id,
        author_name: authorName.trim(),
        content: newMessage.trim(),
        status: 'pending',
      });

    setIsSubmitting(false);

    if (error) {
      toast.error('Erro ao enviar recado');
      return;
    }

    toast.success('Recado enviado! Aguarde aprovação.');
    setNewMessage('');
  };

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2 flex items-center justify-center gap-2">
            <MessageSquare className="h-8 w-8 text-primary" />
            Mural de Recados
          </h2>
          <p className="text-muted-foreground">
            Compartilhe testemunhos e edificações com a comunidade
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Messages Display */}
          <div className="space-y-4">
            {messages.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  <Quote className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Seja o primeiro a deixar um recado!</p>
                </CardContent>
              </Card>
            ) : (
              messages.map((message) => (
                <Card key={message.id} className="overflow-hidden">
                  <CardContent className="pt-4">
                    <div className="flex gap-3">
                      <Quote className="h-5 w-5 text-primary/50 flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <p className="text-foreground mb-2">{message.content}</p>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span className="font-medium">— {message.author_name}</span>
                          <span>
                            {format(new Date(message.created_at), "dd 'de' MMMM", { locale: ptBR })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Submit Form */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Deixe seu recado</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    placeholder="Seu nome"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    maxLength={50}
                  />
                </div>
                <div>
                  <Textarea
                    placeholder="Escreva um testemunho, versículo ou palavra de edificação..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    rows={4}
                    maxLength={500}
                  />
                  <p className="text-xs text-muted-foreground mt-1 text-right">
                    {newMessage.length}/500
                  </p>
                </div>
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  <Send className="h-4 w-4 mr-2" />
                  {isSubmitting ? 'Enviando...' : 'Enviar Recado'}
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  Seu recado será exibido após aprovação dos moderadores.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
