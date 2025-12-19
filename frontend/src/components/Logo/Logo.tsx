import { useLocation, useNavigate } from "react-router-dom";
import { LOGO_CONFIG } from "./Logo.const";
import type { LogoProps } from "./Logo.types";
import { FaArrowLeft } from "react-icons/fa6";

export function Logo({
  alt = LOGO_CONFIG.defaultAlt,
  src = LOGO_CONFIG.defaultSrc,
  height = LOGO_CONFIG.defaultHeight,
  width = LOGO_CONFIG.defaultWidth,
}: LogoProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const isChatPage = location.pathname.startsWith('/chat/');

  if (isChatPage) {
    return (
      <button
        onClick={() => navigate('/conversas')}
        className="cursor-pointer flex items-center gap-2 text-[var(--color-text-primary)] hover:text-[var(--color-primary)] transition-colors"
      >
       <FaArrowLeft />
        <span>Voltar</span>
      </button>
    );
  }

  return (
    <img 
      alt={alt}
      src={src}
      height={height}
      width={width}
    />
  );
}