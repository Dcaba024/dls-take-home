# DLS Take-Home Assessment — Component Library Foundation

## 📌 Overview

This project recreates a foundational component from a lost design system: an **accessible, reusable Accordion component** built using modern frontend tooling.

The goal of this exercise was not only to implement functionality, but to demonstrate:

* Thoughtful component design
* Accessibility best practices
* Testing strategy
* Developer experience considerations

---

## ⚙️ Tech Stack

* **React + TypeScript** — Strong typing and scalable component architecture
* **Vite** — Fast development environment and build tool
* **Vitest** — Lightweight, Vite-native testing framework
* **React Testing Library** — User-focused component testing
* **JSDOM** — Simulated browser environment for tests

---

## 🧩 Component: Accordion

### Features

* Supports **multiple panels**
* Panels are **collapsed by default**
* Clicking a panel:

  * Expands it
  * Toggles visibility
* Supports both behaviors:

  * **Multiple panels open (default)**
  * **Single panel open** via `shouldAllowMultipleExpanded`
* Fully **accessible** using ARIA attributes

---

## ♿ Accessibility

Accessibility was a key focus in this implementation:

* Each trigger button includes:

  * `aria-expanded`
  * `aria-controls`
* Each panel:

  * Uses `role="region"`
  * Includes `aria-labelledby` referencing its trigger
* Semantic structure ensures compatibility with assistive technologies

---

## 🧪 Testing Strategy

Tests were written using **React Testing Library + Vitest**, focusing on:

* Initial render state
* User interactions (click behavior)
* Conditional rendering
* Configuration behavior (`shouldAllowMultipleExpanded`)
* Accessibility attributes

The approach prioritizes testing from a **user perspective**, rather than implementation details.

---

## 📂 Project Structure

```
src/
  components/
    Accordion/
      Accordion.tsx
      Accordion.test.tsx
      index.ts
  test/
    setup.ts
```

---

## 🚀 Getting Started

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Run tests:

```bash
npm test
```

Run tests (CI mode):

```bash
npm run test:run
```

---

## 🧠 Design Decisions

### Why controlled internal state?

The component manages its own expansion state to keep the API simple and easy to consume.

### Why array-based state?

Using an array of IDs allows:

* Efficient support for multiple expanded panels
* Easy toggling logic
* Clean scalability

### Why ARIA attributes?

Accessibility is critical for reusable components. The structure follows common WAI-ARIA accordion patterns.

---

## 🔮 Future Improvements

Given more time, I would enhance this project with:

* **Keyboard navigation support**

  * Arrow keys, Enter, Space
* **Storybook integration**

  * For interactive component documentation
* **Theming / styling system**

  * Tailwind or design tokens
* **Controlled component mode**

  * Allow parent to manage state
* **Animations**

  * Smooth expand/collapse transitions
* **CI/CD pipeline**

  * Automated testing and linting
* **Package publishing**

  * Turn into an installable component library

---

## 📦 Deliverable Notes

Due to time constraints (2.5 hour limit), the focus was placed on:

* Core functionality
* Accessibility
* Testing coverage
* Clean and extensible architecture

---

## 👨‍💻 Author

Dylan Caballero

---


## 💡 Example Usage

```tsx
<Accordion
  items={[
    { id: 'one', title: 'Panel One', content: 'Content 1' },
    { id: 'two', title: 'Panel Two', content: 'Content 2' }
  ]}
  shouldAllowMultipleExpanded={false}
/>





