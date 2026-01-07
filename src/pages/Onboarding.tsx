import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Layout } from '@/components/layout/Layout';
import { useUserPreferences } from '@/hooks/useUserPreferences';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Target, Clock, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const steps = [
  { id: 1, title: 'Experiência', icon: BookOpen },
  { id: 2, title: 'Objetivo', icon: Target },
  { id: 3, title: 'Tempo', icon: Clock },
];

const experienceOptions = [
  { value: 'iniciante', label: 'Iniciante', description: 'Estou começando a ler a Bíblia' },
  { value: 'intermediario', label: 'Intermediário', description: 'Já li alguns livros da Bíblia' },
  { value: 'avancado', label: 'Avançado', description: 'Estudo a Bíblia regularmente' },
];

const goalOptions = [
  { value: 'conhecer', label: 'Conhecer', description: 'Quero conhecer melhor a Palavra' },
  { value: 'devocional', label: 'Devocional', description: 'Busco momentos de comunhão diária' },
  { value: 'estudo_profundo', label: 'Estudo Profundo', description: 'Quero aprofundar meu conhecimento' },
];

const timeOptions = [
  { value: 15, label: '15 minutos', description: 'Perfeito para começar' },
  { value: 30, label: '30 minutos', description: 'Tempo ideal para reflexão' },
  { value: 60, label: '1 hora', description: 'Estudo completo e profundo' },
];

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [experience, setExperience] = useState<string>('');
  const [goal, setGoal] = useState<string>('');
  const [time, setTime] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const { createPreferences } = useUserPreferences();
  const navigate = useNavigate();

  const handleComplete = async () => {
    if (!experience || !goal || !time) {
      toast.error('Por favor, complete todas as etapas');
      return;
    }

    setLoading(true);
    try {
      await createPreferences.mutateAsync({
        experience_level: experience as 'iniciante' | 'intermediario' | 'avancado',
        reading_goal: goal as 'conhecer' | 'devocional' | 'estudo_profundo',
        daily_goal_minutes: time,
        onboarding_completed: true,
      });
      toast.success('Configurações salvas! Vamos começar!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Erro ao salvar configurações');
    } finally {
      setLoading(false);
    }
  };

  const OptionCard = ({ option, selected, onSelect }: { option: { value: string | number; label: string; description: string }; selected: boolean; onSelect: () => void }) => (
    <Card
      className={cn(
        'cursor-pointer transition-all hover:shadow-md',
        selected && 'ring-2 ring-primary'
      )}
      onClick={onSelect}
    >
      <CardContent className="p-4 flex items-center gap-3">
        <div className={cn('w-5 h-5 rounded-full border-2 flex items-center justify-center', selected ? 'border-primary bg-primary' : 'border-muted-foreground')}>
          {selected && <Check className="h-3 w-3 text-primary-foreground" />}
        </div>
        <div>
          <p className="font-medium">{option.label}</p>
          <p className="text-sm text-muted-foreground">{option.description}</p>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <Layout>
      <div className="container max-w-lg px-4 py-8">
        <div className="flex justify-center gap-2 mb-8">
          {steps.map((s) => (
            <div key={s.id} className={cn('flex items-center gap-2 px-3 py-1 rounded-full text-sm', step === s.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground')}>
              <s.icon className="h-4 w-4" />
              <span className="hidden sm:inline">{s.title}</span>
            </div>
          ))}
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
                  <CardTitle>Qual sua experiência com a Bíblia?</CardTitle>
                  <CardDescription>Isso nos ajuda a personalizar sua jornada</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {experienceOptions.map((opt) => (
                    <OptionCard key={opt.value} option={opt} selected={experience === opt.value} onSelect={() => setExperience(opt.value)} />
                  ))}
                  <Button className="w-full mt-4" onClick={() => setStep(2)} disabled={!experience}>Próximo</Button>
                </CardContent>
              </Card>
            )}

            {step === 2 && (
              <Card>
                <CardHeader>
                  <CardTitle>Qual seu objetivo principal?</CardTitle>
                  <CardDescription>Escolha o que mais se encaixa com você</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {goalOptions.map((opt) => (
                    <OptionCard key={opt.value} option={opt} selected={goal === opt.value} onSelect={() => setGoal(opt.value)} />
                  ))}
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" onClick={() => setStep(1)}>Voltar</Button>
                    <Button className="flex-1" onClick={() => setStep(3)} disabled={!goal}>Próximo</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {step === 3 && (
              <Card>
                <CardHeader>
                  <CardTitle>Quanto tempo por dia?</CardTitle>
                  <CardDescription>Defina sua meta diária de leitura</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {timeOptions.map((opt) => (
                    <OptionCard key={opt.value} option={opt} selected={time === opt.value} onSelect={() => setTime(opt.value)} />
                  ))}
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" onClick={() => setStep(2)}>Voltar</Button>
                    <Button className="flex-1" onClick={handleComplete} disabled={!time || loading}>
                      {loading ? 'Salvando...' : 'Começar!'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </Layout>
  );
}
