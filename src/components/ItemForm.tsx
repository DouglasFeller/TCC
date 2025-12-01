import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Star, Film, Music, BookOpen } from 'lucide-react';
import { generateRandomColor } from '@/utils/colorGenerator';

interface ItemFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  mapType: 'filmes' | 'musicas' | 'livros';
  selectedCountry: { id: string; name: string } | null;
  editingItem?: any;
}

const ItemForm: React.FC<ItemFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  mapType,
  selectedCountry,
  editingItem
}) => {
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    author: '',
    rating: 0, // Iniciando zerado
    notes: ''
  });

  useEffect(() => {
    if (editingItem) {
      setFormData({
        title: editingItem.title || '',
        artist: editingItem.artist || '',
        author: editingItem.author || '',
        rating: editingItem.rating || 0,
        notes: editingItem.notes || ''
      });
    } else {
      setFormData({
        title: '',
        artist: '',
        author: '',
        rating: 0, // Sempre inicia zerado
        notes: ''
      });
    }
  }, [editingItem, mapType, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const baseData = {
      country_code: selectedCountry?.id,
      country_name: selectedCountry?.name,
      title: formData.title,
      rating: formData.rating,
      notes: formData.notes,
      color: editingItem ? editingItem.color : generateRandomColor() // Gera cor aleatória apenas para novos itens
    };

    let submitData: any = baseData;

    if (mapType === 'musicas') {
      submitData = { ...baseData, artist: formData.artist };
    } else if (mapType === 'livros') {
      submitData = { ...baseData, author: formData.author };
    }

    onSubmit(submitData);
  };

  const getTitle = () => {
    const action = editingItem ? 'Editar' : 'Adicionar';
    switch (mapType) {
      case 'filmes': return `${action} Filme`;
      case 'musicas': return `${action} Música`;
      case 'livros': return `${action} Livro`;
    }
  };

  const getIcon = () => {
    switch (mapType) {
      case 'filmes': return <Film className="w-5 h-5" />;
      case 'musicas': return <Music className="w-5 h-5" />;
      case 'livros': return <BookOpen className="w-5 h-5" />;
    }
  };

  const StarRating = ({ value, onChange }: { value: number; onChange: (rating: number) => void }) => (
    <div className="flex space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          className="focus:outline-none"
        >
          <Star
            className={`w-6 h-6 transition-colors ${
              star <= value
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300 hover:text-yellow-300'
            }`}
          />
        </button>
      ))}
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            {getIcon()}
            <span>{getTitle()}</span>
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="country">País</Label>
            <Input
              id="country"
              value={selectedCountry?.name || ''}
              readOnly
              className="bg-gray-50"
            />
          </div>

          <div>
            <Label htmlFor="title">
              {mapType === 'filmes' ? 'Título do Filme' : 
               mapType === 'musicas' ? 'Título da Música' : 
               'Título do Livro'}
            </Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              required
            />
          </div>

          {mapType === 'musicas' && (
            <div>
              <Label htmlFor="artist">Artista</Label>
              <Input
                id="artist"
                value={formData.artist}
                onChange={(e) => setFormData(prev => ({ ...prev, artist: e.target.value }))}
              />
            </div>
          )}

          {mapType === 'livros' && (
            <div>
              <Label htmlFor="author">Autor</Label>
              <Input
                id="author"
                value={formData.author}
                onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
              />
            </div>
          )}

          <div>
            <Label>Avaliação</Label>
            <StarRating
              value={formData.rating}
              onChange={(rating) => setFormData(prev => ({ ...prev, rating }))}
            />
          </div>

          <div>
            <Label htmlFor="notes">Notas (opcional)</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Adicione suas observações..."
              rows={3}
            />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit">
              {editingItem ? 'Atualizar' : 'Adicionar'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ItemForm;
