import React, { useMemo } from 'react';
import { Property } from '../types';
import { ArrowUpRight } from 'lucide-react';
import { GENERATED_PROPERTY_PHOTOS } from '../services/firebaseService';
import { SpotlightCard } from './SpotlightCard';
import { RevealBlock } from './MotionPrimitives';

interface RegionsSectionProps {
  properties: Property[];
  onSelectRegion: (city: string, query?: string) => void;
}

export const RegionsSection: React.FC<RegionsSectionProps> = ({
  properties,
  onSelectRegion,
}) => {
  const published = useMemo(
    () => properties.filter((p) => p.status === 'publicado'),
    [properties]
  );

  const regions = useMemo(() => {
    const maringaCount = published.filter(
      (p) => p.city.toLowerCase() === 'maringá'
    ).length;
    const sarandiCount = published.filter(
      (p) => p.city.toLowerCase() === 'sarandi'
    ).length;

    return [
      {
        title: 'Parque do Ingá & Zona 01',
        subtitle:
          'Apartamentos panorâmicos e endereços consolidados cercados pelas áreas verdes mais icônicas de Maringá.',
        image: GENERATED_PROPERTY_PHOTOS.terrace,
        count: published.filter((p) =>
          p.neighborhood.toLowerCase().includes('zona 01') ||
          p.neighborhood.toLowerCase().includes('ingá')
        ).length,
        city: 'Maringá',
        query: 'Zona 01',
      },
      {
        title: 'Condomínios Fechados · Maringá',
        subtitle:
          'Residências contemporâneas com segurança 24h, lazer estilo resort e excelente liquidez patrimonial.',
        image: GENERATED_PROPERTY_PHOTOS.exterior,
        count: maringaCount,
        city: 'Maringá',
        query: '',
      },
      {
        title: 'Sarandi & Eixo Metropolitano',
        subtitle:
          'Casas, sobrados e terrenos estratégicos com ótimas condições de financiamento e potencial de valorização.',
        image: GENERATED_PROPERTY_PHOTOS.pool,
        count: sarandiCount,
        city: 'Sarandi',
        query: '',
      },
    ];
  }, [published]);

  return (
    <section
      id="regioes"
      className="py-20 lg:py-28 px-6 lg:px-12 bg-[#F4F7FB] border-t border-[#D5DFEB]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D5DFEB] pb-8">
          <div className="space-y-2.5">
            <div className="text-xs font-semibold tracking-[0.18em] text-[#1F4E8C] uppercase">
              Maringá &amp; Região Metropolitana
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1628] [text-wrap:balance]">
              Explore por{' '}
              <span className="font-serif-accent italic font-semibold text-[#C49A52]">
                localização
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#475569] max-w-md leading-relaxed">
            Bairros planejados, condomínios fechados e eixos de crescimento escolhidos pela segurança, mobilidade e valorização constante.
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {regions.map((region) => (
            <SpotlightCard
              key={region.title}
              onClick={() => {
                onSelectRegion(region.city, region.query);
                const el = document.getElementById('portfolio');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              spotlightColor="rgba(196, 154, 82, 0.14)"
              className="group text-left bg-white border border-[#D5DFEB] hover:border-[#1F4E8C] rounded-2xl transition-colors overflow-hidden cursor-pointer flex flex-col shadow-[0_14px_34px_-26px_rgba(10,22,40,0.22)]"
            >
              <div className="relative z-10 aspect-[4/3] w-full overflow-hidden bg-[#0A1628]">
                <img
                  src={region.image}
                  alt={region.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white gap-2">
                  <span className="font-display text-xl font-bold leading-snug">
                    {region.title}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-[#D8B46E] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>

              <div className="relative z-10 p-6 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-sm text-[#475569] leading-relaxed">
                  {region.subtitle}
                </p>
                <div className="text-xs font-semibold text-[#1F4E8C] tabular-nums">
                  {region.count > 0
                    ? `${region.count} ${region.count === 1 ? 'imóvel disponível' : 'imóveis disponíveis'}`
                    : 'Atendimento e busca sob medida'}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
