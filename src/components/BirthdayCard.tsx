import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Cake, MessageCircle, Gift } from 'lucide-react';
import { format, isToday, isTomorrow, differenceInDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface Contact {
  id: string;
  name: string;
  birthday: string | null;
  phone: string | null;
}

interface BirthdayCardProps {
  contacts: Contact[];
}

const birthdayMessages = [
  "Feliz aniversário! 🎂 Que Deus abençoe abundantemente sua vida!",
  "Parabéns! 🎉 Que o Senhor continue te guiando em todos os seus caminhos!",
  "Feliz aniversário! 🎈 Que este novo ano seja repleto das bênçãos de Deus!",
  "Parabéns! 🎁 Que a graça e a paz de Deus estejam sempre com você!",
];

export function BirthdayCard({ contacts }: BirthdayCardProps) {
  const today = new Date();
  
  const getUpcomingBirthdays = () => {
    return contacts
      .filter((c) => c.birthday)
      .map((contact) => {
        const birthday = new Date(contact.birthday!);
        const thisYearBirthday = new Date(today.getFullYear(), birthday.getMonth(), birthday.getDate());
        
        if (thisYearBirthday < today && !isToday(thisYearBirthday)) {
          thisYearBirthday.setFullYear(today.getFullYear() + 1);
        }
        
        return {
          ...contact,
          nextBirthday: thisYearBirthday,
          daysUntil: differenceInDays(thisYearBirthday, today),
        };
      })
      .filter((c) => c.daysUntil >= 0 && c.daysUntil <= 7)
      .sort((a, b) => a.daysUntil - b.daysUntil);
  };

  const upcomingBirthdays = getUpcomingBirthdays();

  const sendWhatsAppMessage = (contact: Contact) => {
    const randomMessage = birthdayMessages[Math.floor(Math.random() * birthdayMessages.length)];
    const message = encodeURIComponent(randomMessage);
    const phone = contact.phone?.replace(/\D/g, '');
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  const getBirthdayLabel = (daysUntil: number) => {
    if (daysUntil === 0) return 'Hoje! 🎂';
    if (daysUntil === 1) return 'Amanhã';
    return `Em ${daysUntil} dias`;
  };

  if (upcomingBirthdays.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Cake className="h-5 w-5 text-primary" />
          Aniversariantes
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {upcomingBirthdays.map((contact) => (
          <div
            key={contact.id}
            className={`flex items-center justify-between p-3 rounded-lg ${
              contact.daysUntil === 0 
                ? 'bg-primary/10 border border-primary/20' 
                : 'bg-muted/50'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full ${
                contact.daysUntil === 0 ? 'bg-primary text-primary-foreground' : 'bg-muted'
              }`}>
                {contact.daysUntil === 0 ? (
                  <Gift className="h-4 w-4" />
                ) : (
                  <Cake className="h-4 w-4" />
                )}
              </div>
              <div>
                <p className="font-medium">{contact.name}</p>
                <p className="text-sm text-muted-foreground">
                  {getBirthdayLabel(contact.daysUntil)}
                  {contact.birthday && (
                    <span className="ml-2">
                      ({format(new Date(contact.birthday), 'dd/MM', { locale: ptBR })})
                    </span>
                  )}
                </p>
              </div>
            </div>
            {contact.phone && (
              <Button
                size="sm"
                variant={contact.daysUntil === 0 ? 'default' : 'outline'}
                onClick={() => sendWhatsAppMessage(contact)}
              >
                <MessageCircle className="h-4 w-4 mr-1" />
                Enviar
              </Button>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
