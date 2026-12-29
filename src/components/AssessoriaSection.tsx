import React from 'react';
import { BrokerConfig } from '../types';
import { SpotlightCard } from './SpotlightCard';
import { RevealBlock } from './MotionPrimitives';

interface AssessoriaSectionProps {
  config: BrokerConfig;
}

export const AssessoriaSection: React.FC<AssessoriaSectionProps> = ({ config }) => {
  const steps = [
    {
      num: '01',
      title: 'Diagnóstico & Seleção Inteligente',
      desc: 'Entendemos sua necessidade de moradia ou investimento, orçamento e bairro ideal em Maringá ou Sarandi para apresentar apenas opções alinhadas.',
      span: 'lg:col-span-2',
      accent: true,
    },
    {
      num: '02',
      title: 'Visitas & Análise Técnica',
      desc: 'Roteiro objetivo com avaliação real de valor de mercado, IPTU, condomínio e potencial de valorização.',
      span: 'lg:col-span-1',
      accent: false,
    },
    {
      num: '03',
      title: 'Negociação & Segurança Jurídica',
      desc: 'Conferência documental completa, apoio com financiamento bancário e acompanhamento transparente até o registro.',
      span: 'lg:col-span-1',
      accent: false,
    },
    {
      num: '04',
      title: 'Entrega das Chaves & Pós-Venda',
      desc: 'Suporte contínuo na assinatura e entrega das chaves, garantindo tranquilidade total na sua nova conquista.',
      span: 'lg:col-span-2',
      accent: false,
    },
  ];

  return (
    <section
      id="assessoria"
      className="py-20 lg:py-28 px-6 lg:px-12 bg-[#F4F7FB] border-t border-[#D5DFEB]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-xs font-semibold tracking-[0.18em] text-[#1F4E8C] uppercase">
              Consultoria Imobiliária
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1628] leading-[1.1] [text-wrap:balance]">
              Uma jornada segura até a{' '}
              <span className="font-serif-accent italic font-semibold text-[#C49A52]">
                entrega das chaves
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#475569] max-w-sm leading-relaxed">
            Assessoria próxima com {config.name} ({config.creci}) em todas as etapas da compra, venda ou investimento em Maringá-PR.
          </p>
        </RevealBlock>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {steps.map((st) => (
            <SpotlightCard
              key={st.num}
              spotlightColor={
                st.accent ? 'rgba(216, 180, 110, 0.2)' : 'rgba(31, 78, 140, 0.1)'
              }
              className={`${st.span} rounded-3xl p-8 border transition-colors ${
                st.accent
                  ? 'bg-[#0A1628] text-white border-[#0A1628]'
                  : 'bg-white text-[#0A1628] border-[#D5DFEB] hover:border-[#1F4E8C]'
              }`}
            >
              <div className="relative z-10 flex flex-col justify-between h-full space-y-6">
                <div
                  className={`font-display text-4xl font-extrabold tabular-nums ${
                    st.accent ? 'text-[#D8B46E]' : 'text-[#1F4E8C]/75'
                  }`}
                >
                  {st.num}.
                </div>
                <div className="space-y-2.5 max-w-xl">
                  <h3
                    className={`font-display text-2xl font-bold ${
                      st.accent ? 'text-white' : 'text-[#0A1628]'
                    }`}
                  >
                    {st.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      st.accent ? 'text-[#CBD5E1]' : 'text-[#475569]'
                    }`}
                  >
                    {st.desc}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
