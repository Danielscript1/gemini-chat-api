import { useNavigate } from 'react-router-dom';
import { authService } from '@/services/auth.service';

export function useAvatar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
    navigate('/');
  };

  const user = authService.getUser();

  return {
    handleLogout,
    userName: user?.name || 'Usuário',
  };
}

