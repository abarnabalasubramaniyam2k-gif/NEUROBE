import React, { useState } from 'react';
import { AuthUserAccount, UserRole, AuthScreenType } from '../../types';
import { LoginView } from './LoginView';
import { FirstLoginChangePasswordView } from './FirstLoginChangePasswordView';
import { ForgotPasswordView } from './ForgotPasswordView';

interface AuthModuleProps {
  onLoginSuccess: (user: AuthUserAccount, role: UserRole) => void;
  initialScreen?: AuthScreenType;
}

export const AuthModule: React.FC<AuthModuleProps> = ({
  onLoginSuccess,
  initialScreen = 'login',
}) => {
  const [screen, setScreen] = useState<AuthScreenType>(initialScreen);
  const [selectedUserForFirstLogin, setSelectedUserForFirstLogin] = useState<
    AuthUserAccount | undefined
  >(undefined);

  const handleNavigateToFirstLogin = (user: AuthUserAccount) => {
    setSelectedUserForFirstLogin(user);
    setScreen('first_login');
  };

  return (
    <div className="w-full">
      {screen === 'login' && (
        <LoginView
          onLoginSuccess={onLoginSuccess}
          onNavigateToForgotPassword={() => setScreen('forgot_password')}
          onNavigateToFirstLogin={handleNavigateToFirstLogin}
        />
      )}

      {screen === 'first_login' && (
        <FirstLoginChangePasswordView
          user={selectedUserForFirstLogin}
          onSuccess={onLoginSuccess}
          onBackToLogin={() => setScreen('login')}
        />
      )}

      {screen === 'forgot_password' && (
        <ForgotPasswordView onBackToLogin={() => setScreen('login')} />
      )}
    </div>
  );
};
