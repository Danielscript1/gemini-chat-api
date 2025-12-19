import { Button } from "@/components/Button";
import { Typography } from "@/components/Typography";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function NotFound() {
    const navigate = useNavigate();

    useEffect(()=>{
        document.title = 'pagina nao encontrada'
    },[])

    return(
        <div className="h-full flex items-center justify-around ">
            <section className="flex flex-col gap-2.5 !p-4">
                <Typography type="h1">Página não encontrada :(</Typography>
                <Typography>A página que você estava tentando achar neste endereço não pode ser encontrada.</Typography>
                <Button onClick={()=>navigate(-1)}>Voltar</Button>
            </section>
            <img height={600} width={600} className="hidden md:block" src="/assets/notfound/404-error.webp"/>
        </div>
    )
}