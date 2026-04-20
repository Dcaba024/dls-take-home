import React, { createContext, useCallback, useContext, useRef, useState } from 'react'
import './Accordion.css'

export interface AccordionContextValue {
  allowMultiple: boolean
  expandedValues: Set<string>
  toggleValue: (value: string) => void
  focusValue: (value: string) => void
  registerItem: (value: string) => void
  unregisterItem: (value: string) => void
  setTriggerRef: (value: string, ref: HTMLButtonElement | null) => void
  moveFocus: (currentValue: string, direction: 'next' | 'prev') => void
  navigateToFirst: () => void
  navigateToLast: () => void
}

const AccordionContext = createContext<AccordionContextValue | null>(null)

interface ItemContextValue {
  value: string
  disabled: boolean
}

const ItemContext = createContext<ItemContextValue | null>(null)

export interface AccordionProps {
  children: React.ReactNode
  allowMultiple?: boolean
  defaultExpanded?: string[]
  className?: string
  style?: React.CSSProperties
}

export const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  (
    {
      children,
      allowMultiple = true,
      defaultExpanded = [],
      className = 'accordion',
      style,
      ...props
    },
    ref
  ) => {
    const [expandedValues, setExpandedValues] = useState<Set<string>>(
      new Set(defaultExpanded)
    )
    const itemValuesRef = useRef<string[]>([])
    const triggerRefs = useRef<Map<string, HTMLButtonElement>>(new Map())

    const getEnabledValues = useCallback(() => {
      return itemValuesRef.current.filter((value) => {
        const trigger = triggerRefs.current.get(value)
        return trigger && !trigger.disabled
      })
    }, [])

    const registerItem = useCallback((value: string) => {
      if (!itemValuesRef.current.includes(value)) {
        itemValuesRef.current = [...itemValuesRef.current, value]
      }
    }, [])

    const unregisterItem = useCallback((value: string) => {
      itemValuesRef.current = itemValuesRef.current.filter((item) => item !== value)
      triggerRefs.current.delete(value)
    }, [])

    const toggleValue = useCallback(
      (value: string) => {
        setExpandedValues((prev) => {
          const newSet = new Set(prev)
          if (newSet.has(value)) {
            newSet.delete(value)
          } else {
            if (!allowMultiple) {
              newSet.clear()
            }
            newSet.add(value)
          }
          return newSet
        })
      },
      [allowMultiple]
    )

    const focusValue = useCallback((value: string) => {
      const trigger = triggerRefs.current.get(value)
      if (trigger) {
        trigger.focus()
      }
    }, [])

    const setTriggerRef = useCallback(
      (value: string, ref: HTMLButtonElement | null) => {
        if (ref) {
          triggerRefs.current.set(value, ref)
        } else {
          triggerRefs.current.delete(value)
        }
      },
      []
    )

    const moveFocus = useCallback(
      (currentValue: string, direction: 'next' | 'prev') => {
        const enabledValues = getEnabledValues()

        if (enabledValues.length === 0) {
          return
        }

        const currentIndex = enabledValues.indexOf(currentValue)
        if (currentIndex === -1) {
          focusValue(enabledValues[0])
          return
        }

        const nextIndex =
          direction === 'next'
            ? (currentIndex + 1) % enabledValues.length
            : (currentIndex - 1 + enabledValues.length) % enabledValues.length

        focusValue(enabledValues[nextIndex])
      },
      [focusValue, getEnabledValues]
    )

    const navigateToFirst = useCallback(() => {
      const [firstValue] = getEnabledValues()
      if (firstValue) {
        focusValue(firstValue)
      }
    }, [focusValue, getEnabledValues])

    const navigateToLast = useCallback(() => {
      const enabledValues = getEnabledValues()
      const lastValue = enabledValues[enabledValues.length - 1]
      if (lastValue) {
        focusValue(lastValue)
      }
    }, [focusValue, getEnabledValues])

    const contextValue: AccordionContextValue = {
      allowMultiple,
      expandedValues,
      toggleValue,
      focusValue,
      registerItem,
      unregisterItem,
      setTriggerRef,
      moveFocus,
      navigateToFirst,
      navigateToLast,
    }

    return (
      <AccordionContext.Provider value={contextValue}>
        <div
          ref={ref}
          className={className}
          style={style}
          {...props}
        >
          {children}
        </div>
      </AccordionContext.Provider>
    )
  }
)

Accordion.displayName = 'Accordion'

export interface AccordionItemProps {
  children: React.ReactNode
  value: string
  disabled?: boolean
  className?: string
  style?: React.CSSProperties
}

export const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  (
    {
      children,
      value,
      disabled = false,
      className = 'accordion-item',
      style,
      ...props
    },
    ref
  ) => {
    const context = useContext(AccordionContext)
    if (!context) {
      throw new Error('AccordionItem must be used within an Accordion')
    }

    const { registerItem, unregisterItem } = context

    React.useEffect(() => {
      registerItem(value)
      return () => unregisterItem(value)
    }, [value, registerItem, unregisterItem])

    return (
      <ItemContext.Provider value={{ value, disabled }}>
        <div
          ref={ref}
          className={className}
          style={style}
          data-disabled={disabled}
          {...props}
        >
          {children}
        </div>
      </ItemContext.Provider>
    )
  }
)

AccordionItem.displayName = 'AccordionItem'

export interface AccordionHeaderProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  asChild?: boolean
}

export const AccordionHeader = React.forwardRef<
  HTMLHeadingElement,
  AccordionHeaderProps
>(({ children, className = 'accordion-header', style, asChild = false, ...props }, ref) => {
  if (asChild) {
    return <>{children}</>
  }

  return (
    <h3 ref={ref} className={className} style={style} {...props}>
      {children}
    </h3>
  )
})

AccordionHeader.displayName = 'AccordionHeader'

export interface AccordionTriggerProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  disabled?: boolean
}

export const AccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  AccordionTriggerProps
>(({ children, className = 'accordion-trigger', style, disabled = false, ...props }, ref) => {
  const buttonRef = React.useRef<HTMLButtonElement>(null)
  const context = useContext(AccordionContext)
  if (!context) {
    throw new Error('AccordionTrigger must be used within an Accordion')
  }

  const itemValue = React.useContext(ItemContext)
  if (!itemValue) {
    throw new Error('AccordionTrigger must be used within an AccordionItem')
  }

  const { value } = itemValue
  const {
    expandedValues,
    toggleValue,
    setTriggerRef,
    moveFocus,
    navigateToFirst,
    navigateToLast,
  } = context
  const isDisabled = itemValue.disabled || disabled
  const isExpanded = expandedValues.has(value)

  React.useEffect(() => {
    if (buttonRef.current) {
      setTriggerRef(value, buttonRef.current)
    }

    return () => setTriggerRef(value, null)
  }, [setTriggerRef, value])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (isDisabled) {
      return
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        moveFocus(value, 'next')
        break
      case 'ArrowUp':
        event.preventDefault()
        moveFocus(value, 'prev')
        break
      case 'Home':
        event.preventDefault()
        navigateToFirst()
        break
      case 'End':
        event.preventDefault()
        navigateToLast()
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        toggleValue(value)
        break
      default:
        break
    }
  }

  return (
    <button
      ref={(el) => {
        buttonRef.current = el
        if (typeof ref === 'function') {
          ref(el)
        } else if (ref) {
          ref.current = el
        }
      }}
      type="button"
      className={className}
      style={style}
      disabled={isDisabled}
      aria-expanded={isExpanded}
      aria-controls={`accordion-panel-${value}`}
      id={`accordion-header-${value}`}
      onClick={() => toggleValue(value)}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {children}
    </button>
  )
})

AccordionTrigger.displayName = 'AccordionTrigger'

export interface AccordionPanelProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  forceMount?: boolean
}

export const AccordionPanel = React.forwardRef<HTMLDivElement, AccordionPanelProps>(
  ({ children, className = 'accordion-panel', style, forceMount = false, ...props }, ref) => {
    const context = useContext(AccordionContext)
    if (!context) {
      throw new Error('AccordionPanel must be used within an Accordion')
    }

    const itemValue = React.useContext(ItemContext)
    if (!itemValue) {
      throw new Error('AccordionPanel must be used within an AccordionItem')
    }

    const { value } = itemValue
    const { expandedValues } = context
    const isExpanded = expandedValues.has(value)

    if (!forceMount && !isExpanded) {
      return null
    }

    return (
      <div
        ref={ref}
        className={className}
        style={style}
        role="region"
        aria-labelledby={`accordion-header-${value}`}
        id={`accordion-panel-${value}`}
        hidden={!isExpanded && !forceMount}
        {...props}
      >
        {children}
      </div>
    )
  }
)

AccordionPanel.displayName = 'AccordionPanel'
