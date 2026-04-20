# Accordion Component

A production-ready, accessible React + TypeScript accordion component with compound component architecture.

## Features

- ✅ Multiple panels support
- ✅ Panels collapsed by default
- ✅ Clicking toggles panels
- ✅ Configurable multiple expanded panels
- ✅ Full accessibility support (ARIA attributes, keyboard navigation)
- ✅ TypeScript support
- ✅ Customizable styling
- ✅ Compound component pattern for flexibility
- ✅ React.forwardRef support
- ✅ Comprehensive test coverage

## Installation

The component is part of this project. Import the components:

```tsx
import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionPanel,
} from './components/Accordion'
```

## Usage

### Basic Usage

```tsx
import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionPanel,
} from './components/Accordion'

function MyComponent() {
  return (
    <Accordion>
      <AccordionItem value="item-1">
        <AccordionHeader>
          <AccordionTrigger>Panel 1</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          Content for panel 1
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionHeader>
          <AccordionTrigger>Panel 2</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          Content for panel 2
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  )
}
```

### Multiple Expanded Panels (Default)

```tsx
<Accordion allowMultiple={true}>
  {/* items */}
</Accordion>
```

### Single Expanded Panel

```tsx
<Accordion allowMultiple={false}>
  {/* items */}
</Accordion>
```

### Default Expanded

```tsx
<Accordion defaultExpanded={['item-1', 'item-2']}>
  {/* items */}
</Accordion>
```

### Custom Styling

```tsx
<Accordion className="my-accordion">
  <AccordionItem className="my-item">
    <AccordionHeader className="my-header">
      <AccordionTrigger className="my-trigger">
        Panel Title
      </AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel className="my-panel">
      Panel Content
    </AccordionPanel>
  </AccordionItem>
</Accordion>
```

### Advanced Usage with Custom Header

```tsx
<Accordion>
  <AccordionItem value="custom">
    <AccordionHeader asChild>
      <div>
        <AccordionTrigger>Custom Header</AccordionTrigger>
        <span>Extra content</span>
      </div>
    </AccordionHeader>
    <AccordionPanel>
      Custom content
    </AccordionPanel>
  </AccordionItem>
</Accordion>
```

## API Reference

### Accordion

Root component that provides context for accordion items.

```tsx
interface AccordionProps {
  children: React.ReactNode
  allowMultiple?: boolean
  defaultExpanded?: string[]
  className?: string
  style?: React.CSSProperties
}
```

### AccordionItem

Container for a single accordion item.

```tsx
interface AccordionItemProps {
  children: React.ReactNode
  value: string
  disabled?: boolean
  className?: string
  style?: React.CSSProperties
}
```

### AccordionHeader

Semantic header element (renders as `<h3>` by default).

```tsx
interface AccordionHeaderProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  asChild?: boolean
}
```

### AccordionTrigger

Interactive button that toggles the panel.

```tsx
interface AccordionTriggerProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  disabled?: boolean
}
```

### AccordionPanel

Content panel that can be expanded/collapsed.

```tsx
interface AccordionPanelProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  forceMount?: boolean
}
```

## Accessibility

The component follows WAI-ARIA accordion pattern:

- Buttons have `aria-expanded`, `aria-controls`
- Panels have `role="region"`, `aria-labelledby`
- Proper keyboard navigation support
- Screen reader friendly

## Styling

The component includes default CSS classes:

- `.accordion` - Root container
- `.accordion-item` - Item container
- `.accordion-header` - Header element
- `.accordion-trigger` - Trigger button
- `.accordion-panel` - Content panel

Override these classes or pass custom `className` props for styling.

## Testing

The component includes comprehensive tests using Vitest + React Testing Library:

```bash
npm run test
```

Tests cover:
- Basic functionality
- Accessibility attributes
- Multiple/single modes
- Error handling
- Styling
