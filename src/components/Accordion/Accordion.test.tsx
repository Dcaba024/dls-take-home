import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from './Accordion'

type RenderAccordionOptions = {
  allowMultiple?: boolean
  forceMountPanels?: boolean
}

function TestAccordion({
  allowMultiple = true,
  forceMountPanels = false,
}: RenderAccordionOptions) {
  return (
    <Accordion allowMultiple={allowMultiple}>
      <AccordionItem value="panel-one">
        <AccordionHeader>
          <AccordionTrigger>Panel one</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel forceMount={forceMountPanels}>
          Content for panel one
        </AccordionPanel>
      </AccordionItem>

      <AccordionItem value="panel-two">
        <AccordionHeader>
          <AccordionTrigger>Panel two</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel forceMount={forceMountPanels}>
          Content for panel two
        </AccordionPanel>
      </AccordionItem>

      <AccordionItem value="panel-three">
        <AccordionHeader>
          <AccordionTrigger>Panel three</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel forceMount={forceMountPanels}>
          Content for panel three
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  )
}

function AccordionWithDisabledMiddleItem() {
  return (
    <Accordion>
      <AccordionItem value="panel-one">
        <AccordionHeader>
          <AccordionTrigger>Panel one</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Content for panel one</AccordionPanel>
      </AccordionItem>

      <AccordionItem value="panel-two" disabled>
        <AccordionHeader>
          <AccordionTrigger>Panel two</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Content for panel two</AccordionPanel>
      </AccordionItem>

      <AccordionItem value="panel-three">
        <AccordionHeader>
          <AccordionTrigger>Panel three</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Content for panel three</AccordionPanel>
      </AccordionItem>
    </Accordion>
  )
}

function renderAccordion(options: RenderAccordionOptions = {}) {
  return render(<TestAccordion {...options} />)
}

function renderWithUser(options: RenderAccordionOptions = {}) {
  return {
    user: userEvent.setup(),
    ...renderAccordion(options),
  }
}

describe('Accordion', () => {
  test('renders accordion with multiple panels', () => {
    renderAccordion()

    const buttons = screen.getAllByRole('button')

    expect(buttons).toHaveLength(3)
    expect(screen.queryByText('Content for panel one')).toBeNull()
    expect(screen.queryByText('Content for panel two')).toBeNull()
    expect(screen.queryByText('Content for panel three')).toBeNull()
  })

  test('shows content for the clicked panel and hides the rest', async () => {
    const { user } = renderWithUser()
    const buttons = screen.getAllByRole('button')

    await user.click(buttons[1])

    expect(screen.getByText('Content for panel two')).toBeVisible()
    expect(screen.queryByText('Content for panel one')).toBeNull()
    expect(screen.queryByText('Content for panel three')).toBeNull()
  })

  test('hides content when an expanded panel is clicked again', async () => {
    const { user } = renderWithUser()
    const buttons = screen.getAllByRole('button')

    await user.click(buttons[2])
    expect(screen.getByText('Content for panel three')).toBeVisible()

    await user.click(buttons[2])
    expect(screen.queryByText('Content for panel three')).toBeNull()
  })

  test('can expand multiple panels at the same time by default', async () => {
    const { user } = renderWithUser()
    const buttons = screen.getAllByRole('button')

    await user.click(buttons[0])
    await user.click(buttons[2])

    expect(screen.getByText('Content for panel one')).toBeVisible()
    expect(screen.queryByText('Content for panel two')).toBeNull()
    expect(screen.getByText('Content for panel three')).toBeVisible()
  })

  describe('when shouldAllowMultipleExpanded is false', () => {
    test('only one panel is visible at a time', async () => {
      const { user } = renderWithUser({ allowMultiple: false })
      const buttons = screen.getAllByRole('button')

      await user.click(buttons[0])
      expect(screen.getByText('Content for panel one')).toBeVisible()

      await user.click(buttons[2])
      expect(screen.getByText('Content for panel three')).toBeVisible()
      expect(screen.queryByText('Content for panel one')).toBeNull()
    })
  })

  describe('accessibility', () => {
    test('AccordionItem disabled disables its trigger', () => {
      render(<AccordionWithDisabledMiddleItem />)

      const buttons = screen.getAllByRole('button')

      expect(buttons[1]).toBeDisabled()
      expect(buttons[1]).toHaveAttribute('aria-expanded', 'false')
    })

    test('each button has aria-controls pointing to its content region', () => {
      renderAccordion({ forceMountPanels: true })

      const buttons = screen.getAllByRole('button')

      buttons.forEach((button) => {
        const controlsId = button.getAttribute('aria-controls')
        expect(controlsId).toBeTruthy()
        expect(document.getElementById(controlsId!)).toBeInTheDocument()
      })
    })

    test('content regions have aria-labelledby pointing back to their header', () => {
      renderAccordion({ forceMountPanels: true })

      const regions = screen.getAllByRole('region', { hidden: true })

      regions.forEach((region) => {
        const labelledBy = region.getAttribute('aria-labelledby')
        expect(labelledBy).toBeTruthy()
        expect(document.getElementById(labelledBy!)).toBeInTheDocument()
      })
    })
  })

  describe('keyboard navigation', () => {
    test('ArrowDown moves focus to the next header', async () => {
      const { user } = renderWithUser()
      const buttons = screen.getAllByRole('button')

      buttons[0].focus()
      await user.keyboard('{ArrowDown}')

      expect(buttons[1]).toHaveFocus()
    })

    test('ArrowDown skips disabled headers', async () => {
      const user = userEvent.setup()
      render(<AccordionWithDisabledMiddleItem />)

      const buttons = screen.getAllByRole('button')

      buttons[0].focus()
      await user.keyboard('{ArrowDown}')

      expect(buttons[2]).toHaveFocus()
    })

    test('ArrowUp moves focus to the previous header', async () => {
      const { user } = renderWithUser()
      const buttons = screen.getAllByRole('button')

      buttons[1].focus()
      await user.keyboard('{ArrowUp}')

      expect(buttons[0]).toHaveFocus()
    })

    test('Home moves focus to the first header', async () => {
      const { user } = renderWithUser()
      const buttons = screen.getAllByRole('button')

      buttons[2].focus()
      await user.keyboard('{Home}')

      expect(buttons[0]).toHaveFocus()
    })

    test('End moves focus to the last header', async () => {
      const { user } = renderWithUser()
      const buttons = screen.getAllByRole('button')

      buttons[0].focus()
      await user.keyboard('{End}')

      expect(buttons[2]).toHaveFocus()
    })

    test('Enter toggles the focused panel', async () => {
      const { user } = renderWithUser()
      const buttons = screen.getAllByRole('button')

      buttons[1].focus()
      await user.keyboard('{Enter}')
      expect(screen.getByText('Content for panel two')).toBeVisible()

      await user.keyboard('{Enter}')
      expect(screen.queryByText('Content for panel two')).toBeNull()
    })

    test('Space toggles the focused panel', async () => {
      const { user } = renderWithUser()
      const buttons = screen.getAllByRole('button')

      buttons[2].focus()
      await user.keyboard(' ')
      expect(screen.getByText('Content for panel three')).toBeVisible()

      await user.keyboard(' ')
      expect(screen.queryByText('Content for panel three')).toBeNull()
    })
  })
})
