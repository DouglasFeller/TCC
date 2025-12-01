
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

export interface MovieData {
  id: string;
  country_code: string;
  country_name: string;
  title: string;
  rating: number;
  notes: string | null;
  color: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export interface MusicData {
  id: string;
  country_code: string;
  country_name: string;
  title: string;
  artist: string | null;
  rating: number;
  notes: string | null;
  color: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export interface BookData {
  id: string;
  country_code: string;
  country_name: string;
  title: string;
  author: string | null;
  rating: number;
  notes: string | null;
  color: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export const useSupabaseData = (mapType: 'filmes' | 'musicas' | 'livros') => {
  const [data, setData] = useState<MovieData[] | MusicData[] | BookData[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { user } = useAuth();

  const tableName = mapType === 'filmes' ? 'movies' : mapType === 'musicas' ? 'music' : 'books';

  const fetchData = async () => {
    if (!user) {
      setData([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data: fetchedData, error } = await supabase
        .from(tableName)
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setData(fetchedData || []);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast({
        title: 'Erro ao carregar dados',
        description: 'Não foi possível carregar os dados do banco.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };
  

  const addItem = async (itemData: any) => {
    if (!user) {
      toast({
        title: 'Erro de autenticação',
        description: 'Você precisa estar logado para adicionar itens.',
        variant: 'destructive',
      });
      return;
    }

    try {
      const { data: newItem, error } = await supabase
        .from(tableName)
        .insert([{ ...itemData, user_id: user.id }])
        .select()
        .single();

      if (error) throw error;
      
      setData(prev => [newItem, ...prev]);
      toast({
        title: 'Item adicionado!',
        description: `${mapType === 'filmes' ? 'Filme' : mapType === 'musicas' ? 'Música' : 'Livro'} adicionado com sucesso.`,
      });
      return newItem;
    } catch (error) {
      console.error('Error adding item:', error);
      toast({
        title: 'Erro ao adicionar',
        description: 'Não foi possível adicionar o item.',
        variant: 'destructive',
      });
      throw error;
    }
  };

  const updateItem = async (id: string, updates: any) => {
    if (!user) {
      toast({
        title: 'Erro de autenticação',
        description: 'Você precisa estar logado para atualizar itens.',
        variant: 'destructive',
      });
      return;
    }

    try {
      const { data: updatedItem, error } = await supabase
        .from(tableName)
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) throw error;
      
      setData(prev => prev.map(item => item.id === id ? updatedItem : item));
      toast({
        title: 'Item atualizado!',
        description: `${mapType === 'filmes' ? 'Filme' : mapType === 'musicas' ? 'Música' : 'Livro'} atualizado com sucesso.`,
      });
      return updatedItem;
    } catch (error) {
      console.error('Error updating item:', error);
      toast({
        title: 'Erro ao atualizar',
        description: 'Não foi possível atualizar o item.',
        variant: 'destructive',
      });
      throw error;
    }
  };

  const deleteItem = async (id: string) => {
    if (!user) {
      toast({
        title: 'Erro de autenticação',
        description: 'Você precisa estar logado para remover itens.',
        variant: 'destructive',
      });
      return;
    }

    try {
      const { error } = await supabase
        .from(tableName)
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) throw error;
      
      setData(prev => prev.filter(item => item.id !== id));
      toast({
        title: 'Item removido!',
        description: `${mapType === 'filmes' ? 'Filme' : mapType === 'musicas' ? 'Música' : 'Livro'} removido com sucesso.`,
      });
    } catch (error) {
      console.error('Error deleting item:', error);
      toast({
        title: 'Erro ao remover',
        description: 'Não foi possível remover o item.',
        variant: 'destructive',
      });
      throw error;
    }
  };

  useEffect(() => {
    fetchData();
  }, [mapType, user]);

  return {
    data,
    loading,
    addItem,
    updateItem,
    deleteItem,
    refetch: fetchData,
  };
};
