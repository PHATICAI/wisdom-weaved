import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Radio, Play, Pause, Volume2, VolumeX, Settings } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

interface RadioConfig {
  id: string;
  stream_url: string;
  name: string;
  is_active: boolean;
}

export function RadioPlayer() {
  const [radioConfig, setRadioConfig] = useState<RadioConfig | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [newStreamUrl, setNewStreamUrl] = useState('');
  const [newRadioName, setNewRadioName] = useState('');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    fetchRadioConfig();
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const fetchRadioConfig = async () => {
    const { data } = await supabase
      .from('radio_config')
      .select('*')
      .eq('is_active', true)
      .limit(1)
      .single();

    if (data) {
      setRadioConfig(data);
      setNewStreamUrl(data.stream_url);
      setNewRadioName(data.name);
    }
  };

  const togglePlay = () => {
    if (!radioConfig?.stream_url) {
      toast.error('Configure a URL da rádio primeiro');
      return;
    }

    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          toast.error('Erro ao reproduzir a rádio');
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleConfigSave = async () => {
    if (!newStreamUrl.trim()) {
      toast.error('Digite a URL da rádio');
      return;
    }

    // This is a placeholder - in production, only admins should be able to do this
    toast.info('Configuração da rádio requer permissão de administrador');
  };

  if (!radioConfig) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Radio className="h-5 w-5" />
            Rádio Online
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <Radio className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-muted-foreground mb-4">
            Nenhuma rádio configurada ainda.
          </p>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Settings className="h-4 w-4 mr-2" />
                Configurar Rádio
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Configurar Rádio Online</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Nome da rádio"
                  value={newRadioName}
                  onChange={(e) => setNewRadioName(e.target.value)}
                />
                <Input
                  placeholder="URL do stream (ex: https://stream.radio.com/stream)"
                  value={newStreamUrl}
                  onChange={(e) => setNewStreamUrl(e.target.value)}
                />
                <p className="text-sm text-muted-foreground">
                  Cole aqui a URL de streaming da sua rádio online. 
                  Formatos suportados: MP3, AAC, HLS.
                </p>
                <Button onClick={handleConfigSave} className="w-full">
                  Salvar Configuração
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={isPlaying ? 'border-primary/50 bg-primary/5' : ''}>
      <CardContent className="pt-6">
        <audio
          ref={audioRef}
          src={radioConfig.stream_url}
          onEnded={() => setIsPlaying(false)}
          onError={() => {
            setIsPlaying(false);
            toast.error('Erro ao carregar o stream da rádio');
          }}
        />
        
        <div className="flex items-center gap-4">
          <Button
            size="lg"
            className="h-14 w-14 rounded-full"
            onClick={togglePlay}
          >
            {isPlaying ? (
              <Pause className="h-6 w-6" />
            ) : (
              <Play className="h-6 w-6 ml-1" />
            )}
          </Button>
          
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Radio className={`h-4 w-4 ${isPlaying ? 'text-primary animate-pulse' : 'text-muted-foreground'}`} />
              <h3 className="font-semibold">{radioConfig.name}</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              {isPlaying ? 'Tocando agora...' : 'Clique para ouvir'}
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </Button>
            <Slider
              value={[isMuted ? 0 : volume * 100]}
              onValueChange={([val]) => {
                setVolume(val / 100);
                if (val > 0) setIsMuted(false);
              }}
              max={100}
              step={1}
              className="w-24"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
