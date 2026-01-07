import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { MessageSquare, Send, Quote, Sparkles } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { toast } from 'sonner';
import { format, isToday, isYesterday } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  author_name: string;
  content: string;
  created_at: string;
}

// Cores para os cards de recados (cores suaves)
const cardColors = [
  'bg-amber-100/80 dark:bg-amber-900/30 border-amber-200 dark:border-amber-800',
  'bg-rose-100/80 dark:bg-rose-900/30 border-rose-200 dark:border-rose-800',
  'bg-sky-100/80 dark:bg-sky-900/30 border-sky-200 dark:border-sky-800',
  'bg-emerald-100/80 dark:bg-emerald-900/30 border-emerald-200 dark:border-emerald-800',
  'bg-violet-100/80 dark:bg-violet-900/30 border-violet-200 dark:border-violet-800',
  'bg-orange-100/80 dark:bg-orange-900/30 border-orange-200 dark:border-orange-800',
];

function getRelativeDate(dateStr: string) {
  const date = new Date(dateStr);
  if (isToday(date)) return 'Hoje';
  if (isYesterday(date)) return 'Ontem';
  return format(date, "dd 'de' MMMM", { locale: ptBR });
}

export function MessageBoard() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const { displayName } = useProfile();

  useEffect(() => {
    fetchMessages();
  }, []);

  useEffect(() => {
    if (displayName && !authorName) {
      setAuthorName(displayName);
    }
  }, [displayName, authorName]);

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from('message_board')
      .select('id, author_name, content, created_at')
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
      .limit(12);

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

  // Separar o recado mais recente (destaque) dos outros
  const featuredMessage = messages[0];
  const otherMessages = messages.slice(1);

  // Dividir os outros recados em esquerda e direita
  const leftMessages = otherMessages.filter((_, i) => i % 2 === 0);
  const rightMessages = otherMessages.filter((_, i) => i % 2 === 1);

  return (
    <section className="py-16 bg-gradient-to-b from-muted/30 to-background overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3 flex items-center justify-center gap-3">
            <MessageSquare className="h-8 w-8 md:h-10 md:w-10 text-primary" />
            Mural de Recados
          </h2>
          <p className="text-muted-foreground text-lg">
            Testemunhos e palavras de edificação da comunidade
          </p>
        </motion.div>

        {messages.length === 0 ? (
          <Card className="max-w-md mx-auto">
            <CardContent className="py-12 text-center text-muted-foreground">
              <Quote className="h-16 w-16 mx-auto mb-4 opacity-30" />
              <p className="text-lg">Seja o primeiro a deixar um recado!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="relative max-w-7xl mx-auto">
            {/* Canvas Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              
              {/* Left Column - Smaller cards */}
              <div className="hidden lg:flex flex-col gap-4 pt-12">
                <AnimatePresence>
                  {leftMessages.slice(0, 3).map((message, index) => (
                    <MessageCard 
                      key={message.id} 
                      message={message} 
                      index={index}
                      size="small"
                      colorIndex={index * 2}
                    />
                  ))}
                </AnimatePresence>
              </div>

              {/* Center - Featured Message */}
              <div className="lg:col-span-1">
                {featuredMessage && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                  >
                    <Card className={cn(
                      "relative overflow-hidden border-2 shadow-xl",
                      "bg-gradient-to-br from-primary/10 to-primary/5",
                      "border-primary/30"
                    )}>
                      <div className="absolute top-3 right-3">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                          <Sparkles className="h-3 w-3" />
                          Mais recente
                        </span>
                      </div>
                      <CardContent className="pt-12 pb-6 px-6">
                        <Quote className="h-10 w-10 text-primary/40 mb-4" />
                        <p className="text-lg md:text-xl leading-relaxed text-foreground mb-6">
                          {featuredMessage.content}
                        </p>
                        <div className="flex items-center justify-between border-t border-border/50 pt-4">
                          <span className="font-semibold text-foreground">
                            — {featuredMessage.author_name}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {getRelativeDate(featuredMessage.created_at)}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}

                {/* Mobile: Show other messages below */}
                <div className="lg:hidden mt-6 space-y-4">
                  <AnimatePresence>
                    {otherMessages.slice(0, 4).map((message, index) => (
                      <MessageCard 
                        key={message.id} 
                        message={message} 
                        index={index}
                        size="small"
                        colorIndex={index}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Right Column - Smaller cards */}
              <div className="hidden lg:flex flex-col gap-4 pt-8">
                <AnimatePresence>
                  {rightMessages.slice(0, 3).map((message, index) => (
                    <MessageCard 
                      key={message.id} 
                      message={message} 
                      index={index}
                      size="small"
                      colorIndex={index * 2 + 1}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}

        {/* Submit Form - Only for authenticated users */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 max-w-xl mx-auto"
        >
          <Card className="border-2 border-dashed border-muted-foreground/30">
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-xl flex items-center justify-center gap-2">
                <Send className="h-5 w-5 text-primary" />
                Deixe seu recado
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!isAuthenticated ? (
                <div className="text-center py-4">
                  <p className="text-muted-foreground mb-4">
                    Faça login para deixar um recado no mural
                  </p>
                  <Button asChild>
                    <a href="/auth">Fazer Login</a>
                  </Button>
                </div>
              ) : (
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
                      className="resize-none"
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
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

interface MessageCardProps {
  message: Message;
  index: number;
  size: 'small' | 'medium';
  colorIndex: number;
}

function MessageCard({ message, index, size, colorIndex }: MessageCardProps) {
  const color = cardColors[colorIndex % cardColors.length];
  
  // Slight random rotation for canvas effect
  const rotations = [-2, 1, -1, 2, -1.5, 1.5];
  const rotation = rotations[index % rotations.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, rotate: 0, zIndex: 10 }}
      className="relative"
    >
      <Card className={cn(
        "border shadow-md transition-all duration-300 hover:shadow-lg",
        color
      )}>
        <CardContent className={cn(
          "pt-4",
          size === 'small' ? 'pb-3 px-4' : 'pb-4 px-5'
        )}>
          <Quote className={cn(
            "text-foreground/20 mb-2",
            size === 'small' ? 'h-4 w-4' : 'h-5 w-5'
          )} />
          <p className={cn(
            "text-foreground leading-relaxed mb-3",
            size === 'small' ? 'text-sm line-clamp-3' : 'text-base line-clamp-4'
          )}>
            {message.content}
          </p>
          <div className={cn(
            "flex items-center justify-between text-muted-foreground border-t border-foreground/10 pt-2",
            size === 'small' ? 'text-xs' : 'text-sm'
          )}>
            <span className="font-medium truncate max-w-[120px]">
              — {message.author_name}
            </span>
            <span className="flex-shrink-0">
              {getRelativeDate(message.created_at)}
            </span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
