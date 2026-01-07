import { Layout } from '@/components/layout/Layout';
import { useMusicStore, Song } from '@/store/musicStore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, Radio, Music as MusicIcon, ExternalLink, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

// Músicas de exemplo - para funcionar com áudio real, precisamos de URLs públicas
const sampleSongs: Song[] = [
  { id: '1', title: 'Quão Grande é o Meu Deus', artist: 'Soraya Moraes', category: 'adoracao', fileUrl: '' },
  { id: '2', title: 'Todavia Me Alegrarei', artist: 'Ministério Zoe', category: 'louvor', fileUrl: '' },
  { id: '3', title: 'Oceanos', artist: 'Hillsong', category: 'adoracao', fileUrl: '' },
  { id: '4', title: 'Fiel', artist: 'Eyshila', category: 'louvor', fileUrl: '' },
  { id: '5', title: 'Piano Instrumental 1', artist: 'Vi Verás', category: 'instrumental', fileUrl: '' },
  { id: '6', title: 'Sou Eu', artist: 'Aline Barros', category: 'adoracao', fileUrl: '' },
];

const categories = [
  { id: 'adoracao', label: 'Adoração', icon: '🙏', count: 3 },
  { id: 'louvor', label: 'Louvor', icon: '🎵', count: 2 },
  { id: 'instrumental', label: 'Instrumental', icon: '🎹', count: 1 },
];

export default function Music() {
  const { currentSong, isPlaying, setCurrentSong, setIsPlaying, setQueue, toggleRadioMode, radioMode } = useMusicStore();

  const playSong = (song: Song) => {
    if (!song.fileUrl) {
      return; // Não tenta tocar se não houver URL
    }
    setCurrentSong(song);
    setIsPlaying(true);
    setQueue(sampleSongs.filter(s => s.fileUrl));
  };

  const startRadio = () => {
    const songsWithUrl = sampleSongs.filter(s => s.fileUrl);
    if (songsWithUrl.length === 0) return;
    
    const randomSong = songsWithUrl[Math.floor(Math.random() * songsWithUrl.length)];
    setQueue(songsWithUrl);
    setCurrentSong(randomSong);
    setIsPlaying(true);
    if (!radioMode) toggleRadioMode();
  };

  return (
    <Layout>
      <div className="container px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Biblioteca de Músicas</h1>
            <p className="text-muted-foreground">Ouça enquanto estuda a Palavra</p>
          </div>
          <Button onClick={startRadio} className="gap-2" disabled={!sampleSongs.some(s => s.fileUrl)}>
            <Radio className="h-4 w-4" />
            Modo Rádio
          </Button>
        </div>

        {/* Info sobre Google Drive */}
        <Alert className="mb-6">
          <Info className="h-4 w-4" />
          <AlertTitle>Sobre as músicas do Google Drive</AlertTitle>
          <AlertDescription className="space-y-2">
            <p>
              O Google Drive não permite streaming direto de áudio em aplicações web devido a restrições de segurança (CORS).
            </p>
            <p className="text-sm">
              <strong>Alternativas disponíveis:</strong>
            </p>
            <ul className="text-sm list-disc pl-4 space-y-1">
              <li>Fazer upload das músicas para o Storage do Lovable Cloud</li>
              <li>Usar um serviço de hospedagem de áudio (como Cloudinary ou AWS S3)</li>
              <li>Integrar com Spotify ou YouTube Music via API</li>
            </ul>
            <div className="flex gap-2 mt-3">
              <Button variant="outline" size="sm" className="gap-2" asChild>
                <a href="https://drive.google.com/drive/folders/1x00xEQzEaA1_elR3h86cmW9dZCDyD6gX" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-3 w-3" />
                  Abrir Pasta 1
                </a>
              </Button>
              <Button variant="outline" size="sm" className="gap-2" asChild>
                <a href="https://drive.google.com/drive/folders/1QyS2UBfF63-bFNqbWqHl1H4GU6ViBtIo" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-3 w-3" />
                  Abrir Pasta 2
                </a>
              </Button>
            </div>
          </AlertDescription>
        </Alert>

        <div className="grid gap-6 md:grid-cols-3 mb-8">
          {categories.map((cat) => (
            <Card key={cat.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">{cat.icon}</span>
                  {cat.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {sampleSongs.filter((s) => s.category === cat.id).length} músicas
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Todas as Músicas</CardTitle>
            <CardDescription>Clique para reproduzir (quando disponível)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {sampleSongs.map((song, index) => (
                <motion.div
                  key={song.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <MusicIcon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{song.title}</p>
                      <p className="text-sm text-muted-foreground">{song.artist}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => currentSong?.id === song.id ? setIsPlaying(!isPlaying) : playSong(song)}
                    disabled={!song.fileUrl}
                    title={!song.fileUrl ? 'URL de áudio não configurada' : 'Reproduzir'}
                  >
                    {currentSong?.id === song.id && isPlaying ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </Button>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
