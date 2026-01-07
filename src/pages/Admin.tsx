import { useState, useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  MessageSquare, 
  Check, 
  X, 
  AlertCircle,
  Radio,
  Music
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface PendingMessage {
  id: string;
  author_name: string;
  content: string;
  created_at: string;
  status: string;
}

export default function Admin() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const navigate = useNavigate();
  const [isModerator, setIsModerator] = useState(false);
  const [pendingMessages, setPendingMessages] = useState<PendingMessage[]>([]);
  const [radioUrl, setRadioUrl] = useState('');
  const [radioName, setRadioName] = useState('');
  const [lyricsForm, setLyricsForm] = useState({
    title: '',
    artist: '',
    lyrics: '',
  });

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/auth');
    }
  }, [isLoading, isAuthenticated, navigate]);

  useEffect(() => {
    if (user) {
      checkModeratorStatus();
    }
  }, [user]);

  const checkModeratorStatus = async () => {
    const { data } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user?.id)
      .in('role', ['moderator', 'admin']);

    if (data && data.length > 0) {
      setIsModerator(true);
      fetchPendingMessages();
      fetchRadioConfig();
    }
  };

  const fetchPendingMessages = async () => {
    const { data } = await supabase
      .from('message_board')
      .select('*')
      .eq('status', 'pending')
      .order('created_at', { ascending: false });

    if (data) {
      setPendingMessages(data);
    }
  };

  const fetchRadioConfig = async () => {
    const { data } = await supabase
      .from('radio_config')
      .select('*')
      .limit(1)
      .single();

    if (data) {
      setRadioUrl(data.stream_url);
      setRadioName(data.name);
    }
  };

  const handleMessageAction = async (id: string, action: 'approved' | 'rejected') => {
    const { error } = await supabase
      .from('message_board')
      .update({
        status: action,
        approved_by: user?.id,
        approved_at: new Date().toISOString(),
      })
      .eq('id', id);

    if (error) {
      toast.error('Erro ao processar mensagem');
      return;
    }

    toast.success(action === 'approved' ? 'Mensagem aprovada!' : 'Mensagem rejeitada');
    fetchPendingMessages();
  };

  const handleSaveRadio = async () => {
    if (!radioUrl.trim()) {
      toast.error('Digite a URL da rádio');
      return;
    }

    const { data: existing } = await supabase
      .from('radio_config')
      .select('id')
      .limit(1)
      .single();

    if (existing) {
      const { error } = await supabase
        .from('radio_config')
        .update({
          stream_url: radioUrl,
          name: radioName || 'Rádio Online',
          updated_at: new Date().toISOString(),
        })
        .eq('id', existing.id);

      if (error) {
        toast.error('Erro ao atualizar rádio');
        return;
      }
    } else {
      const { error } = await supabase
        .from('radio_config')
        .insert({
          stream_url: radioUrl,
          name: radioName || 'Rádio Online',
        });

      if (error) {
        toast.error('Erro ao configurar rádio');
        return;
      }
    }

    toast.success('Rádio configurada com sucesso!');
  };

  const handleAddLyrics = async () => {
    if (!lyricsForm.title.trim() || !lyricsForm.lyrics.trim()) {
      toast.error('Título e letra são obrigatórios');
      return;
    }

    const { error } = await supabase
      .from('lyrics_cache')
      .insert({
        song_title: lyricsForm.title,
        artist: lyricsForm.artist || null,
        lyrics: lyricsForm.lyrics,
        source: 'manual',
      });

    if (error) {
      toast.error('Erro ao adicionar letra');
      return;
    }

    toast.success('Letra adicionada!');
    setLyricsForm({ title: '', artist: '', lyrics: '' });
  };

  if (isLoading) {
    return <Layout><div className="p-8 text-center">Carregando...</div></Layout>;
  }

  if (!isModerator) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <AlertCircle className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <h1 className="text-2xl font-bold mb-2">Acesso Restrito</h1>
          <p className="text-muted-foreground">
            Esta área é restrita a moderadores e administradores.
          </p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-2 mb-8">
          <Shield className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Painel de Moderação</h1>
        </div>

        <Tabs defaultValue="messages">
          <TabsList className="mb-6">
            <TabsTrigger value="messages">
              <MessageSquare className="h-4 w-4 mr-2" />
              Mensagens
              {pendingMessages.length > 0 && (
                <Badge variant="destructive" className="ml-2">
                  {pendingMessages.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="radio">
              <Radio className="h-4 w-4 mr-2" />
              Rádio
            </TabsTrigger>
            <TabsTrigger value="lyrics">
              <Music className="h-4 w-4 mr-2" />
              Letras
            </TabsTrigger>
          </TabsList>

          <TabsContent value="messages">
            <Card>
              <CardHeader>
                <CardTitle>Mensagens Pendentes</CardTitle>
              </CardHeader>
              <CardContent>
                {pendingMessages.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    Nenhuma mensagem pendente de aprovação.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {pendingMessages.map((msg) => (
                      <div key={msg.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-medium">{msg.author_name}</p>
                            <p className="text-sm text-muted-foreground">
                              {format(new Date(msg.created_at), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="default"
                              onClick={() => handleMessageAction(msg.id, 'approved')}
                            >
                              <Check className="h-4 w-4 mr-1" />
                              Aprovar
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleMessageAction(msg.id, 'rejected')}
                            >
                              <X className="h-4 w-4 mr-1" />
                              Rejeitar
                            </Button>
                          </div>
                        </div>
                        <p className="text-foreground bg-muted/50 p-3 rounded">
                          {msg.content}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="radio">
            <Card>
              <CardHeader>
                <CardTitle>Configurar Rádio Online</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="radioName">Nome da Rádio</Label>
                  <Input
                    id="radioName"
                    value={radioName}
                    onChange={(e) => setRadioName(e.target.value)}
                    placeholder="Ex: Rádio Adoração"
                  />
                </div>
                <div>
                  <Label htmlFor="radioUrl">URL do Stream</Label>
                  <Input
                    id="radioUrl"
                    value={radioUrl}
                    onChange={(e) => setRadioUrl(e.target.value)}
                    placeholder="https://stream.radio.com/stream.mp3"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Cole a URL de streaming da sua rádio (MP3, AAC ou HLS)
                  </p>
                </div>
                <Button onClick={handleSaveRadio}>
                  Salvar Configuração
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="lyrics">
            <Card>
              <CardHeader>
                <CardTitle>Adicionar Letra de Música</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="songTitle">Título da Música *</Label>
                  <Input
                    id="songTitle"
                    value={lyricsForm.title}
                    onChange={(e) => setLyricsForm({ ...lyricsForm, title: e.target.value })}
                    placeholder="Ex: Tua Graça Me Basta"
                  />
                </div>
                <div>
                  <Label htmlFor="artist">Artista</Label>
                  <Input
                    id="artist"
                    value={lyricsForm.artist}
                    onChange={(e) => setLyricsForm({ ...lyricsForm, artist: e.target.value })}
                    placeholder="Ex: Thalles Roberto"
                  />
                </div>
                <div>
                  <Label htmlFor="lyrics">Letra *</Label>
                  <Textarea
                    id="lyrics"
                    value={lyricsForm.lyrics}
                    onChange={(e) => setLyricsForm({ ...lyricsForm, lyrics: e.target.value })}
                    placeholder="Cole a letra da música aqui..."
                    rows={10}
                  />
                </div>
                <Button onClick={handleAddLyrics}>
                  Adicionar Letra
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
