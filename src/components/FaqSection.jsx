import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from './ui/accordion';

const FAQ_ITEMS = [
  {
    question: 'Qual è la differenza tra transpallet manuale ed elettrico?',
    answer:
      "L'elettrico riduce lo sforzo dell'operatore e migliora la manovrabilità; il manuale è la soluzione essenziale e robusta.",
  },
  {
    question: 'Come scelgo la portata e le forche?',
    answer:
      'Considera peso del carico, tipologia di pallet e corsie: le schede in catalogo indicano portate e misure disponibili.',
  },
  {
    question: 'Che autonomia hanno i modelli elettrici?',
    answer:
      'In base al modello e alla batteria (anche Li-ion ove previsto); vedi specifiche in catalogo.',
  },
  {
    question: 'Sono disponibili versioni speciali (inox, pesatore, ribassato)?',
    answer:
      'Sì, sono previste varianti dedicate. Consulta la sezione "Varianti speciali" del catalogo.',
  },
  {
    question: 'Avete anche soluzioni per picking e lavapavimenti?',
    answer:
      'Sì, la gamma include piattaforme mobile picking e lavapavimenti uomo a terra / a bordo.',
  },
];

const FaqSection = () => (
  <section className="faq" aria-labelledby="faq-title">
    <div className="container">
      <h2 id="faq-title">FAQ</h2>
      <Accordion type="single" collapsible={true} className="faq-accordion">
        {FAQ_ITEMS.map((item, index) => (
          <AccordionItem key={index} value={`item-${index + 1}`} className="faq-item">
            <AccordionTrigger showArrow={true} className="faq-question">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="faq-answer">
              <p>{item.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FaqSection;
