import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerSchema, type RegisterFormData } from '@/schemas/register.schema';
import { authService } from '@/services/auth.service';
import { toast } from 'react-toast';

export function useRegister() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<RegisterFormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    document.title = 'Registro';
  }, [navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const newFormData = { ...prev, [name]: value };
      
      if (name === 'password' || name === 'confirmPassword') {
        if (newFormData.password && newFormData.confirmPassword) {
          if (newFormData.password !== newFormData.confirmPassword) {
            setErrors((prev) => ({ ...prev, confirmPassword: 'As senhas não coincidem' }));
          } else {
            setErrors((prev) => ({ ...prev, confirmPassword: '' }));
          }
        }
      }
      
      return newFormData;
    });
    
    if (errors[name] && name !== 'confirmPassword') {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setErrors({ confirmPassword: 'As senhas não coincidem' });
      return;
    }

    const result = registerSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          fieldErrors[issue.path[0].toString()] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    try {
      const { name, email, password } = result.data;
      await authService.register({ name, email, password });
      
      toast.success('Conta criada com sucesso!');
      navigate('/conversas');
    } catch (error: any) {
      const status = error?.response?.status;
      const errorMessage = 
        error?.response?.data?.message || 
        error?.response?.data?.error || 
        'Erro ao cadastrar. Tente novamente.';
      const errorField = error?.response?.data?.field || 'email';

      if (status === 409) {
        toast.error("Oops! Não foi possível concluir o cadastro. Verifique os dados informados ou faça login.");
      }

      setErrors({ [errorField]: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    formData,
    errors,
    isLoading,
    handleChange,
    handleSubmit,
  };
}

