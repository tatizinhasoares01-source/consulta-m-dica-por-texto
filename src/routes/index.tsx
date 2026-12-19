import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, CheckCheck, Clock3, FileCheck2, Heart, MessageCircle, MessageSquareText, Pause, Play, ShieldCheck, Smartphone, Sparkles, Stethoscope, UserRoundCheck } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { getCheckoutUrl } from '@/lib/offers';
import hero from '@/assets/consulta-home.asset.json';
import p1 from '@/assets/person-1.asset.json';
import p2 from '@/assets/person-2.asset.json';
import p3 from '@/assets/person-3.asset.json';
import p4 from '@/assets/person-4.asset.json';
import p5 from '@/assets/person-5.asset.json';
import p6 from '@/assets/person-6.asset.json';

const title = 'TextoSaúde | Consulta online por texto, com mais tranquilidade';
const description = 'Está passando mal no fim de ano? Conheça o acesso à telemedicina por texto por R$ 9,90. Consulta médica adicional de R$ 35,00. Atestado somente se clinicamente necessário.';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Index,
});
const benefits = [
  { icon: Clock3, title: 'Menos deslocamento. Mais cuidado.', text: 'Evite perder tempo indo e voltando. Comece de onde você estiver.' },
  { icon: MessageSquareText, title: 'Atendimento por texto', text: 'Descreva seus sintomas com calma, pelo celular, sem precisar de uma chamada de vídeo.' },
  { icon: Stethoscope, title: 'Seu caso, avaliado por um médico', text: 'Uma avaliação profissional para entender o que você está sentindo.' },
  { icon: FileCheck2, title: 'Atestado, se for necessário', text: 'O médico pode emitir atestado digital somente se houver necessidade clínica.' },
  { icon: Heart, title: 'Mais tranquilidade no fim do ano', text: 'Dê atenção à sua saúde e entenda os próximos passos para cuidar de você.' },
  { icon: Smartphone, title: 'Um caminho simples e direto', text: 'Acesse o fluxo de telemedicina e saiba como solicitar seu atendimento.' },
];
const reviews = [
  { name: 'Mariana S.', city: 'São Paulo, SP', image: p1.url, text: 'Poder descrever os sintomas por texto é uma praticidade, principalmente quando a gente não está se sentindo bem.' },
  { name: 'Rafael M.', city: 'Curitiba, PR', image: p2.url, text: 'Um caminho mais simples para buscar orientação médica, sem precisar sair de casa logo de início.' },
  { name: 'Camila R.', city: 'Belo Horizonte, MG', image: p3.url, text: 'No fim do ano, ter uma opção de consulta por texto ajuda a cuidar da saúde com mais tranquilidade.' },
  { name: 'Lucas P.', city: 'Salvador, BA', image: p4.url, text: 'Gostei de entender cada etapa e saber que a avaliação e as orientações dependem do médico.' },
  { name: 'Juliana A.', city: 'Recife, PE', image: p5.url, text: 'Informar o que estou sentindo pelo celular torna a busca por atendimento mais prática.' },
  { name: 'André F.', city: 'Porto Alegre, RS', image: p6.url, text: 'Saber a diferença entre o acesso e o valor da consulta deixa tudo mais claro desde o começo.' },
];
const faqs = [
  ['O que estou comprando por R$ 9,90?', 'Você compra o acesso ao contato/fluxo de telemedicina e às orientações para iniciar o atendimento por texto. Esse valor não inclui a consulta médica.'],
  ['Quanto custa a consulta com o médico?', 'A consulta/avaliação médica tem custo adicional de R$ 35,00 quando você solicita atendimento pelo fluxo. O acesso de R$ 9,90 é cobrado separadamente.'],
  ['Como funciona a consulta online por texto?', 'Após acessar o fluxo, você solicita atendimento e informa seus sintomas por texto. O médico avalia seu quadro e orienta os próximos passos, podendo indicar atendimento presencial quando necessário.'],
  ['Vou receber um atestado digital?', 'Não há garantia de atestado. Ele pode ser emitido somente quando houver necessidade clínica, conforme a avaliação do médico e o atendimento realizado.'],
  ['Meu empregador é obrigado a aceitar o atestado?', 'A aceitação depende da validação do empregador, das regras aplicáveis e das políticas internas. Não prometemos aceitação automática.'],
  ['Posso usar em uma emergência?', 'Não. Se você tiver sintomas graves, como dor no peito, falta de ar intensa ou perda de consciência, procure atendimento de emergência presencial ou ligue 192. Não espere por uma consulta por texto.'],
];
function Index() {
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(true);
  const [exitOpen, setExitOpen] = useState(false);
  const exitShown = useRef(false);
  useEffect(() => {
    setReady(true);
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPaused(media.matches);
    const change = () => setPaused(media.matches);
    media.addEventListener('change', change);
    const leave = (event: MouseEvent) => { if (event.clientY <= 0 && !event.relatedTarget && !exitShown.current) { exitShown.current = true; setExitOpen(true); } };
    document.addEventListener('mouseout', leave);
    return () => { document.removeEventListener('mouseout', leave); media.removeEventListener('change', change); };
  }, []);
  function buy(discount = false) { setExitOpen(false); window.location.assign(getCheckoutUrl(discount)); }
  function CTA({ text = 'Quero o Acesso por R$ 9,90', className = '' }: { text?: string; className?: string }) { return <button className={`cta ${className}`} onClick={() => buy()}>{text}<ArrowRight size={18} /></button>; }
  return <>
    <div className="announcement"><ShieldCheck size={14} /> Sua saúde merece atenção, inclusive no fim do ano.</div>
    <header className="site-header"><div className="container header-inner"><nav aria-label="Navegação principal"><a href="#como-funciona">Como funciona</a><a href="#o-que-recebe">O que você recebe</a><a href="#duvidas">Dúvidas</a></nav><CTA text="Liberar meu acesso" className="header-cta" /></div></header>
    <main>
      <section className="hero container" id="inicio"><div className="hero-copy"><span className="eyebrow pill"><span className="status-dot" /> CUIDADO DE VERDADE, ONDE VOCÊ ESTIVER</span><h1>Está passando mal e precisa trabalhar na virada? <span>Realize sua consulta online por <em>TEXTO</em></span></h1><p className="hero-description">Não deixe sua saúde para depois. Com o acesso à telemedicina por texto, você descreve seus sintomas e passa por uma avaliação médica online, com mais praticidade e tranquilidade.</p><div className="hero-checks"><span><Check size={16} /> Consulta online por texto</span><span><Check size={16} /> Avaliação médica do seu caso</span><span><Check size={16} /> Atestado digital somente se necessário</span></div><div className="hero-actions"><CTA /><a className="text-link" href="#como-funciona">Ver como funciona <ArrowRight size={16} /></a></div><p className="price-note">R$ 9,90 pelo acesso. Consulta médica: R$ 35,00 adicionais.</p><div className="hero-assurance"><ShieldCheck size={19} /><span>O atestado não é automático. Depende da avaliação médica<br className="desktop-break" /> e da necessidade clínica do seu quadro.</span></div></div><div className="hero-visual"><img className="hero-photo" src={hero.url} alt="Mulher em casa usando o celular para buscar atendimento por texto" fetchPriority="high" /><div className="photo-tag"><span className="tag-icon"><MessageSquareText size={19} /></span><div><strong>Você escreve. O médico avalia.</strong><span>Mais cuidado, menos complicação.</span></div></div><div className="chat-card"><div className="chat-heading"><span className="chat-avatar"><Stethoscope size={18} /></span><div><strong>Consulta por texto</strong><span>Exemplo de atendimento</span></div><span className="status-dot" /></div><div className="chat-message">Olá! Conte o que você está sentindo para começarmos a avaliação.</div><div className="chat-answer">Estou me sentindo mal e gostaria de orientação médica. <CheckCheck size={14} /></div><div className="chat-foot"><ShieldCheck size={12} /> Cada caso recebe uma avaliação individual.</div></div><span className="visual-caption">Imagem ilustrativa • cuidado que cabe na sua rotina</span></div></section>
      <div className="trust-strip"><div className="container"><span><MessageSquareText /> 100% por texto</span><span><UserRoundCheck /> Avaliação médica</span><span><Smartphone /> Acesso pelo celular</span><span><FileCheck2 /> Atestado se necessário</span></div></div>
      <section className="section container" id="beneficios"><div className="section-heading"><span className="eyebrow">MAIS PRATICIDADE PARA SE CUIDAR</span><h2>Quando você não está bem,<br />o cuidado não precisa ser complicado.</h2><p>Um primeiro passo simples para buscar orientação médica, mesmo na correria do fim do ano.</p></div><div className="benefits-grid">{benefits.map(({ icon: Icon, title, text }) => <article className="benefit" key={title}><span className="icon-box"><Icon size={23} strokeWidth={1.6} /></span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className="steps-section section" id="como-funciona"><div className="container"><div className="section-heading"><span className="eyebrow">DO ACESSO À AVALIAÇÃO</span><h2>Você começa com seus sintomas.<br />O médico cuida da avaliação.</h2><p>Entenda o caminho, sem letras miúdas e sem promessas automáticas.</p></div><div className="steps-grid">{[
        ['Compre seu acesso', 'Por R$ 9,90, você libera o contato/fluxo de telemedicina.'],
        ['Entre no fluxo de atendimento', 'Receba o caminho e as orientações para solicitar sua consulta.'],
        ['Conte seus sintomas por texto', 'Solicite a consulta online e descreva como você está se sentindo.'],
        ['Passe pela avaliação médica', 'Consulta adicional de R$ 35,00. O médico avalia e pode emitir atestado digital se clinicamente necessário.'],
      ].map(([heading, text], i) => <article className="step" key={heading}><div className="step-top"><span>0{i + 1}</span><ArrowRight size={20} /></div><h3>{heading}</h3><p>{text}</p></article>)}</div><p className="center-note"><ShieldCheck size={15} /> O atestado e sua formalização dependem da avaliação médica e do atendimento realizado.</p></div></section>
      <section className="reviews-section section"><div className="container reviews-heading"><div><span className="eyebrow">PRATICIDADE QUE FAZ DIFERENÇA</span><h2>Mais tranquilidade para<br />buscar o cuidado que você precisa.</h2><p>Exemplos ilustrativos de experiências com atendimento por texto.</p></div>{ready && <button className="carousel-toggle" onClick={() => setPaused(!paused)} aria-label={paused ? 'Reproduzir depoimentos' : 'Pausar depoimentos'}>{paused ? <Play size={16} /> : <Pause size={16} />}{paused ? 'Reproduzir' : 'Pausar'}</button>}</div><div className="marquee" role="region" aria-label="Depoimentos ilustrativos"><div className={`marquee-track ${paused ? 'is-paused' : ''}`}>{[0, 1].map(copy => <div className="review-group" key={copy} aria-hidden={copy === 1}>{reviews.map(review => <article className="review-card" key={review.name}><MessageCircle className="quote-icon" size={25} /><p>“{review.text}”</p><div className="review-author"><img src={review.image} alt="Retrato ilustrativo" loading="lazy" /><div><strong>{review.name}</strong><span>{review.city}</span></div><span className="review-label">Exemplo</span></div></article>)}</div>)}</div></div><p className="reviews-disclaimer">Nomes, imagens e relatos fictícios, apresentados apenas para ilustrar o uso. Não representam depoimentos verificados.</p></section>
      <section className="offer-section container" id="oferta"><div className="offer-copy"><span className="eyebrow">UM PRIMEIRO PASSO PARA SE CUIDAR</span><h2>Sua saúde não precisa<br />esperar o ano virar.</h2><p>Com o seu acesso, você libera o contato/fluxo de telemedicina por texto para iniciar sua avaliação médica online.</p><ul className="offer-list"><li><Check /> Acesso ao contato/fluxo de telemedicina</li><li><Check /> Orientação para consulta online por texto</li><li><Check /> Avaliação médica, com possibilidade de atestado digital se necessário</li></ul><div className="offer-seal"><ShieldCheck size={17} /> Rápido <span>•</span> Direto <span>•</span> Online</div></div><div className="price-card"><span className="price-card-label">SEU ACESSO À TELEMEDICINA</span><div className="big-price"><span>R$</span> 9<span className="cents">,90</span></div><p>Pagamento único pelo acesso ao fluxo.</p><CTA text="Comprar Acesso (R$ 9,90)" /><div className="consultation-note"><Stethoscope size={19} /><div><strong>A consulta é cobrada separadamente.</strong><p>R$ 35,00 quando você solicitar a avaliação médica pelo fluxo.</p></div></div><span className="price-card-foot">A compra do acesso não garante emissão de atestado.</span></div></section>
      <section className="section container receives" id="o-que-recebe"><div><span className="eyebrow">CLAREZA EM CADA ETAPA</span><h2>O que você recebe</h2><p>Você não precisa buscar orientação “no escuro” no fim do ano. Tenha um caminho para iniciar seu atendimento por texto, respeitando a avaliação profissional.</p><div className="receives-note"><Heart size={22} /><span>Praticidade para começar.<br /><strong>Responsabilidade para cuidar.</strong></span></div></div><div className="checklist">{['Acesso ao contato/fluxo de telemedicina', 'Orientação para consulta online por texto', 'Avaliação médica, ao solicitar a consulta adicional', 'Atestado digital somente se necessário, conforme avaliação do médico', 'Consulta/avaliação com médico: R$ 35,00 quando solicitado'].map(item => <div key={item}><span><Check size={16} /></span><p>{item}</p></div>)}</div></section>
      <section className="legal-section container" id="leis"><span className="legal-icon"><ShieldCheck size={30} strokeWidth={1.5} /></span><div><span className="eyebrow">INFORMAÇÃO RESPONSÁVEL</span><h2>Leis e aceitação</h2><p>Telemedicina e emissão de atestado dependem da avaliação médica e do que for informado durante a consulta. Um atestado digital não é automático: ele pode ser emitido somente se houver indicação clínica após a consulta.</p><p>A aceitação pelo empregador pode variar conforme validação, regras e políticas aplicáveis. A consulta médica tem custo de R$ 35,00 quando você solicitar atendimento pelo fluxo.</p><strong>Em caso de urgência ou sintomas graves, procure atendimento presencial ou ligue 192.</strong></div></section>
      <section className="section container faq-section" id="duvidas"><div><span className="eyebrow">ANTES DE COMEÇAR</span><h2>Ficou com alguma dúvida?</h2><p>Respostas diretas para você decidir<br />com tranquilidade.</p><MessageSquareText className="faq-illustration" size={62} strokeWidth={1} /></div><Accordion type="single" collapsible className="faq-list">{faqs.map(([question, answer], i) => <AccordionItem value={`faq-${i}`} key={question}><AccordionTrigger>{question}</AccordionTrigger><AccordionContent>{answer}</AccordionContent></AccordionItem>)}</Accordion></section>
      <section className="final-section"><div className="container"><span className="eyebrow">CUIDE DE VOCÊ, HOJE</span><h2>O fim do ano chega.<br /><span>Sua saúde continua sendo prioridade.</span></h2><p>Se você está passando mal, dê o primeiro passo para buscar orientação médica por texto.</p><CTA text="Quero meu Acesso por R$ 9,90" /><p className="price-note">Acesso: R$ 9,90 • Consulta médica adicional: R$ 35,00</p><span className="final-disclaimer">Atestado digital apenas se houver necessidade clínica, conforme avaliação médica.</span></div></section>
    </main>
    <footer className="container"><div className="footer-top"><span>Cuidado com clareza. Atendimento por texto.</span><a href="#leis">Leis e aceitação <ArrowRight size={14} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} TextoSaúde. Todos os direitos reservados.</span><span>Esta página oferece acesso ao fluxo de telemedicina, não um atestado.</span></div></footer>
    <Dialog open={exitOpen} onOpenChange={setExitOpen}><DialogContent className="offer-dialog"><span className="dialog-icon"><Sparkles size={28} /></span><span className="eyebrow">UMA OFERTA PARA O SEU ACESSO</span><DialogTitle>Antes de ir, cuide de você.</DialogTitle><DialogDescription>Você pode adquirir o mesmo acesso ao contato/fluxo de telemedicina por um valor especial.</DialogDescription><div className="exit-price"><s>R$ 9,90</s><strong>R$ 7,59</strong></div><button className="cta" onClick={() => buy(true)}>Quero o Acesso por R$ 7,59 <ArrowRight size={18} /></button><button className="decline" onClick={() => setExitOpen(false)}>Não, obrigado</button><p className="price-note">Consulta médica adicional: R$ 35,00. Atestado somente se clinicamente necessário.</p></DialogContent></Dialog>

  </>;
}
