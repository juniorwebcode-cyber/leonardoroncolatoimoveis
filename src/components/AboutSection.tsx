import React from 'react';
import { BrokerConfig } from '../types';
import {
  ShieldCheck,
  MapPin,
  FileCheck2,
  Compass,
  KeyRound,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import { DEFAULT_BROKER_PHOTO, INSTAGRAM_PROFILE } from '../services/firebaseService';
import { SpotlightCard } from './SpotlightCard';
import { RevealBlock } from './MotionPrimitives';

interface AboutSectionProps {
  config: BrokerConfig;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ config }) => {
  const portraitSrc = config.brokerPhoto || DEFAULT_BROKER_PHOTO;
  const whatsappNumber = config.phone.replace(/\D/g, '');
  const contactUrl =
    config.whatsappConfirmed && whatsappNumber
      ? `https://wa.me/55${whatsappNumber}?text=Ol%C3%A1%20Leonardo%2C%20gostaria%20de%20conversar%20sobre%20im%C3%B3veis%20em%20Maring%C3%A1%20e%20regi%C3%A3o.`
      : `tel:+55${whatsappNumber}`;

  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Credenciamento Oficial',
      subtitle: config.creci,
      description:
        'Atuação regular, transparente e focada em segurança patrimonial em Maringá-PR e Sarandi.',
    },
    {
      icon: FileCheck2,
      title: 'Segurança Documental',
      subtitle: 'Análise Completa',
      description:
        'Verificação de matrículas, certidões, IPTU e contratos para você fechar negócio sem surpresas.',
    },
    {
      icon: Compass,
      title: 'Consultoria Estratégica',
      subtitle: 'Foco em Resultado',
      description:
        'Seleção criteriosa conforme seu perfil de moradia ou investimento, otimizando cada visita.',
    },
    {
      icon: KeyRound,
      title: 'Acompanhamento Total',
      subtitle: 'Da Visita às Chaves',
      description:
        'Suporte próximo em financiamento bancário, negociação direta e assinatura de escritura.',
    },
  ];

  return (
    <section
      id="sobre"
      className="py-24 lg:py-32 px-6 lg:px-12 bg-white border-t border-[#D5DFEB]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        {/* Left: Complete Natural-Proportion Portrait */}
        <RevealBlock className="lg:col-span-5 flex flex-col justify-center">
          <div className="lg:sticky lg:top-28 rounded-3xl overflow-hidden bg-[#0A1628] border border-[#D5DFEB] shadow-[0_28px_60px_-28px_rgba(10,22,40,0.3)]">
            <div className="aspect-[1274/1235] w-full bg-[#0A1628] overflow-hidden">
              <img
                src={portraitSrc}
                alt={`${config.name} - Corretor de Imóveis em Maringá-PR`}
                referrerPolicy="no-referrer"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="bg-[#0A1628] px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-white border-t border-white/10">
              <div>
                <div className="font-display text-lg font-bold leading-tight">
                  {config.name}
                </div>
                <div className="text-xs text-[#D8B46E] font-medium mt-0.5">
                  {config.creci} · {INSTAGRAM_PROFILE.handle}
                </div>
              </div>
              <span className="text-xs text-[#E2E8F0] inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D8B46E]" />
                <span>Maringá - PR</span>
              </span>
            </div>
          </div>
        </RevealBlock>

        {/* Right: Executive Bio, Metrics & 4 Pillars */}
        <RevealBlock delay={0.08} className="lg:col-span-7 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <div className="text-xs font-semibold tracking-[0.18em] text-[#1F4E8C] uppercase">
              Corretor de Imóveis · Maringá &amp; Região
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1628] leading-[1.08] [text-wrap:balance]">
              Transparência, estratégia e{' '}
              <span className="font-serif-accent italic font-semibold text-[#C49A52]">
                segurança real
              </span>
            </h2>
            <p className="text-base sm:text-[17px] text-[#475569] leading-relaxed max-w-[65ch]">
              {config.bio}
            </p>
          </div>

          {/* Clean Hairline Metrics Strip */}
          <div className="grid grid-cols-3 border-y border-[#E8EEF5] py-5 gap-4 tabular-nums">
            <div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A1628]">
                {INSTAGRAM_PROFILE.postsCount}+
              </div>
              <div className="text-xs text-[#64748B] mt-1">
                Publicações no Instagram
              </div>
            </div>
            <div className="border-l border-[#E8EEF5] pl-4">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#1F4E8C]">
                {config.creci}
              </div>
              <div className="text-xs text-[#64748B] mt-1">
                Registro CRECI-PR
              </div>
            </div>
            <div className="border-l border-[#E8EEF5] pl-4">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A1628]">
                Maringá
              </div>
              <div className="text-xs text-[#64748B] mt-1">
                e Sarandi - PR
              </div>
            </div>
          </div>

          {/* 4-Pillar Advisory Grid with Spotlight Sheen */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <SpotlightCard
                  key={pillar.title}
                  spotlightColor="rgba(31, 78, 140, 0.09)"
                  className="bg-[#F4F7FB] border border-[#D5DFEB] rounded-2xl p-5 space-y-2 hover:border-[#1F4E8C] transition-colors"
                >
                  <div className="relative z-10 flex items-center gap-2 text-[#1F4E8C] font-semibold text-xs">
                    <Icon className="w-4 h-4 shrink-0 text-[#C49A52]" />
                    <span>{pillar.title}</span>
                  </div>
                  <div className="relative z-10 font-display text-lg font-bold text-[#0A1628]">
                    {pillar.subtitle}
                  </div>
                  <p className="relative z-10 text-xs text-[#475569] leading-relaxed">
                    {pillar.description}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>

          {/* Actions & Optional Signature */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={contactUrl}
                target={config.whatsappConfirmed ? '_blank' : undefined}
                rel={config.whatsappConfirmed ? 'noopener noreferrer' : undefined}
                className="btn-fx inline-flex items-center gap-2.5 bg-[#0A1628] text-white px-7 py-3.5 rounded-full text-xs font-semibold hover:bg-[#1F4E8C] shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-[#D8B46E]" />
                <span>Agendar Conversa Direta</span>
              </a>

              <a
                href="#portfolio"
                className="btn-fx inline-flex items-center gap-1.5 border border-[#D5DFEB] bg-[#F4F7FB] px-6 py-3.5 rounded-full text-xs font-semibold text-[#0A1628] hover:border-[#1F4E8C] hover:text-[#1F4E8C]"
              >
                <span>Ver Imóveis Disponíveis</span>
                <ArrowUpRight className="w-4 h-4 text-[#C49A52]" />
              </a>
            </div>

            {config.signatureUrl && (
              <img
                src={config.signatureUrl}
                alt={`Assinatura ${config.name}`}
                decoding="async"
                className="h-12 object-contain"
              />
            )}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};
