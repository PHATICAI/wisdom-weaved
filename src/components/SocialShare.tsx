import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { ShareButtons } from './ShareButtons';
import { Share2 } from 'lucide-react';

interface SocialShareProps {
  achievement?: string;
  progress?: {
    book: string;
    chapter: number;
  };
  customMessage?: string;
  trigger?: React.ReactNode;
}

export function SocialShare({ achievement, progress, customMessage, trigger }: SocialShareProps) {
  let message = customMessage || 'Estou estudando a Bíblia com o Vi Veras! 📖✨';
  
  if (achievement) {
    message = `🏆 Conquistei "${achievement}" no Vi Veras! Estude a Bíblia de forma gamificada!`;
  }
  
  if (progress) {
    message = `📖 Acabei de ler ${progress.book} capítulo ${progress.chapter} no Vi Veras! Venha estudar também!`;
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" size="sm">
            <Share2 className="h-4 w-4 mr-2" />
            Compartilhar
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Compartilhar</DialogTitle>
          <DialogDescription>
            Convide seus amigos para estudar a Bíblia!
          </DialogDescription>
        </DialogHeader>
        <ShareButtons message={message} />
      </DialogContent>
    </Dialog>
  );
}
