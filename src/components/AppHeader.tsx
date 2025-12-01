import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useProfile } from '@/hooks/useProfile';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { LogOut, User } from 'lucide-react';

const AppHeader: React.FC = () => {
  const { signOut } = useAuth();
  const { profile, loading } = useProfile();

  const handleSignOut = async () => {
    await signOut();
  };

  const getUserInitials = (username: string) => {
    return username.slice(0, 2).toUpperCase();
  };

  return (
    <header className="bg-white/10 backdrop-blur-lg border-b border-white/20 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img 
            src="/images/logo.png" 
            alt="CultAtlas Logo" 
            className="h-20 w-auto"
          />
        </div>
        
        <div className="flex items-center space-x-4">
          {loading ? (
            <div className="text-white/70">Carregando...</div>
          ) : profile ? (
            <div className="flex items-center space-x-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-blue-600 text-white text-sm">
                  {getUserInitials(profile.username)}
                </AvatarFallback>
              </Avatar>
              <span className="text-white font-medium">{profile.username}</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2 text-white/70">
              <User className="w-4 h-4" />
              <span>Usuário</span>
            </div>
          )}
          
          <Button
            onClick={handleSignOut}
            variant="outline"
            size="sm"
            className="bg-white/20 border-white/30 text-white hover:bg-white/30"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sair
          </Button>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
