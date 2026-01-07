import { Button } from '@/components/ui/button';
import { MessageCircle, Facebook, Twitter, Link2, Share2 } from 'lucide-react';
import { toast } from 'sonner';

interface ShareButtonsProps {
  message?: string;
  url?: string;
  title?: string;
  variant?: 'default' | 'compact';
}

export function ShareButtons({ 
  message = 'Conheça o Vi Veras - App de estudo bíblico gamificado! 📖✨', 
  url = window.location.origin,
  title = 'Vi Veras - Estudo Bíblico',
  variant = 'default'
}: ShareButtonsProps) {
  const fullMessage = `${message} ${url}`;
  
  const shareWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(fullMessage)}`, '_blank');
  };

  const shareFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(message)}`, '_blank');
  };

  const shareTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(url)}`, '_blank');
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Link copiado!');
    } catch {
      toast.error('Erro ao copiar link');
    }
  };

  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: message,
          url,
        });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          toast.error('Erro ao compartilhar');
        }
      }
    }
  };

  if (variant === 'compact') {
    return (
      <div className="flex gap-2">
        <Button size="icon" variant="outline" onClick={shareWhatsApp} title="WhatsApp">
          <MessageCircle className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="outline" onClick={shareFacebook} title="Facebook">
          <Facebook className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="outline" onClick={shareTwitter} title="Twitter/X">
          <Twitter className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="outline" onClick={copyLink} title="Copiar link">
          <Link2 className="h-4 w-4" />
        </Button>
        {navigator.share && (
          <Button size="icon" variant="outline" onClick={nativeShare} title="Compartilhar">
            <Share2 className="h-4 w-4" />
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <Button onClick={shareWhatsApp} className="bg-[#25D366] hover:bg-[#128C7E] text-white">
        <MessageCircle className="h-4 w-4 mr-2" />
        Convidar via WhatsApp
      </Button>
      <div className="flex gap-2">
        <Button variant="outline" onClick={shareFacebook} className="flex-1">
          <Facebook className="h-4 w-4 mr-2" />
          Facebook
        </Button>
        <Button variant="outline" onClick={shareTwitter} className="flex-1">
          <Twitter className="h-4 w-4 mr-2" />
          Twitter/X
        </Button>
      </div>
      <Button variant="secondary" onClick={copyLink}>
        <Link2 className="h-4 w-4 mr-2" />
        Copiar Link
      </Button>
      {navigator.share && (
        <Button variant="ghost" onClick={nativeShare}>
          <Share2 className="h-4 w-4 mr-2" />
          Mais opções...
        </Button>
      )}
    </div>
  );
}
