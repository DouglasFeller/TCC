import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { validatePassword } from '@/utils/passwordValidation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FormField, FormItem, FormLabel, FormControl, FormMessage, Form } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

interface AuthFormData {
  email: string;
  password: string;
  username?: string;
}

interface ForgotPasswordData {
  email: string;
}

const Auth = () => {
  const { signIn, signUp, resetPassword, loading } = useAuth();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('login');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'reset') {
      setActiveTab('login');
    }
  }, [searchParams]);

  const loginForm = useForm<AuthFormData>({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const signupForm = useForm<AuthFormData>({
    defaultValues: {
      email: '',
      password: '',
      username: '',
    },
  });

  const forgotPasswordForm = useForm<ForgotPasswordData>({
    defaultValues: {
      email: '',
    },
  });

  const handleLogin = async (data: AuthFormData) => {
    try {
      await signIn(data.email, data.password);
    } catch (error) {
      // Error handling is done in the auth context
    }
  };

  const handleSignup = async (data: AuthFormData) => {
    if (!data.username) {
      signupForm.setError('username', { message: 'Nome de usuário é obrigatório' });
      return;
    }

    const passwordValidation = validatePassword(data.password);
    if (!passwordValidation.isValid) {
      signupForm.setError('password', { message: passwordValidation.errors[0] });
      return;
    }

    try {
      await signUp(data.email, data.password, data.username);
    } catch (error) {
      // Error handling is done in the auth context
    }
  };

  const handleForgotPassword = async (data: ForgotPasswordData) => {
    try {
      await resetPassword(data.email);
      setShowForgotPassword(false);
      forgotPasswordForm.reset();
    } catch (error) {
      // Error handling is done in the auth context
    }
  };

  if (showForgotPassword) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardHeader>
              <div className="flex items-center space-x-2 mb-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowForgotPassword(false)}
                  className="text-white hover:bg-white/20 p-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                </Button>
                <CardTitle className="text-white">Recuperar Senha</CardTitle>
              </div>
              <CardDescription className="text-blue-200">
                Digite seu email para receber um link de recuperação de senha
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...forgotPasswordForm}>
                <form onSubmit={forgotPasswordForm.handleSubmit(handleForgotPassword)} className="space-y-4">
                  <FormField
                    control={forgotPasswordForm.control}
                    name="email"
                    rules={{
                      required: 'Email é obrigatório',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Email inválido'
                      }
                    }}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Email</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="seu@email.com"
                            type="email"
                            className="bg-white/20 border-white/30 text-white placeholder:text-gray-300"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
                    disabled={loading}
                  >
                    {loading ? 'Enviando...' : 'Enviar link de recuperação'}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <img 
              src="/images/logo.png" 
              alt="CultAtlas" 
              className="h-32 w-auto"
            />
          </div>
          <p className="text-blue-200">Acompanhe filmes, músicas e livros do mundo todo</p>
        </div>

        {/* Auth Card */}
        <Card className="bg-white/10 backdrop-blur-lg border-white/20">
          <CardHeader>
            <CardTitle className="text-white text-center">
              {activeTab === 'login' ? 'Entrar na sua conta' : 'Criar nova conta'}
            </CardTitle>
            <CardDescription className="text-blue-200 text-center">
              {activeTab === 'login' 
                ? 'Entre para acessar seus mapas culturais' 
                : 'Crie uma conta para começar sua jornada cultural'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 bg-white/20 text-white">
                <TabsTrigger value="login" className="data-[state=active]:bg-blue-600">
                  Entrar
                </TabsTrigger>
                <TabsTrigger value="signup" className="data-[state=active]:bg-green-600">
                  Criar conta
                </TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <Form {...loginForm}>
                  <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4">
                    <FormField
                      control={loginForm.control}
                      name="email"
                      rules={{
                        required: 'Email é obrigatório',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Email inválido'
                        }
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Email</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="seu@email.com"
                              type="email"
                              className="bg-white/20 border-white/30 text-white placeholder:text-gray-300"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={loginForm.control}
                      name="password"
                      rules={{
                        required: 'Senha é obrigatória',
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Senha</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input
                                placeholder="Sua senha"
                                type={showPassword ? "text" : "password"}
                                className="bg-white/20 border-white/30 text-white placeholder:text-gray-300 pr-10"
                                {...field}
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                onClick={() => setShowPassword(!showPassword)}
                              >
                                {showPassword ? (
                                  <EyeOff className="h-4 w-4 text-gray-300" />
                                ) : (
                                  <Eye className="h-4 w-4 text-gray-300" />
                                )}
                              </Button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="text-center">
                      <Button
                        type="button"
                        variant="link"
                        onClick={() => setShowForgotPassword(true)}
                        className="text-blue-300 hover:text-blue-200 text-sm"
                      >
                        Esqueceu sua senha?
                      </Button>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                      disabled={loading}
                    >
                      {loading ? 'Entrando...' : 'Entrar'}
                    </Button>
                  </form>
                </Form>
              </TabsContent>

              <TabsContent value="signup">
                <Form {...signupForm}>
                  <form onSubmit={signupForm.handleSubmit(handleSignup)} className="space-y-4">
                    <FormField
                      control={signupForm.control}
                      name="username"
                      rules={{
                        required: 'Nome de usuário é obrigatório',
                        minLength: {
                          value: 3,
                          message: 'Nome de usuário deve ter pelo menos 3 caracteres'
                        },
                        pattern: {
                          value: /^[a-zA-Z0-9_]+$/,
                          message: 'Nome de usuário deve conter apenas letras, números e underscore'
                        }
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Nome de usuário</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="seu_usuario"
                              className="bg-white/20 border-white/30 text-white placeholder:text-gray-300"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={signupForm.control}
                      name="email"
                      rules={{
                        required: 'Email é obrigatório',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Email inválido'
                        }
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Email</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="seu@email.com"
                              type="email"
                              className="bg-white/20 border-white/30 text-white placeholder:text-gray-300"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={signupForm.control}
                      name="password"
                      rules={{
                        required: 'Senha é obrigatória',
                        validate: (value) => {
                          const validation = validatePassword(value);
                          return validation.isValid || validation.errors[0];
                        }
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Senha</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input
                                placeholder="Crie uma senha forte"
                                type={showSignupPassword ? "text" : "password"}
                                className="bg-white/20 border-white/30 text-white placeholder:text-gray-300 pr-10"
                                {...field}
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                onClick={() => setShowSignupPassword(!showSignupPassword)}
                              >
                                {showSignupPassword ? (
                                  <EyeOff className="h-4 w-4 text-gray-300" />
                                ) : (
                                  <Eye className="h-4 w-4 text-gray-300" />
                                )}
                              </Button>
                            </div>
                          </FormControl>
                          <FormMessage />
                          <p className="text-xs text-blue-200 mt-1">
                            Mínimo 8 caracteres, com maiúscula, número e caractere especial
                          </p>
                        </FormItem>
                      )}
                    />
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                      disabled={loading}
                    >
                      {loading ? 'Criando conta...' : 'Criar conta'}
                    </Button>
                  </form>
                </Form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
