import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Users, Mic, FileDown, Sparkles, BookOpen, Clock, Target, ChevronRight, ChevronLeft, Check, Lightbulb, MessageCircle, Heart } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

type ToolType = 'study' | 'sermon' | null;

interface StudyConfig {
  passage: string;
  objective: 'conhecer' | 'aprofundar' | 'aplicar' | '';
  audience: 'jovens' | 'adultos' | 'casais' | 'lideres' | 'geral' | '';
  duration: '15' | '30' | '45' | '60';
  format: 'discussao' | 'expositivo' | 'dinamico' | '';
}

interface SermonConfig {
  passage: string;
  tone: 'inspirador' | 'exortativo' | 'didatico' | 'evangelistico' | '';
  duration: '10' | '15' | '20' | '30';
  focus: 'aplicacao' | 'contexto' | 'devocional' | '';
}

const objectives = [
  { id: 'conhecer', label: 'Conhecer a Passagem', icon: BookOpen, description: 'Explorar o texto pela primeira vez' },
  { id: 'aprofundar', label: 'Aprofundar Estudo', icon: Target, description: 'Análise detalhada do contexto' },
  { id: 'aplicar', label: 'Aplicação Prática', icon: Heart, description: 'Foco em transformação de vida' },
];

const audiences = [
  { id: 'jovens', label: 'Jovens', emoji: '🎓' },
  { id: 'adultos', label: 'Adultos', emoji: '👨‍👩‍👧' },
  { id: 'casais', label: 'Casais', emoji: '💑' },
  { id: 'lideres', label: 'Líderes', emoji: '⭐' },
  { id: 'geral', label: 'Geral', emoji: '🙏' },
];

const formats = [
  { id: 'discussao', label: 'Discussão em Grupo', description: 'Perguntas abertas e reflexões' },
  { id: 'expositivo', label: 'Expositivo', description: 'Explicação detalhada do texto' },
  { id: 'dinamico', label: 'Dinâmico', description: 'Atividades e interações' },
];

const tones = [
  { id: 'inspirador', label: 'Inspirador', emoji: '✨', description: 'Elevar a fé e esperança' },
  { id: 'exortativo', label: 'Exortativo', emoji: '🔥', description: 'Chamado à ação e mudança' },
  { id: 'didatico', label: 'Didático', emoji: '📚', description: 'Ensino claro e estruturado' },
  { id: 'evangelistico', label: 'Evangelístico', emoji: '🌟', description: 'Alcançar novos na fé' },
];

const focuses = [
  { id: 'aplicacao', label: 'Aplicação', description: 'Como viver essa verdade hoje' },
  { id: 'contexto', label: 'Contexto Histórico', description: 'Entender o cenário original' },
  { id: 'devocional', label: 'Devocional', description: 'Conexão íntima com Deus' },
];

export default function Tools() {
  const [selectedTool, setSelectedTool] = useState<ToolType>(null);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const [studyConfig, setStudyConfig] = useState<StudyConfig>({
    passage: '',
    objective: '',
    audience: '',
    duration: '30',
    format: '',
  });

  const [sermonConfig, setSermonConfig] = useState<SermonConfig>({
    passage: '',
    tone: '',
    duration: '15',
    focus: '',
  });

  const resetAll = () => {
    setSelectedTool(null);
    setStep(1);
    setResult('');
    setStudyConfig({ passage: '', objective: '', audience: '', duration: '30', format: '' });
    setSermonConfig({ passage: '', tone: '', duration: '15', focus: '' });
  };

  const canProceedStudy = () => {
    switch (step) {
      case 1: return studyConfig.passage.trim().length > 0;
      case 2: return studyConfig.objective !== '';
      case 3: return studyConfig.audience !== '';
      case 4: return studyConfig.format !== '';
      default: return true;
    }
  };

  const canProceedSermon = () => {
    switch (step) {
      case 1: return sermonConfig.passage.trim().length > 0;
      case 2: return sermonConfig.tone !== '';
      case 3: return sermonConfig.focus !== '';
      default: return true;
    }
  };

  const generateStudy = async () => {
    setLoading(true);
    // Simulação - integrar com Lovable AI
    setTimeout(() => {
      const audienceLabel = audiences.find(a => a.id === studyConfig.audience)?.label || 'Geral';
      const objectiveLabel = objectives.find(o => o.id === studyConfig.objective)?.label || '';
      const formatLabel = formats.find(f => f.id === studyConfig.format)?.label || '';
      
      setResult(`# 📖 Estudo Bíblico: ${studyConfig.passage}

## Informações Gerais
- **Objetivo:** ${objectiveLabel}
- **Público:** ${audienceLabel}
- **Duração:** ${studyConfig.duration} minutos
- **Formato:** ${formatLabel}

---

## 🙏 Abertura (5 min)

### Oração Inicial
Comece com uma oração pedindo a direção do Espírito Santo para o estudo.

### Quebra-gelo
Pergunte ao grupo: "O que vocês já conhecem sobre esta passagem? Alguma lembrança especial relacionada?"

---

## 📖 Leitura da Passagem (5 min)

Leia ${studyConfig.passage} em voz alta. Peça para diferentes pessoas lerem versículos alternados.

**Dica:** Faça uma pausa após a leitura para que todos possam refletir em silêncio por 30 segundos.

---

## 💬 Discussão Principal (15 min)

### Perguntas para Reflexão:

1. **Observação:** O que acontece nesta passagem? Quais são os personagens e eventos principais?

2. **Interpretação:** O que Deus está comunicando através deste texto? Qual era o contexto original?

3. **Aplicação:** Como isso se conecta com sua vida atual? Que mudanças práticas você pode fazer?

4. **Compartilhamento:** Alguém gostaria de compartilhar uma experiência pessoal relacionada?

---

## 🎯 Aplicação Prática (5 min)

### Desafio da Semana:
Cada participante deve escolher UMA ação concreta baseada no estudo para praticar durante a semana.

**Sugestões:**
- Memorizar um versículo-chave
- Praticar uma atitude específica
- Compartilhar o aprendizado com alguém

---

## 🙏 Encerramento (5 min)

### Pedidos de Oração
Colete pedidos breves do grupo.

### Oração Final
Ore pelo grupo, pelos pedidos e pela aplicação do estudo na vida de cada um.

---

*Estudo gerado por Vi Verás com auxílio de IA*`);
      setLoading(false);
      toast.success('Estudo gerado com sucesso!');
    }, 2000);
  };

  const generateSermon = async () => {
    setLoading(true);
    setTimeout(() => {
      const toneLabel = tones.find(t => t.id === sermonConfig.tone)?.label || '';
      const focusLabel = focuses.find(f => f.id === sermonConfig.focus)?.label || '';
      
      setResult(`# 🎤 Pregação: ${sermonConfig.passage}

## Informações
- **Tom:** ${toneLabel}
- **Tempo:** ${sermonConfig.duration} minutos
- **Foco:** ${focusLabel}

---

## 📖 Introdução (2 min)

### Gancho Inicial
Comece com uma história ou ilustração que capture a atenção e se conecte naturalmente com o tema central da passagem.

**Sugestão:** Uma situação cotidiana que todo mundo vivencia e que a passagem aborda diretamente.

---

## 🔍 Contexto (3 min)

### Cenário Histórico
Explique brevemente quando e para quem este texto foi escrito originalmente.

### Significado das Palavras-Chave
Destaque termos importantes no original que enriquecem o entendimento.

---

## 📌 Pontos Principais

### 1º Ponto: [Verdade Central]
Desenvolva o primeiro ensinamento principal da passagem.
- Explicação do texto
- Ilustração ou exemplo
- Aplicação direta

### 2º Ponto: [Implicação Prática]
Conecte a verdade bíblica com a vida contemporânea.
- Como isso muda nossa perspectiva?
- Que atitudes devemos revisar?

### 3º Ponto: [Chamado à Ação]
Termine com um desafio claro e alcançável.
- O que Deus espera de nós?
- Como começar ainda hoje?

---

## 🎯 Conclusão (2 min)

### Recapitulação
Resuma os pontos principais em 2-3 frases impactantes.

### Chamado Final
Convide a congregação a uma resposta específica - seja oração, decisão ou compromisso.

### Oração de Fechamento
Ore pela aplicação da Palavra na vida de cada pessoa.

---

*Pregação preparada com Vi Verás*`);
      setLoading(false);
      toast.success('Pregação gerada com sucesso!');
    }, 2000);
  };

  const handleExportPDF = () => {
    toast.info('Funcionalidade de PDF em desenvolvimento');
  };

  // Tool Selection Screen
  if (!selectedTool) {
    return (
      <Layout>
        <div className="container px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">Ferramentas com IA</h1>
            <p className="text-muted-foreground">O que você quer preparar hoje?</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 max-w-3xl mx-auto">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card 
                className="cursor-pointer hover:border-primary/50 transition-all h-full"
                onClick={() => setSelectedTool('study')}
              >
                <CardHeader className="text-center pb-2">
                  <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Estudo para Grupo</CardTitle>
                  <CardDescription>Células, pequenos grupos, discipulado</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      Perguntas para discussão
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      Dinâmicas e atividades
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      Aplicação prática
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card 
                className="cursor-pointer hover:border-primary/50 transition-all h-full"
                onClick={() => setSelectedTool('sermon')}
              >
                <CardHeader className="text-center pb-2">
                  <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Mic className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Pregação / Sermão</CardTitle>
                  <CardDescription>Cultos, reuniões, eventos especiais</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      Estrutura profissional
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      Ilustrações sugeridas
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      Tom personalizado
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </Layout>
    );
  }

  // Result Screen
  if (result) {
    return (
      <Layout>
        <div className="container px-4 py-8 max-w-4xl">
          <div className="flex items-center justify-between mb-6">
            <Button variant="ghost" onClick={resetAll} className="gap-2">
              <ChevronLeft className="h-4 w-4" />
              Nova criação
            </Button>
            <Button onClick={handleExportPDF} className="gap-2">
              <FileDown className="h-4 w-4" />
              Exportar PDF
            </Button>
          </div>

          <Card>
            <CardContent className="p-6">
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-sm bg-transparent p-0 m-0">
                  {result}
                </pre>
              </div>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  // Study Wizard
  if (selectedTool === 'study') {
    const totalSteps = 4;
    const progress = (step / totalSteps) * 100;

    return (
      <Layout>
        <div className="container px-4 py-8 max-w-2xl">
          <Button variant="ghost" onClick={resetAll} className="mb-4 gap-2">
            <ChevronLeft className="h-4 w-4" />
            Voltar
          </Button>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Estudo para Grupo</span>
              <span>Passo {step} de {totalSteps}</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {step === 1 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-primary" />
                      Qual passagem vamos estudar?
                    </CardTitle>
                    <CardDescription>
                      Digite o livro, capítulo e versículos
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Input
                      placeholder="Ex: João 3:16-21 ou Salmo 23"
                      value={studyConfig.passage}
                      onChange={(e) => setStudyConfig({ ...studyConfig, passage: e.target.value })}
                      className="text-lg py-6"
                    />
                    <div className="flex gap-2 flex-wrap">
                      <Badge variant="outline" className="cursor-pointer hover:bg-primary/10" onClick={() => setStudyConfig({ ...studyConfig, passage: 'Filipenses 4:4-9' })}>
                        Filipenses 4:4-9
                      </Badge>
                      <Badge variant="outline" className="cursor-pointer hover:bg-primary/10" onClick={() => setStudyConfig({ ...studyConfig, passage: 'Romanos 12:1-2' })}>
                        Romanos 12:1-2
                      </Badge>
                      <Badge variant="outline" className="cursor-pointer hover:bg-primary/10" onClick={() => setStudyConfig({ ...studyConfig, passage: 'Mateus 5:1-12' })}>
                        Mateus 5:1-12
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              )}

              {step === 2 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-primary" />
                      Qual o objetivo do estudo?
                    </CardTitle>
                    <CardDescription>
                      Escolha o foco principal
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-3">
                      {objectives.map((obj) => (
                        <Card
                          key={obj.id}
                          className={cn(
                            "cursor-pointer transition-all",
                            studyConfig.objective === obj.id 
                              ? "border-primary bg-primary/5" 
                              : "hover:border-primary/50"
                          )}
                          onClick={() => setStudyConfig({ ...studyConfig, objective: obj.id as StudyConfig['objective'] })}
                        >
                          <CardContent className="flex items-center gap-4 p-4">
                            <div className={cn(
                              "w-10 h-10 rounded-full flex items-center justify-center",
                              studyConfig.objective === obj.id ? "bg-primary text-primary-foreground" : "bg-muted"
                            )}>
                              <obj.icon className="h-5 w-5" />
                            </div>
                            <div>
                              <p className="font-medium">{obj.label}</p>
                              <p className="text-sm text-muted-foreground">{obj.description}</p>
                            </div>
                            {studyConfig.objective === obj.id && (
                              <Check className="h-5 w-5 text-primary ml-auto" />
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {step === 3 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      Quem vai participar?
                    </CardTitle>
                    <CardDescription>
                      Selecione o público-alvo
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {audiences.map((aud) => (
                        <Card
                          key={aud.id}
                          className={cn(
                            "cursor-pointer transition-all text-center",
                            studyConfig.audience === aud.id 
                              ? "border-primary bg-primary/5" 
                              : "hover:border-primary/50"
                          )}
                          onClick={() => setStudyConfig({ ...studyConfig, audience: aud.id as StudyConfig['audience'] })}
                        >
                          <CardContent className="p-4">
                            <span className="text-2xl mb-2 block">{aud.emoji}</span>
                            <p className="font-medium text-sm">{aud.label}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                    
                    <div className="mt-6">
                      <Label className="mb-2 block">Duração do estudo</Label>
                      <div className="flex gap-2">
                        {['15', '30', '45', '60'].map((time) => (
                          <Button
                            key={time}
                            variant={studyConfig.duration === time ? 'default' : 'outline'}
                            onClick={() => setStudyConfig({ ...studyConfig, duration: time as StudyConfig['duration'] })}
                            className="flex-1"
                          >
                            {time} min
                          </Button>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {step === 4 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageCircle className="h-5 w-5 text-primary" />
                      Qual formato do estudo?
                    </CardTitle>
                    <CardDescription>
                      Como você quer conduzir o encontro
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-3">
                      {formats.map((fmt) => (
                        <Card
                          key={fmt.id}
                          className={cn(
                            "cursor-pointer transition-all",
                            studyConfig.format === fmt.id 
                              ? "border-primary bg-primary/5" 
                              : "hover:border-primary/50"
                          )}
                          onClick={() => setStudyConfig({ ...studyConfig, format: fmt.id as StudyConfig['format'] })}
                        >
                          <CardContent className="flex items-center justify-between p-4">
                            <div>
                              <p className="font-medium">{fmt.label}</p>
                              <p className="text-sm text-muted-foreground">{fmt.description}</p>
                            </div>
                            {studyConfig.format === fmt.id && (
                              <Check className="h-5 w-5 text-primary" />
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between mt-6">
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              disabled={step === 1}
              className="gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </Button>

            {step < totalSteps ? (
              <Button
                onClick={() => setStep(step + 1)}
                disabled={!canProceedStudy()}
                className="gap-2"
              >
                Próximo
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={generateStudy}
                disabled={!canProceedStudy() || loading}
                className="gap-2"
              >
                <Sparkles className="h-4 w-4" />
                {loading ? 'Gerando...' : 'Gerar Estudo'}
              </Button>
            )}
          </div>
        </div>
      </Layout>
    );
  }

  // Sermon Wizard
  if (selectedTool === 'sermon') {
    const totalSteps = 3;
    const progress = (step / totalSteps) * 100;

    return (
      <Layout>
        <div className="container px-4 py-8 max-w-2xl">
          <Button variant="ghost" onClick={resetAll} className="mb-4 gap-2">
            <ChevronLeft className="h-4 w-4" />
            Voltar
          </Button>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Pregação / Sermão</span>
              <span>Passo {step} de {totalSteps}</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {step === 1 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-primary" />
                      Qual passagem será pregada?
                    </CardTitle>
                    <CardDescription>
                      Digite o texto base da mensagem
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Input
                      placeholder="Ex: Salmo 23 ou Efésios 6:10-18"
                      value={sermonConfig.passage}
                      onChange={(e) => setSermonConfig({ ...sermonConfig, passage: e.target.value })}
                      className="text-lg py-6"
                    />
                    <div className="flex gap-2 flex-wrap">
                      <Badge variant="outline" className="cursor-pointer hover:bg-primary/10" onClick={() => setSermonConfig({ ...sermonConfig, passage: 'Salmo 23' })}>
                        Salmo 23
                      </Badge>
                      <Badge variant="outline" className="cursor-pointer hover:bg-primary/10" onClick={() => setSermonConfig({ ...sermonConfig, passage: 'João 14:1-6' })}>
                        João 14:1-6
                      </Badge>
                      <Badge variant="outline" className="cursor-pointer hover:bg-primary/10" onClick={() => setSermonConfig({ ...sermonConfig, passage: 'Isaías 40:28-31' })}>
                        Isaías 40:28-31
                      </Badge>
                    </div>
                    
                    <div className="mt-6">
                      <Label className="mb-2 block">Tempo da pregação</Label>
                      <div className="flex gap-2">
                        {['10', '15', '20', '30'].map((time) => (
                          <Button
                            key={time}
                            variant={sermonConfig.duration === time ? 'default' : 'outline'}
                            onClick={() => setSermonConfig({ ...sermonConfig, duration: time as SermonConfig['duration'] })}
                            className="flex-1"
                          >
                            {time} min
                          </Button>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {step === 2 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Mic className="h-5 w-5 text-primary" />
                      Qual o tom da mensagem?
                    </CardTitle>
                    <CardDescription>
                      Como você quer comunicar
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3">
                      {tones.map((tone) => (
                        <Card
                          key={tone.id}
                          className={cn(
                            "cursor-pointer transition-all",
                            sermonConfig.tone === tone.id 
                              ? "border-primary bg-primary/5" 
                              : "hover:border-primary/50"
                          )}
                          onClick={() => setSermonConfig({ ...sermonConfig, tone: tone.id as SermonConfig['tone'] })}
                        >
                          <CardContent className="p-4 text-center">
                            <span className="text-2xl mb-2 block">{tone.emoji}</span>
                            <p className="font-medium text-sm">{tone.label}</p>
                            <p className="text-xs text-muted-foreground mt-1">{tone.description}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {step === 3 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-primary" />
                      Qual o foco principal?
                    </CardTitle>
                    <CardDescription>
                      O que você quer enfatizar
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-3">
                      {focuses.map((focus) => (
                        <Card
                          key={focus.id}
                          className={cn(
                            "cursor-pointer transition-all",
                            sermonConfig.focus === focus.id 
                              ? "border-primary bg-primary/5" 
                              : "hover:border-primary/50"
                          )}
                          onClick={() => setSermonConfig({ ...sermonConfig, focus: focus.id as SermonConfig['focus'] })}
                        >
                          <CardContent className="flex items-center justify-between p-4">
                            <div>
                              <p className="font-medium">{focus.label}</p>
                              <p className="text-sm text-muted-foreground">{focus.description}</p>
                            </div>
                            {sermonConfig.focus === focus.id && (
                              <Check className="h-5 w-5 text-primary" />
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between mt-6">
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              disabled={step === 1}
              className="gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </Button>

            {step < totalSteps ? (
              <Button
                onClick={() => setStep(step + 1)}
                disabled={!canProceedSermon()}
                className="gap-2"
              >
                Próximo
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={generateSermon}
                disabled={!canProceedSermon() || loading}
                className="gap-2"
              >
                <Sparkles className="h-4 w-4" />
                {loading ? 'Gerando...' : 'Gerar Pregação'}
              </Button>
            )}
          </div>
        </div>
      </Layout>
    );
  }

  return null;
}
