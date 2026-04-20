import './App.css'
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from './components/Accordion'

const accordionItems = [
  {
    value: 'item-1',
    title: 'What is included?',
    content:
      'The home page now focuses on a single dark-mode experience with the accordion as the primary interactive element.',
  },
  {
    value: 'item-2',
    title: 'How does it behave?',
    content:
      'Each section can open independently, making it easy to scan and compare content without losing context.',
  },
  {
    value: 'item-3',
    title: 'Why this design?',
    content:
      'The design should feel modern and immediately stand out to the user, with a polished layout, stronger visual contrast, and a more intentional presentation.',
  },
]

function App() {
  return (
    <main className="app-shell">
      <section className="hero-panel">
        <p className="eyebrow">Component Library</p>
        <h1>Accordion Demo</h1>
        <p className="intro">
          A simplified home page with a permanent dark theme and the accordion
          kept front and center.
        </p>

        <div className="accordion-showcase">
          <Accordion allowMultiple={true} defaultExpanded={['item-1']}>
            {accordionItems.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionHeader>
                  <AccordionTrigger>{item.title}</AccordionTrigger>
                </AccordionHeader>
                <AccordionPanel>{item.content}</AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </main>
  )
}

export default App
