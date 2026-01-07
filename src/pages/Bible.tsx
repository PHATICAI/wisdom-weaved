import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { useBibleStore } from '@/store/bibleStore';
import { bibleBooks, getChapter, getBookById } from '@/lib/bibleData';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { ChevronLeft, ChevronRight, Lightbulb, StickyNote, Palette } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const highlightColors = [
  { name: 'yellow', class: 'bg-yellow-200 dark:bg-yellow-900/50' },
  { name: 'green', class: 'bg-green-200 dark:bg-green-900/50' },
  { name: 'blue', class: 'bg-blue-200 dark:bg-blue-900/50' },
  { name: 'pink', class: 'bg-pink-200 dark:bg-pink-900/50' },
  { name: 'purple', class: 'bg-purple-200 dark:bg-purple-900/50' },
];

export default function Bible() {
  const { currentBook, currentChapter, selectedVerse, setCurrentBook, setCurrentChapter, setSelectedVerse } = useBibleStore();
  const [highlights, setHighlights] = useState<Record<number, string>>({});
  const [noteDialogOpen, setNoteDialogOpen] = useState(false);
  const [noteContent, setNoteContent] = useState('');

  const chapter = getChapter(currentBook, currentChapter);
  const book = getBookById(currentBook);

  const handlePrevChapter = () => {
    if (currentChapter > 1) {
      setCurrentChapter(currentChapter - 1);
    }
  };

  const handleNextChapter = () => {
    if (book && currentChapter < book.chapters) {
      setCurrentChapter(currentChapter + 1);
    }
  };

  const handleHighlight = (verse: number, color: string) => {
    setHighlights((prev) => ({ ...prev, [verse]: color }));
    toast.success('Versículo destacado!');
  };

  const handleSaveNote = () => {
    if (noteContent.trim()) {
      toast.success('Nota salva!');
      setNoteContent('');
      setNoteDialogOpen(false);
    }
  };

  const handleAIInsight = () => {
    toast.info('Em breve: Insights com IA sobre este versículo!');
  };

  return (
    <Layout>
      <div className="container px-4 py-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <Select value={currentBook} onValueChange={setCurrentBook}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Livro" />
            </SelectTrigger>
            <SelectContent>
              {bibleBooks.map((b) => (
                <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={currentChapter.toString()} onValueChange={(v) => setCurrentChapter(parseInt(v))}>
            <SelectTrigger className="w-full sm:w-32">
              <SelectValue placeholder="Capítulo" />
            </SelectTrigger>
            <SelectContent>
              {book && Array.from({ length: book.chapters }, (_, i) => (
                <SelectItem key={i + 1} value={(i + 1).toString()}>Capítulo {i + 1}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-bold mb-4">{book?.name} {currentChapter}</h2>
            <div className="space-y-3">
              {chapter?.verses.map((verse) => (
                <motion.div
                  key={verse.number}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={cn(
                    'group flex gap-3 p-2 rounded-lg transition-colors cursor-pointer hover:bg-muted/50',
                    highlights[verse.number] && highlightColors.find((c) => c.name === highlights[verse.number])?.class,
                    selectedVerse === verse.number && 'ring-2 ring-primary'
                  )}
                  onClick={() => setSelectedVerse(verse.number)}
                >
                  <span className="text-sm font-bold text-muted-foreground w-8">{verse.number}</span>
                  <p className="font-serif text-lg flex-1">{verse.text}</p>
                  
                  {selectedVerse === verse.number && (
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" onClick={handleAIInsight} title="Insight IA">
                        <Lightbulb className="h-4 w-4" />
                      </Button>
                      <Dialog open={noteDialogOpen} onOpenChange={setNoteDialogOpen}>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="icon" title="Adicionar nota">
                            <StickyNote className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Nota - {book?.name} {currentChapter}:{verse.number}</DialogTitle>
                          </DialogHeader>
                          <Textarea
                            value={noteContent}
                            onChange={(e) => setNoteContent(e.target.value)}
                            placeholder="Escreva sua nota..."
                            rows={4}
                          />
                          <Button onClick={handleSaveNote}>Salvar Nota</Button>
                        </DialogContent>
                      </Dialog>
                      <div className="flex gap-1">
                        {highlightColors.map((color) => (
                          <button
                            key={color.name}
                            onClick={() => handleHighlight(verse.number, color.name)}
                            className={cn('w-5 h-5 rounded-full', color.class)}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-between mt-6">
          <Button variant="outline" onClick={handlePrevChapter} disabled={currentChapter <= 1}>
            <ChevronLeft className="h-4 w-4 mr-2" />
            Anterior
          </Button>
          <Button variant="outline" onClick={handleNextChapter} disabled={book && currentChapter >= book.chapters}>
            Próximo
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </Layout>
  );
}
