
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Star, Film, Music, BookOpen } from 'lucide-react';

interface MovieFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (itemData: any) => void;
  countryId: string | null;
  editingMovie?: any | null;
  mapType: 'filmes' | 'musicas' | 'livros';
  selectedCountryName?: string;
}

const MovieForm: React.FC<MovieFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  countryId,
  editingMovie,
  mapType,
  selectedCountryName
}) => {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(0);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (editingMovie) {
      setTitle(editingMovie.title || '');
      setArtist(editingMovie.artist || '');
      setAuthor(editingMovie.author || '');
      setRating(editingMovie.rating || 0);
      setNotes(editingMovie.notes || '');
    } else {
      setTitle('');
      setArtist('');
      setAuthor('');
      setRating(0);
      setNotes('');
    }
  }, [editingMovie]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const baseData = {
      rating,
      notes: notes.trim(),
    };

    let itemData;
    if (mapType === 'filmes') {
      itemData = { ...baseData, movieTitle: title.trim() };
    } else if (mapType === 'musicas') {
      itemData = { ...baseData, musicTitle: title.trim(), artist: artist.trim() };
    } else {
      itemData = { ...baseData, bookTitle: title.trim(), author: author.trim() };
    }

    onSubmit(itemData);

    // Reset form
    setTitle('');
    setArtist('');
    setAuthor('');
    setRating(0);
    setNotes('');
  };

  const StarRating = ({ rating, onRatingChange }: { rating: number; onRatingChange: (rating: number) => void }) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onRatingChange(star)}
            className="transition-colors duration-200"
          >
            <Star
              className={`w-6 h-6 ${
                star <= rating
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300 hover:text-yellow-400'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  const getFormConfig = () => {
    switch (mapType) {
      case 'filmes':
        return {
          icon: Film,
          title: editingMovie ? 'Editar Filme' : 'Adicionar Filme',
          titleLabel: 'Título do Filme',
          titlePlaceholder: 'Digite o título do filme...',
          questionPlaceholder: 'O que achou deste filme?'
        };
      case 'musicas':
        return {
          icon: Music,
          title: editingMovie ? 'Editar Música' : 'Adicionar Música',
          titleLabel: 'Título da Música',
          titlePlaceholder: 'Digite o título da música...',
          questionPlaceholder: 'O que achou desta música?'
        };
      case 'livros':
        return {
          icon: BookOpen,
          title: editingMovie ? 'Editar Livro' : 'Adicionar Livro',
          titleLabel: 'Título do Livro',
          titlePlaceholder: 'Digite o título do livro...',
          questionPlaceholder: 'O que achou deste livro?'
        };
    }
  };

  const config = getFormConfig();
  const IconComponent = config.icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] bg-gradient-to-br from-white to-blue-50 border-2 border-blue-200">
        <DialogHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mb-4">
            <IconComponent className="w-6 h-6 text-white" />
          </div>
          <DialogTitle className="text-2xl font-bold text-gray-800">
            {config.title}
          </DialogTitle>
          <p className="text-gray-600">De {selectedCountryName}</p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-semibold text-gray-700">
              {config.titleLabel}
            </Label>
            <Input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={config.titlePlaceholder}
              className="border-2 border-gray-200 focus:border-blue-500 rounded-lg"
              required
            />
          </div>

          {mapType === 'musicas' && (
            <div className="space-y-2">
              <Label htmlFor="artist" className="text-sm font-semibold text-gray-700">
                Artista
              </Label>
              <Input
                id="artist"
                type="text"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                placeholder="Digite o nome do artista..."
                className="border-2 border-gray-200 focus:border-blue-500 rounded-lg"
              />
            </div>
          )}

          {mapType === 'livros' && (
            <div className="space-y-2">
              <Label htmlFor="author" className="text-sm font-semibold text-gray-700">
                Autor
              </Label>
              <Input
                id="author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Digite o nome do autor..."
                className="border-2 border-gray-200 focus:border-blue-500 rounded-lg"
              />
            </div>
          )}

          <div className="space-y-2">
            <Label className="text-sm font-semibold text-gray-700">
              Sua Avaliação
            </Label>
            <StarRating rating={rating} onRatingChange={setRating} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-sm font-semibold text-gray-700">
              Observações (Opcional)
            </Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={config.questionPlaceholder}
              className="border-2 border-gray-200 focus:border-blue-500 rounded-lg resize-none"
              rows={3}
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-2 border-gray-300 hover:bg-gray-50"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white transition-all duration-300"
            >
              {editingMovie ? 'Atualizar' : `Adicionar ${mapType === 'filmes' ? 'Filme' : mapType === 'musicas' ? 'Música' : 'Livro'}`}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default MovieForm;
