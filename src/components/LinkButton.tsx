import { LucideIcon, Check, Copy } from "lucide-react";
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
  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      
      // Reset após 2 segundos
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Erro ao copiar:', err);
    }
  };

  // Corrige href para emails sem mailto:
  const correctedHref = isEmail 
    ? `mailto:${href}?subject=Contato&body=Olá,%20tenho%20interesse%20em%20entrar%20em%20contato.`
    : href;

  return (
    <div className="relative flex items-center gap-2">
      <a
        href={correctedHref}
        target={isMailto ? "_self" : "_blank"}
        rel="noopener noreferrer"
        className={`
          btn-pill group/btn flex items-center justify-center gap-2 xs:gap-2.5 sm:gap-3
          w-full py-2.5 xs:py-3 sm:py-3.5 px-3 xs:px-4 sm:px-6 rounded-full
          text-foreground/90 font-light tracking-wide text-xs xs:text-sm sm:text-base
          ${className}
        `}
      >
        <Icon 
          className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5 icon-animated" 
          strokeWidth={1.5} 
        />
        <span>{label}</span>
      </a>
      
      {/* Botão de copiar email - só aparece para emails */}
      {isMailto && (
        <button
          onClick={handleCopyEmail}
          className={`
            absolute right-2 xs:right-3 p-1.5 xs:p-2 rounded-full
            transition-all duration-300 ease-out
            ${copied 
              ? 'bg-green-500/20 text-green-400 scale-110' 
              : 'bg-foreground/5 text-foreground/50 hover:bg-foreground/10 hover:text-foreground/80 hover:scale-105'
            }
          `}
          title={copied ? "Copiado!" : "Copiar e-mail"}
          aria-label={copied ? "E-mail copiado" : "Copiar e-mail para área de transferência"}
        >
          {copied ? (
            <Check className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4" strokeWidth={2} />
          ) : (
            <Copy className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4" strokeWidth={1.5} />
          )}
        </button>
      )}
      
      {/* Feedback visual "Copiado!" */}
      {copied && (
        <span className="absolute -top-6 right-0 text-[10px] xs:text-xs text-green-400 animate-fade-in bg-background/80 px-2 py-0.5 rounded-full">
          Copiado!
        </span>
      )}
    </div>
  );
};

export default LinkButton;
