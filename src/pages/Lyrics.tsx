import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Music, Search, Copy, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface LyricsResult {
  id?: string;
  song_title: string;
  artist: string | null;
  lyrics: string;
  source?: string;
}

export default function Lyrics() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<LyricsResult | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  const searchLyrics = async () => {
    if (!searchQuery.trim()) {
      toast.error('Digite o nome da música');
      return;
    }

    setIsSearching(true);
    setResult(null);

    try {
      // First, check cache
      const { data: cached } = await supabase
        .from('lyrics_cache')
        .select('*')
        .ilike('song_title', `%${searchQuery}%`)
        .limit(1)
        .single();

      if (cached) {
        setResult(cached);
        setIsSearching(false);
        updateRecentSearches(searchQuery);
        return;
      }

      // If not in cache, show message that lyrics need to be added by moderators
      toast.info('Letra não encontrada no catálogo. Solicite a um moderador para adicionar.');
      
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const updateRecentSearches = (query: string) => {
    setRecentSearches((prev) => {
      const updated = [query, ...prev.filter((q) => q !== query)].slice(0, 5);
      return updated;
    });
  };

  const copyLyrics = async () => {
    if (!result) return;
    
    try {
      await navigator.clipboard.writeText(result.lyrics);
      toast.success('Letra copiada!');
    } catch {
      toast.error('Erro ao copiar');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      searchLyrics();
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold flex items-center justify-center gap-2">
            <Music className="h-8 w-8" />
            Letras de Músicas
          </h1>
          <p className="text-muted-foreground mt-2">
            Busque letras de músicas evangélicas
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex gap-2">
                <Input
                  placeholder="Digite o nome da música ou artista..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1"
                />
                <Button onClick={searchLyrics} disabled={isSearching}>
                  {isSearching ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Search className="h-4 w-4" />
                  )}
                </Button>
              </div>

              {recentSearches.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm text-muted-foreground mb-2">Buscas recentes:</p>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((query, i) => (
                      <Button
                        key={i}
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSearchQuery(query);
                          searchLyrics();
                        }}
                      >
                        {query}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {result && (
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{result.song_title}</CardTitle>
                    {result.artist && (
                      <p className="text-muted-foreground">{result.artist}</p>
                    )}
                  </div>
                  <Button variant="outline" size="sm" onClick={copyLyrics}>
                    <Copy className="h-4 w-4 mr-2" />
                    Copiar
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <pre className="whitespace-pre-wrap font-sans text-foreground leading-relaxed">
                  {result.lyrics}
                </pre>
                {result.source && (
                  <p className="text-sm text-muted-foreground mt-4">
                    Fonte: {result.source}
                  </p>
                )}
              </CardContent>
            </Card>
          )}

          {!result && !isSearching && (
            <Card>
              <CardContent className="py-12 text-center">
                <Music className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground mb-2">
                  Busque por nome da música ou artista
                </p>
                <p className="text-sm text-muted-foreground">
                  Ex: "Tua Graça Me Basta", "Fernandinho", "Adorador"
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
}
