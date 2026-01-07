import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Layout } from '@/components/layout/Layout';
import { BookOpen, Sparkles, Music, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { MessageBoard } from '@/components/MessageBoard';
import logo from '@/assets/logo-viveras.png';
const features = [{
  icon: BookOpen,
  title: 'Bíblia Completa',
  description: 'Leia os 66 livros com ferramentas de estudo, anotações e destaques coloridos.'
}, {
  icon: Sparkles,
  title: 'Insights com IA',
  description: 'Receba explicações contextuais e aplicações práticas para cada versículo.'
}, {
  icon: Music,
  title: 'Música de Adoração',
  description: 'Ouça músicas de louvor enquanto estuda, com modo rádio automático.'
}];
export default function Index() {
  return <Layout>
      <section className="container px-4 py-16 md:py-24">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.5
      }} className="flex flex-col items-center text-center">
          <img alt="Vi Verás" src="/lovable-uploads/fa8a00cf-ca00-4f06-8124-145c2c02e03d.jpg" className="h-24 md:h-32 w-auto mb-6 border shadow-sm object-scale-down" />
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Estude a Bíblia de forma{' '}
            <span className="text-primary">transformadora</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8">
            Descubra uma nova forma de estudar as Escrituras com recursos de IA, 
            gamificação e música de adoração. Tudo em um só lugar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild>
              <Link to="/auth?mode=register">
                Começar Gratuitamente
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/auth">Já tenho conta</Link>
            </Button>
          </div>
        </motion.div>
      </section>

      <section className="container px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => <motion.div key={feature.title} initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5,
          delay: index * 0.1
        }}>
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <feature.icon className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>)}
        </div>
      </section>

      {/* Message Board */}
      <MessageBoard />

      <section className="container px-4 py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Pronto para transformar seu tempo devocional?
        </h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          Junte-se a milhares de cristãos que estão aprofundando seu conhecimento bíblico.
        </p>
        <Button size="lg" asChild>
          <Link to="/auth?mode=register">Criar minha conta</Link>
        </Button>
      </section>
    </Layout>;
}