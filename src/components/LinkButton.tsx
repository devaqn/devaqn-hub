import { LucideIcon, Check } from "lucide-react";
import { useState } from "react";

interface LinkButtonProps {
  href: string;
  icon: LucideIcon;
  label: string;
  className?: string;
}

const LinkButton = ({ href, icon: Icon, label, className = "" }: LinkButtonProps) => {
  const [copied, setCopied] = useState(false);
  
  // Detecta se é um link de email
  const isEmail = href.includes('@') && !href.startsWith('mailto:');
  const emailAddress = isEmail ? href : href.replace('mailto:', '');
  const isMailto = href.startsWith('mailto:') || isEmail;
  
  // Função para copiar email para clipboard
  const handleClick = async (e: React.MouseEvent) => {
    if (isMailto) {
      e.preventDefault();
      
      try {
        await navigator.clipboard.writeText(emailAddress);
        setCopied(true);
        
        // Reset após 2 segundos
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Erro ao copiar:', err);
      }
    }
  };

  return (
    <div className="relative">
      <a
        href={isMailto ? "#" : href}
        onClick={handleClick}
        target={isMailto ? "_self" : "_blank"}
        rel="noopener noreferrer"
        className={`
          btn-pill group/btn flex items-center justify-center gap-2 xs:gap-2.5 sm:gap-3
          w-full py-2.5 xs:py-3 sm:py-3.5 px-3 xs:px-4 sm:px-6 rounded-full
          text-foreground/90 font-light tracking-wide text-xs xs:text-sm sm:text-base
          ${copied ? 'ring-2 ring-green-500/50' : ''}
          ${className}
        `}
      >
        {copied ? (
          <Check 
            className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5 text-green-400" 
            strokeWidth={2} 
          />
        ) : (
          <Icon 
            className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5 icon-animated" 
            strokeWidth={1.5} 
          />
        )}
        <span>{copied ? "Copiado!" : label}</span>
      </a>
    </div>
  );
};

export default LinkButton;
