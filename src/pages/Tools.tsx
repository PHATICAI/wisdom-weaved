import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, Mic, FileDown, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export default function Tools() {
  const [studyPassage, setStudyPassage] = useState('');
  const [studyTheme, setStudyTheme] = useState('');
  const [studyAudience, setStudyAudience] = useState('');
  const [studyDuration, setStudyDuration] = useState('30');
  const [studyResult, setStudyResult] = useState('');
  const [loading, setLoading] = useState(false);

  const [sermonPassage, setSermonPassage] = useState('');
  const [sermonTone, setSermonTone] = useState('inspirador');
  const [sermonTime, setSermonTime] = useState('15');
  const [sermonResult, setSermonResult] = useState('');

  const handleGenerateStudy = async () => {
    if (!studyPassage || !studyTheme) {
      toast.error('Preencha a passagem e o tema');
      return;
    }
    setLoading(true);
    // Simulação - integrar com Lovable AI
    setTimeout(() => {
      setStudyResult(`# Estudo: ${studyTheme}\n\n**Passagem:** ${studyPassage}\n**Público:** ${studyAudience || 'Geral'}\n**Duração:** ${studyDuration} minutos\n\n## Introdução\nAbertura com oração e quebra-gelo relacionado ao tema.\n\n## Leitura\nLer ${studyPassage} em voz alta.\n\n## Perguntas para Discussão\n1. O que mais chamou sua atenção nesta passagem?\n2. Como você relaciona isso com sua vida atual?\n3. Qual aplicação prática você pode fazer esta semana?\n\n## Aplicação\nDesafio prático para a semana.\n\n## Encerramento\nOração final e palavras de encorajamento.`);
      setLoading(false);
      toast.success('Estudo gerado com sucesso!');
    }, 2000);
  };

  const handleGenerateSermon = async () => {
    if (!sermonPassage) {
      toast.error('Preencha a passagem');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setSermonResult(`# Pregação: ${sermonPassage}\n\n**Tom:** ${sermonTone}\n**Tempo estimado:** ${sermonTime} minutos\n\n## Introdução (2 min)\nHistória ou ilustração que conecta com o tema central.\n\n## Contexto (3 min)\nExplicação do contexto histórico e literário da passagem.\n\n## Pontos Principais\n\n### 1. Primeiro Ponto\nDesenvolvimento do primeiro ponto com aplicação.\n\n### 2. Segundo Ponto\nDesenvolvimento do segundo ponto com aplicação.\n\n### 3. Terceiro Ponto\nDesenvolvimento do terceiro ponto com aplicação.\n\n## Conclusão (2 min)\nRecapitulação e chamado à ação.`);
      setLoading(false);
      toast.success('Pregação gerada com sucesso!');
    }, 2000);
  };

  const handleExportPDF = () => {
    toast.info('Em breve: Exportar para PDF');
  };

  return (
    <Layout>
      <div className="container px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">Ferramentas com IA</h1>
          <p className="text-muted-foreground">Prepare estudos e pregações com auxílio da inteligência artificial</p>
        </div>

        <Tabs defaultValue="study" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="study" className="gap-2">
              <Users className="h-4 w-4" />
              Estudo para Grupo
            </TabsTrigger>
            <TabsTrigger value="sermon" className="gap-2">
              <Mic className="h-4 w-4" />
              Pregação
            </TabsTrigger>
          </TabsList>

          <TabsContent value="study">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Configurar Estudo</CardTitle>
                  <CardDescription>Preencha os detalhes do estudo bíblico</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Passagem Bíblica</Label>
                    <Input placeholder="Ex: João 3:16-21" value={studyPassage} onChange={(e) => setStudyPassage(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Tema Central</Label>
                    <Input placeholder="Ex: O amor de Deus" value={studyTheme} onChange={(e) => setStudyTheme(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Público-alvo</Label>
                    <Input placeholder="Ex: Jovens, Casais, Geral" value={studyAudience} onChange={(e) => setStudyAudience(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Duração (minutos)</Label>
                    <Select value={studyDuration} onValueChange={setStudyDuration}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 minutos</SelectItem>
                        <SelectItem value="30">30 minutos</SelectItem>
                        <SelectItem value="45">45 minutos</SelectItem>
                        <SelectItem value="60">1 hora</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleGenerateStudy} disabled={loading} className="w-full gap-2">
                    <Sparkles className="h-4 w-4" />
                    {loading ? 'Gerando...' : 'Gerar Estudo'}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Resultado</CardTitle>
                  <CardDescription>Seu estudo gerado pela IA</CardDescription>
                </CardHeader>
                <CardContent>
                  {studyResult ? (
                    <>
                      <Textarea value={studyResult} rows={15} readOnly className="font-mono text-sm" />
                      <Button variant="outline" onClick={handleExportPDF} className="w-full mt-4 gap-2">
                        <FileDown className="h-4 w-4" />
                        Exportar PDF
                      </Button>
                    </>
                  ) : (
                    <div className="h-64 flex items-center justify-center text-muted-foreground">
                      Preencha os campos e clique em Gerar Estudo
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sermon">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Configurar Pregação</CardTitle>
                  <CardDescription>Defina os parâmetros da sua pregação</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Passagem Bíblica</Label>
                    <Input placeholder="Ex: Salmo 23" value={sermonPassage} onChange={(e) => setSermonPassage(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Tom da Pregação</Label>
                    <Select value={sermonTone} onValueChange={setSermonTone}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="inspirador">Inspirador</SelectItem>
                        <SelectItem value="exortativo">Exortativo</SelectItem>
                        <SelectItem value="didatico">Didático</SelectItem>
                        <SelectItem value="evangelistico">Evangelístico</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Tempo Estimado</Label>
                    <Select value={sermonTime} onValueChange={setSermonTime}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">10 minutos</SelectItem>
                        <SelectItem value="15">15 minutos</SelectItem>
                        <SelectItem value="20">20 minutos</SelectItem>
                        <SelectItem value="30">30 minutos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleGenerateSermon} disabled={loading} className="w-full gap-2">
                    <Sparkles className="h-4 w-4" />
                    {loading ? 'Gerando...' : 'Gerar Pregação'}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Resultado</CardTitle>
                  <CardDescription>Sua pregação gerada pela IA</CardDescription>
                </CardHeader>
                <CardContent>
                  {sermonResult ? (
                    <>
                      <Textarea value={sermonResult} rows={15} readOnly className="font-mono text-sm" />
                      <Button variant="outline" onClick={handleExportPDF} className="w-full mt-4 gap-2">
                        <FileDown className="h-4 w-4" />
                        Exportar PDF
                      </Button>
                    </>
                  ) : (
                    <div className="h-64 flex items-center justify-center text-muted-foreground">
                      Preencha os campos e clique em Gerar Pregação
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
