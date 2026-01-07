import { useNavigate, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { useAuth } from '@/hooks/useAuth';
import { useUserPreferences } from '@/hooks/useUserPreferences';
import { useProfile } from '@/hooks/useProfile';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { getUserLevel, achievements } from '@/lib/achievements';
import { getBookById } from '@/lib/bibleData';
import { BookOpen, Flame, Trophy, Clock, ArrowRight, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { ShareButtons } from '@/components/ShareButtons';
import { SocialShare } from '@/components/SocialShare';

export default function Dashboard() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { preferences, isLoading: prefsLoading } = useUserPreferences();
  const { displayName } = useProfile();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/auth');
    }
  }, [authLoading, isAuthenticated, navigate]);

  useEffect(() => {
    if (!prefsLoading && preferences && !preferences.onboarding_completed) {
      navigate('/onboarding');
    }
  }, [prefsLoading, preferences, navigate]);

  if (authLoading || prefsLoading) {
    return (
      <Layout>
        <div className="container px-4 py-8 flex items-center justify-center min-h-[50vh]">
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </Layout>
    );
  }

  const totalXp = preferences?.total_xp ?? 0;
  const streak = preferences?.streak_days ?? 0;
  const level = getUserLevel(totalXp);
  const currentBook = getBookById(preferences?.current_book ?? 'genesis');

  return (
    <Layout>
      <div className="container px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Olá, {displayName}!</h1>
          <p className="text-muted-foreground">Continue sua jornada na Palavra de Deus</p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Nível</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{level.name}</div>
              <Progress value={level.progress} className="mt-2" />
              <p className="text-xs text-muted-foreground mt-1">{totalXp} / {level.nextLevelXp} XP</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Sequência</CardTitle>
              <Flame className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{streak} dias</div>
              <p className="text-xs text-muted-foreground">Continue lendo!</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Meta Diária</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{preferences?.daily_goal_minutes ?? 15} min</div>
              <p className="text-xs text-muted-foreground">Por dia</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Conquistas</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0 / {achievements.length}</div>
              <p className="text-xs text-muted-foreground">Desbloqueadas</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Leitura de Hoje
              </CardTitle>
              <CardDescription>Continue de onde parou</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <p className="text-lg font-medium">{currentBook?.name ?? 'Gênesis'}</p>
                <p className="text-muted-foreground">Capítulo {preferences?.current_chapter ?? 1}</p>
              </div>
              <Button asChild className="w-full">
                <Link to="/bible">
                  Continuar Leitura
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Conquistas Recentes</CardTitle>
              <CardDescription>Suas últimas vitórias</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {achievements.slice(0, 4).map((a) => (
                  <div key={a.key} className="flex items-center gap-2 px-3 py-2 bg-muted rounded-lg opacity-50">
                    <span className="text-xl">{a.icon}</span>
                    <span className="text-sm">{a.name}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-4">Complete ações para desbloquear conquistas!</p>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Share2 className="h-5 w-5" />
                Compartilhar
              </CardTitle>
              <CardDescription>Convide amigos para estudar a Bíblia</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ShareButtons />
              <SocialShare 
                customMessage={`Estou no nível ${level.name} no Vi Verás! Já estudei ${totalXp} XP e estou em uma sequência de ${streak} dias. Venha estudar a Bíblia comigo!`}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
