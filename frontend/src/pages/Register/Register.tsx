import { Link } from "react-router-dom"
import { Typography } from "@/components/Typography"
import { Logo } from "@/components/Logo"
import { Input } from "@/components/Input"
import { Button } from "@/components/Button"
import { useRegister } from "./useRegister"

export function Register() {
  const { formData, errors, isLoading, handleChange, handleSubmit } = useRegister()

  return (
    <div className="font-sans min-h-screen flex bg-[var(--color-background-secondary)]">
  
      <section className="hidden md:flex flex-col items-center justify-around w-1/2 p-8 !m-2">
        <Logo alt="logo registro" src="/assets/logo/logo.png" height={400} width={400}/>

        <Typography type="h1" className="text-3xl text-[var(--color-primary)]">
          Bem-vindo(a) à Growdev!
        </Typography>
        
        <div className="text-justify">
          <Typography type="p">
            Um chat inteligente para responder,
            criar e ajudar você em tempo real.
          </Typography>
          <Typography type="p">
            Crie sua conta e comece a conversar
            com a IA.
          </Typography>
        </div>
        <Typography type="p">
          Faça seu cadastro e comece agora sua jornada.
        </Typography>
      </section>

      <main className="w-full md:w-1/2 flex flex-col items-center justify-center gap-12 bg-[var(--color-background)] p-8">
        <Logo alt="logo registro do formulario" src="/assets/logo/growdev-logo.webp" height={200} width={200}/>
        
        <div className="w-full max-w-sm">
          <Typography type="h1" className="text-3xl font-semibold text-[var(--color-text-primary)] mb-2 text-center">
           A aventura começa aqui.
          </Typography>
          <Typography type="p" className="text-2xl text-[var(--color-text-secondary)] mb-6 text-center">
            Crie sua conta.
          </Typography>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
            <Input
              label="Nome"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Digite seu nome completo"
              error={errors.name}
              required
            />

            <Input
              label="E-mail"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Digite seu e-mail"
              error={errors.email}
              required
            />

            <Input
              label="Senha"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Digite sua senha"
              error={errors.password}
              required
              showPasswordToggle
            />

            <Input
              label="Confirmar Senha"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirme sua senha"
              error={errors.confirmPassword}
              required
              showPasswordToggle
            />

            <Button type="submit" variant="primary" className="mt-2" disabled={isLoading}>
              {isLoading ? 'CADASTRANDO...' : 'CADASTRAR'}
            </Button>

            <div className="mt-6 text-center">
              <Typography type="p" className="text-[var(--color-text-secondary)]">
                Já tem uma conta?{' '}
                <Link 
                  to="/" 
                  className="text-[var(--color-primary)] hover:underline font-medium"
                >
                  Faça login
                </Link>
              </Typography>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

