
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Film, Music, BookOpen, Eye } from "lucide-react";
import WorldMap from "@/components/WorldMap";
import MovieSidebar from "@/components/MovieSidebar";
import AppHeader from "@/components/AppHeader";
import ItemForm from "@/components/ItemForm";
import { useSupabaseData } from "@/hooks/useSupabaseData";
import { getCountryCode } from "@/utils/countryMapping";

const Index = () => {
  const [selectedMapType, setSelectedMapType] = useState<'filmes' | 'musicas' | 'livros'>('filmes');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<{ id: string; name: string } | null>(null);
  const [editingItem, setEditingItem] = useState<any>(null);

  const { data, loading, addItem, updateItem, deleteItem } = useSupabaseData(selectedMapType);

  // Melhorar o mapeamento de cores por país
  const itemsByCountry = data.reduce((acc: Record<string, string>, item: any) => {
    if (item.country_code) {
      // Verificar múltiplos formatos de código de país
      const codes = [
        item.country_code.toLowerCase(),
        item.country_code.toUpperCase(),
        item.country_code,
        // Para casos onde o código pode ter formato diferente
        item.country_name?.toLowerCase().replace(/\s+/g, ''),
        getCountryCode(item.country_name)?.toLowerCase(),
        getCountryCode(item.country_name)?.toUpperCase()
      ].filter(Boolean);
      
      codes.forEach(code => {
        if (code && !acc[code]) {
          acc[code] = item.color;
        }
      });
    }
    return acc;
  }, {});

  console.log('ItemsByCountry mapping:', itemsByCountry);
  console.log('Data items:', data);

  const handleCountryClick = (countryId: string, countryName: string) => {
    const countryCode = getCountryCode(countryName);
    setSelectedCountry({ id: countryCode || countryId, name: countryName });
    setIsFormOpen(true);
    setEditingItem(null);
  };

  const handleFormSubmit = async (formData: any) => {
    try {
      if (editingItem) {
        await updateItem(editingItem.id, formData);
      } else {
        await addItem(formData);
      }
      setIsFormOpen(false);
      setEditingItem(null);
      setSelectedCountry(null);
    } catch (error) {
      console.error('Error saving item:', error);
    }
  };

  const handleEdit = (item: any) => {
    setEditingItem(item);
    setSelectedCountry({ id: item.country_code, name: item.country_name });
    setIsFormOpen(true);
  };

  const handleDelete = async (itemId: string) => {
    try {
      await deleteItem(itemId);
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const getMapIcon = (type: 'filmes' | 'musicas' | 'livros') => {
    switch (type) {
      case 'filmes':
        return <Film className="w-5 h-5" />;
      case 'musicas':
        return <Music className="w-5 h-5" />;
      case 'livros':
        return <BookOpen className="w-5 h-5" />;
    }
  };

  const getMapColor = (type: 'filmes' | 'musicas' | 'livros') => {
    switch (type) {
      case 'filmes':
        return 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700';
      case 'musicas':
        return 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700';
      case 'livros':
        return 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700';
    }
  };

  const getTypeText = () => {
    switch (selectedMapType) {
      case 'filmes': return 'Filmes por País';
      case 'musicas': return 'Músicas por País';
      case 'livros': return 'Livros por País';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      <AppHeader />
      
      <div className="container mx-auto p-6 space-y-6">
        {/* Map Type Selector */}
        <div className="flex justify-center space-x-4">
          {(['filmes', 'musicas', 'livros'] as const).map((type) => (
            <Button
              key={type}
              onClick={() => setSelectedMapType(type)}
              className={`flex items-center space-x-2 px-6 py-3 text-white font-medium rounded-lg transition-all duration-200 ${
                selectedMapType === type
                  ? `bg-gradient-to-r ${getMapColor(type)} shadow-lg`
                  : 'bg-white/20 hover:bg-white/30 border border-white/30'
              }`}
            >
              {getMapIcon(type)}
              <span className="capitalize">{type}</span>
            </Button>
          ))}
        </div>

        {/* World Map */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 shadow-lg">
          {/* Compact Info Section */}
          <div className="flex justify-between items-center mb-4 px-2">
            <Button
              onClick={() => setIsSidebarOpen(true)}
              size="sm"
              className="bg-blue-500/80 hover:bg-blue-600/80 text-white border border-blue-400/50 flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              <span>Ver Coleção ({data.length})</span>
            </Button>
            
            <div className="text-right">
              <h3 className="text-white font-medium text-lg">{getTypeText()}</h3>
              <p className="text-white/60 text-sm">Clique em um país para adicionar</p>
            </div>
          </div>

          {/* World Map - Takes most of the space */}
          <WorldMap 
            mapType={selectedMapType}
            onCountryClick={handleCountryClick}
            itemsByCountry={itemsByCountry}
          />
        </div>
      </div>

      {/* Sidebar */}
      <MovieSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        movies={data}
        onEdit={handleEdit}
        onDelete={handleDelete}
        mapType={selectedMapType}
      />

      {/* Item Form */}
      <ItemForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingItem(null);
          setSelectedCountry(null);
        }}
        onSubmit={handleFormSubmit}
        mapType={selectedMapType}
        selectedCountry={selectedCountry}
        editingItem={editingItem}
      />
    </div>
  );
};

export default Index;
