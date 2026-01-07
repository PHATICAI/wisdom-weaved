import { Layout } from '@/components/layout/Layout';
import { useMusicStore, Song } from '@/store/musicStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, Radio, Music as MusicIcon } from 'lucide-react';
import { motion } from 'framer-motion';

// Músicas de exemplo - substituir pelas URLs reais do Google Drive
const sampleSongs: Song[] = [
  { id: '1', title: 'Quão Grande é o Meu Deus', artist: 'Soraya Moraes', category: 'adoracao', fileUrl: '' },
  { id: '2', title: 'Todavia Me Alegrarei', artist: 'Ministério Zoe', category: 'louvor', fileUrl: '' },
  { id: '3', title: 'Oceanos', artist: 'Hillsong', category: 'adoracao', fileUrl: '' },
  { id: '4', title: 'Fiel', artist: 'Eyshila', category: 'louvor', fileUrl: '' },
  { id: '5', title: 'Piano Instrumental 1', artist: 'Vi Verás', category: 'instrumental', fileUrl: '' },
  { id: '6', title: 'Sou Eu', artist: 'Aline Barros', category: 'adoracao', fileUrl: '' },
];

const categories = [
  { id: 'adoracao', label: 'Adoração', icon: '🙏' },
  { id: 'louvor', label: 'Louvor', icon: '🎵' },
  { id: 'instrumental', label: 'Instrumental', icon: '🎹' },
];

export default function Music() {
  const { currentSong, isPlaying, setCurrentSong, setIsPlaying, setQueue, toggleRadioMode, radioMode } = useMusicStore();

  const playSong = (song: Song) => {
    setCurrentSong(song);
    setIsPlaying(true);
    setQueue(sampleSongs);
  };

  const startRadio = () => {
    const randomSong = sampleSongs[Math.floor(Math.random() * sampleSongs.length)];
    setQueue(sampleSongs);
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
          <Button onClick={startRadio} className="gap-2">
            <Radio className="h-4 w-4" />
            Modo Rádio
          </Button>
        </div>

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

        <div className="mt-8 p-4 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground text-center">
            💡 <strong>Dica:</strong> Para adicionar suas músicas, compartilhe os arquivos MP3 da sua pasta do Google Drive e configure as URLs no sistema.
          </p>
        </div>
      </div>
    </Layout>
  );
}
