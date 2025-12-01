
import React, { useState, useMemo } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Edit, Trash2, Search, Filter } from 'lucide-react';
import { matchesFilter } from '@/utils/textUtils';

interface MovieSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  movies: any[];
  onEdit: (movie: any) => void;
  onDelete: (movieId: string) => void;
  mapType: 'filmes' | 'musicas' | 'livros';
}

const MovieSidebar: React.FC<MovieSidebarProps> = ({
  isOpen,
  onClose,
  movies,
  onEdit,
  onDelete,
  mapType
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [countryFilter, setCountryFilter] = useState('');

  const getTypeText = () => {
    switch (mapType) {
      case 'filmes': return 'Filmes';
      case 'musicas': return 'Músicas';
      case 'livros': return 'Livros';
    }
  };

  const getCountries = useMemo(() => {
    const countries = new Set(movies.map(movie => movie.country_name).filter(Boolean));
    return Array.from(countries).sort();
  }, [movies]);

  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      const matchesSearch = !searchTerm || 
        matchesFilter(movie.title || '', searchTerm) ||
        matchesFilter(movie.country_name || '', searchTerm) ||
        matchesFilter(movie.director || '', searchTerm) ||
        matchesFilter(movie.author || '', searchTerm) ||
        matchesFilter(movie.artist || '', searchTerm);
      
      const matchesCountry = !countryFilter || 
        matchesFilter(movie.country_name || '', countryFilter);
      
      return matchesSearch && matchesCountry;
    });
  }, [movies, searchTerm, countryFilter]);

  const clearFilters = () => {
    setSearchTerm('');
    setCountryFilter('');
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-[400px] sm:w-[540px] bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 border-white/20">
        <SheetHeader>
          <SheetTitle className="text-white text-xl">
            Minha Coleção de {getTypeText()}
          </SheetTitle>
        </SheetHeader>
        
        <div className="mt-6 space-y-4">
          {/* Controles de pesquisa e filtro */}
          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder={`Buscar ${getTypeText().toLowerCase()}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-gray-300"
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Filtrar por país..."
                value={countryFilter}
                onChange={(e) => setCountryFilter(e.target.value)}
                className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-gray-300"
              />
            </div>

            {(searchTerm || countryFilter) && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-200">
                  {filteredMovies.length} de {movies.length} itens
                </span>
                <Button
                  onClick={clearFilters}
                  variant="ghost"
                  size="sm"
                  className="text-blue-300 hover:text-white hover:bg-white/20"
                >
                  Limpar filtros
                </Button>
              </div>
            )}
          </div>

          {/* Lista de filmes */}
          <div className="space-y-3 max-h-[calc(100vh-200px)] overflow-y-auto">
            {filteredMovies.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-white/60">
                  {movies.length === 0 
                    ? `Nenhum ${getTypeText().toLowerCase().slice(0, -1)} adicionado ainda`
                    : 'Nenhum item encontrado com os filtros aplicados'
                  }
                </p>
              </div>
            ) : (
              filteredMovies.map((movie) => (
                <div key={movie.id} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-white font-semibold text-lg">{movie.title}</h3>
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => onEdit(movie)}
                        size="sm"
                        variant="ghost"
                        className="text-blue-300 hover:text-white hover:bg-blue-600/20"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => onDelete(movie.id)}
                        size="sm"
                        variant="ghost"
                        className="text-red-300 hover:text-white hover:bg-red-600/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {/* Distintivo da bandeira do país com exibição de cor adequada */}
                    {movie.country_name && (
                      <div 
                        className="inline-block px-3 py-1 rounded-full text-white text-sm font-medium border border-white/20 shadow-sm"
                        style={{ 
                          backgroundColor: movie.color || '#6b7280',
                          color: '#ffffff'
                        }}
                      >
                        {movie.country_name}
                      </div>
                    )}
                    
                    {movie.director && (
                      <p className="text-blue-200 text-sm">
                        <strong>Diretor:</strong> {movie.director}
                      </p>
                    )}
                    
                    {movie.author && (
                      <p className="text-blue-200 text-sm">
                        <strong>Autor:</strong> {movie.author}
                      </p>
                    )}
                    
                    {movie.artist && (
                      <p className="text-blue-200 text-sm">
                        <strong>Artista:</strong> {movie.artist}
                      </p>
                    )}
                    
                    {movie.year && (
                      <p className="text-blue-200 text-sm">
                        <strong>Ano:</strong> {movie.year}
                      </p>
                    )}
                    
                    {movie.notes && (
                      <p className="text-gray-300 text-sm mt-2">
                        <strong>Notas:</strong> {movie.notes}
                      </p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MovieSidebar;
