import { authService } from '@/services/auth.service';

export function useChatHeader() {
  const user = authService.getUser();
  const userName = user?.name || 'Usuário';

  return {
    userName,
  };
}

