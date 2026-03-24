import React from 'react';

const FBLogo = ({ variant = 'light' }) => {
  // Config cores com base na variação (Header verde vs Footer branco)
  const isLight = variant === 'light';
  const textColor = isLight ? 'text-white' : 'text-[var(--color-ink)]';
  const brasilColor = isLight ? 'text-[#88e72c]' : 'text-[var(--color-sage)]';
  const sloganColor = isLight ? 'text-white/60' : 'text-[var(--color-ink)]/50';

  return (
    <div className="flex items-center gap-3 group select-none">
      {/* Container das Letras Grandes (F e B) */}
      <div className="flex relative">
        {/* Letra F */}
        <div className="relative flex items-center justify-center">
          <span className={`font-heading text-6xl leading-none ${textColor} tracking-tight drop-shadow-lg`}>F</span>
        </div>

        {/* Letra B */}
        <div className="relative flex items-center justify-center -ml-1">
          <span className={`font-heading text-6xl leading-none ${textColor} tracking-tight drop-shadow-lg`}>B</span>
        </div>
      </div>

      {/* Nome Estilizado (FORÇA Brasil) */}
      <div className="flex flex-col justify-center -space-y-1">
        <span className={`font-heading text-xl lg:text-2xl ${textColor} tracking-[0.15em] leading-none drop-shadow-md`}>
          FORÇA
        </span>
        <span className={`font-script text-xl lg:text-3xl ${brasilColor} leading-none -rotate-2 ml-1 drop-shadow-sm`}>
          Brasil
        </span>
      </div>

      {/* Linha Decorativa e Slogan */}
      <div className={`hidden lg:block w-px h-8 ${isLight ? 'bg-white/20' : 'bg-[var(--color-ink)]/20'} ml-2`} />
      <div className={`hidden lg:flex flex-col justify-center text-[7px] font-black uppercase tracking-[0.3em] ${sloganColor} leading-none ml-2`}>
        <span>ESPORTE E</span>
        <span>AVENTURA</span>
      </div>
    </div>
  );
};

export default FBLogo;
