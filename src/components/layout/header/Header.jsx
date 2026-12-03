import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import ExpertisePanel from './panels/ExpertisePanel'
import MethodologiesPanel from './panels/MethodologiesPanel'
import VerticalsPanel from './panels/VerticalsPanel'
import ImpactPanel from './panels/ImpactPanel'
import { Logo } from '@/components/ui/Logo'
import { LanguageSwitcher } from '@/features/localization/LanguageSwitcher'
import { ThemeToggle } from '@/features/theme/ThemeToggle'

const MENU_EASE = 'power2.inOut'
const CONTENT_FADE_DELAY = 0.06
const CONTENT_FADE_DURATION = 0.18
const DEFAULT_TRANSITION_DIRECTION = 1
const NO_INDEX = null
const REDUCED_MOTION_FADE_DURATION = 0.16

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

const hasDropdownContent = (item) => Boolean(item?.customContent)

const getPaneHeight = (element) => {
  if (!element) {
    return 0
  }

  return element.offsetHeight || element.scrollHeight || 0
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true

function ChevronDownIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function MenuIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}

function CloseIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  )
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

const isVisible = (element) => {
  if (!element || element.hidden || element.closest('[inert]')) {
    return false
  }

  const style = window.getComputedStyle(element)

  if (style.visibility === 'hidden' || style.visibility === 'collapse') {
    return false
  }

  return element.getClientRects().length > 0
}

const getFocusableElements = (container) => {
  if (!container) {
    return []
  }

  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(isVisible)
}

function useFocusTrap({ active, containerRef, initialFocusRef, onEscape }) {
  const onEscapeRef = useRef(onEscape)
  // eslint-disable-next-line react-hooks/refs
  onEscapeRef.current = onEscape

  useEffect(() => {
    if (!active) {
      return
    }

    const container = containerRef.current

    if (!container) {
      return
    }

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const focusInitial = () => {
      const target =
        initialFocusRef?.current ?? getFocusableElements(container)[0] ?? container

      if (!(target instanceof HTMLElement)) {
        return
      }

      if (target === container && !container.hasAttribute('tabindex')) {
        container.setAttribute('tabindex', '-1')
      }

      target.focus()
    }

    // Defer focus so it lands after the menu has mounted / started animating in.
    const focusFrame = requestAnimationFrame(focusInitial)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onEscapeRef.current?.()
        return
      }

      if (event.key !== 'Tab') {
        return
      }

      const focusable = getFocusableElements(container)

      if (!focusable.length) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const activeElement = document.activeElement

      if (event.shiftKey) {
        if (activeElement === first || !container.contains(activeElement)) {
          event.preventDefault()
          last.focus()
        }

        return
      }

      if (activeElement === last || !container.contains(activeElement)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      cancelAnimationFrame(focusFrame)
      document.removeEventListener('keydown', onKeyDown)

      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus()
      }
    }
  }, [active, containerRef, initialFocusRef])
}

function DirectionalMegaMenu({
  items,
  config,
  closeDelay,
  panelGap,
  activeColor,
  inactiveColor,
}) {
  const panelId = useId()

  // State and refs
  const [isOpen, setIsOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(NO_INDEX)
  const [nextIndex, setNextIndex] = useState(NO_INDEX)
  const [highlightedIndex, setHighlightedIndex] = useState(NO_INDEX)

  const panelRef = useRef(null)
  const viewportRef = useRef(null)
  const currentPaneRef = useRef(null)
  const nextPaneRef = useRef(null)
  const menuPanelRef = useRef(null)
  const triggerRefs = useRef([])
  const closeTimerRef = useRef(null)
  const isAnimatingRef = useRef(false)
  const queuedIndexRef = useRef(NO_INDEX)
  const hasOpenedOnceRef = useRef(false)
  const visualIndexRef = useRef(NO_INDEX)
  const transitionDirectionRef = useRef(DEFAULT_TRANSITION_DIRECTION)
  const pointerInsideRef = useRef(false)

  const clearCloseTimer = () => {
    if (!closeTimerRef.current) {
      return
    }

    clearTimeout(closeTimerRef.current)
    closeTimerRef.current = null
  }

  const resetMenuState = () => {
    setIsOpen(false)
    setCurrentIndex(NO_INDEX)
    setNextIndex(NO_INDEX)
    setHighlightedIndex(NO_INDEX)
    isAnimatingRef.current = false
    queuedIndexRef.current = NO_INDEX
    hasOpenedOnceRef.current = false
    visualIndexRef.current = NO_INDEX
    transitionDirectionRef.current = DEFAULT_TRANSITION_DIRECTION
  }

  const killPanelTweens = () => {
    gsap.killTweensOf([
      menuPanelRef.current,
      panelRef.current,
      viewportRef.current,
      currentPaneRef.current,
      nextPaneRef.current,
    ])
  }

  const restoreMenuPanel = () => {
    if (!menuPanelRef.current) {
      return
    }

    gsap.killTweensOf(menuPanelRef.current)
    gsap.set(menuPanelRef.current, {
      opacity: 1,
      height: 'auto',
    })
  }

  const closeMenu = () => {
    clearCloseTimer()

    if (!menuPanelRef.current) {
      resetMenuState()
      return
    }

    killPanelTweens()

    if (prefersReducedMotion()) {
      gsap.to(menuPanelRef.current, {
        opacity: 0,
        duration: REDUCED_MOTION_FADE_DURATION,
        ease: 'power2.out',
        onComplete: () => {
          gsap.set(menuPanelRef.current, {
            height: 0,
          })
          resetMenuState()
        },
      })
      return
    }

    gsap.to(menuPanelRef.current, {
      opacity: 0,
      height: 0,
      duration: config.heightDuration,
      ease: config.heightEase,
      onComplete: resetMenuState,
    })
  }

  const scheduleClose = () => {
    clearCloseTimer()
    closeTimerRef.current = setTimeout(() => {
      closeMenu()
    }, closeDelay)
  }

  const openMenuAt = (index) => {
    const item = items[index]

    if (!item || !hasDropdownContent(item)) {
      return
    }

    restoreMenuPanel()
    setIsOpen(true)
    setCurrentIndex(index)
    setNextIndex(NO_INDEX)
    setHighlightedIndex(index)

    queuedIndexRef.current = NO_INDEX
    isAnimatingRef.current = false
    hasOpenedOnceRef.current = false
    visualIndexRef.current = index
    transitionDirectionRef.current = DEFAULT_TRANSITION_DIRECTION
  }

  const requestSwitch = (index) => {
    const item = items[index]

    if (!item) {
      return
    }

    clearCloseTimer()
    restoreMenuPanel()
    setHighlightedIndex(index)

    if (!hasDropdownContent(item)) {
      setHighlightedIndex(NO_INDEX)

      if (isOpen) {
        closeMenu()
      }

      return
    }

    if (!isOpen || currentIndex === NO_INDEX) {
      openMenuAt(index)
      return
    }

    if (index === currentIndex && nextIndex === NO_INDEX) {
      visualIndexRef.current = index
      return
    }

    if (index === nextIndex) {
      visualIndexRef.current = index
      return
    }

    const baseIndex =
      queuedIndexRef.current !== NO_INDEX
        ? queuedIndexRef.current
        : nextIndex !== NO_INDEX
          ? nextIndex
          : visualIndexRef.current !== NO_INDEX
            ? visualIndexRef.current
            : currentIndex

    const direction = index > baseIndex ? 1 : -1

    if (isAnimatingRef.current) {
      queuedIndexRef.current = index
      visualIndexRef.current = index
      transitionDirectionRef.current = direction
      return
    }

    visualIndexRef.current = index
    transitionDirectionRef.current = direction
    setNextIndex(index)
  }

  const onItemEnter = (index) => {
    const item = items[index]

    if (!hasDropdownContent(item)) {
      clearCloseTimer()
      setHighlightedIndex(NO_INDEX)

      if (isOpen) {
        closeMenu()
      }

      return
    }

    requestSwitch(index)
  }

  const onWrapperMouseEnter = () => {
    pointerInsideRef.current = true
    clearCloseTimer()
  }

  const onWrapperMouseLeave = () => {
    pointerInsideRef.current = false
    scheduleClose()
  }

  // Escape closes and hands focus back to the open trigger
  const onWrapperKeyDown = (event) => {
    if (event.key !== 'Escape' || !isOpen) {
      return
    }

    const trigger = currentIndex !== NO_INDEX ? triggerRefs.current[currentIndex] : null
    closeMenu()
    trigger?.focus()
  }

  // Keyboard focus leaving the menu closes it (not while the pointer is over it)
  const onWrapperBlur = (event) => {
    const next = event.relatedTarget

    if (!isOpen || pointerInsideRef.current) {
      return
    }

    if (!next || !event.currentTarget.contains(next)) {
      scheduleClose()
    }
  }

  // Initial panel open
  useIsomorphicLayoutEffect(() => {
    if (
      !isOpen ||
      currentIndex === NO_INDEX ||
      !panelRef.current ||
      !viewportRef.current
    ) {
      return
    }

    if (!currentPaneRef.current) {
      return
    }

    gsap.killTweensOf([menuPanelRef.current, panelRef.current, viewportRef.current])

    const contentHeight = getPaneHeight(currentPaneRef.current)

    if (!hasOpenedOnceRef.current) {
      if (prefersReducedMotion()) {
        gsap.set(menuPanelRef.current, {
          height: 'auto',
          opacity: 0,
        })

        gsap.set(viewportRef.current, {
          height: contentHeight,
          opacity: 1,
        })

        gsap.to(menuPanelRef.current, {
          opacity: 1,
          duration: REDUCED_MOTION_FADE_DURATION,
          ease: 'power2.out',
          onComplete: () => {
            hasOpenedOnceRef.current = true
          },
        })
        return
      }

      gsap.set(menuPanelRef.current, {
        height: 0,
        opacity: 1,
      })

      gsap.set(viewportRef.current, {
        height: contentHeight,
        opacity: 0,
      })

      const timeline = gsap.timeline({
        onComplete: () => {
          hasOpenedOnceRef.current = true
          gsap.set(viewportRef.current, { height: contentHeight, opacity: 1 })
        },
      })

      timeline
        .to(
          menuPanelRef.current,
          {
            height: 'auto',
            duration: config.heightDuration,
            ease: config.heightEase,
          },
          0,
        )
        .to(
          viewportRef.current,
          {
            opacity: 1,
            duration: config.contentFadeDuration,
            ease: 'power2.out',
          },
          config.contentFadeDelay,
        )

      return
    }

    gsap.set(viewportRef.current, {
      height: contentHeight,
    })
  }, [
    config.contentFadeDelay,
    config.contentFadeDuration,
    config.heightDuration,
    config.heightEase,
    currentIndex,
    isOpen,
  ])

  // Sync static panel height
  useIsomorphicLayoutEffect(() => {
    if (currentIndex === NO_INDEX || nextIndex !== NO_INDEX) {
      return
    }

    if (!currentPaneRef.current || !viewportRef.current) {
      return
    }

    const height = getPaneHeight(currentPaneRef.current)
    gsap.set(viewportRef.current, { height })
  }, [currentIndex, nextIndex])

  // Animate panel switch
  useIsomorphicLayoutEffect(() => {
    if (nextIndex === NO_INDEX) {
      return
    }

    if (!currentPaneRef.current || !nextPaneRef.current || !viewportRef.current) {
      return
    }

    const currentElement = currentPaneRef.current
    const nextElement = nextPaneRef.current
    const currentHeight = getPaneHeight(currentElement)
    const nextHeight = getPaneHeight(nextElement)
    const targetIndex = nextIndex
    const direction = transitionDirectionRef.current
    const distance = config.distance

    isAnimatingRef.current = true

    gsap.killTweensOf([currentElement, nextElement, viewportRef.current])

    if (prefersReducedMotion()) {
      gsap.set(currentElement, {
        position: 'absolute',
        inset: 0,
        x: 0,
        opacity: 0,
        zIndex: 1,
        pointerEvents: 'none',
      })

      gsap.set(nextElement, {
        position: 'absolute',
        inset: 0,
        x: 0,
        opacity: 1,
        zIndex: 2,
        pointerEvents: 'none',
      })

      gsap.set(viewportRef.current, {
        height: nextHeight,
      })

      setCurrentIndex(targetIndex)
      setNextIndex(NO_INDEX)
      isAnimatingRef.current = false
      visualIndexRef.current = targetIndex

      const queuedIndex = queuedIndexRef.current
      queuedIndexRef.current = NO_INDEX

      if (
        queuedIndex !== NO_INDEX &&
        queuedIndex !== targetIndex &&
        items[queuedIndex] &&
        hasDropdownContent(items[queuedIndex])
      ) {
        requestSwitch(queuedIndex)
      }

      return
    }

    gsap.set(currentElement, {
      position: 'absolute',
      inset: 0,
      x: 0,
      opacity: 1,
      zIndex: 1,
      pointerEvents: 'none',
    })

    gsap.set(nextElement, {
      position: 'absolute',
      inset: 0,
      x: direction > 0 ? distance : -distance,
      opacity: config.fade ? 0 : 1,
      zIndex: 2,
      pointerEvents: 'none',
    })

    gsap.set(viewportRef.current, {
      height: currentHeight,
    })

    const timeline = gsap.timeline({
      onComplete: () => {
        setCurrentIndex(targetIndex)
        setNextIndex(NO_INDEX)
        isAnimatingRef.current = false
        visualIndexRef.current = targetIndex

        const queuedIndex = queuedIndexRef.current
        queuedIndexRef.current = NO_INDEX

        if (
          queuedIndex !== NO_INDEX &&
          queuedIndex !== targetIndex &&
          items[queuedIndex] &&
          hasDropdownContent(items[queuedIndex])
        ) {
          requestSwitch(queuedIndex)
        }
      },
    })

    timeline
      .to(
        viewportRef.current,
        {
          height: nextHeight,
          duration: config.heightDuration,
          ease: config.heightEase,
        },
        0,
      )
      .to(
        currentElement,
        {
          x: direction > 0 ? -distance : distance,
          opacity: config.fade ? 0 : 1,
          duration: config.duration,
          ease: config.ease,
        },
        0,
      )
      .to(
        nextElement,
        {
          x: 0,
          opacity: 1,
          duration: config.duration,
          ease: config.ease,
        },
        0,
      )
  }, [
    config.distance,
    config.duration,
    config.ease,
    config.fade,
    config.heightDuration,
    config.heightEase,
    items,
    nextIndex,
  ])

  // Cleanup
  useEffect(() => {
    const panel = panelRef.current
    const viewport = viewportRef.current
    const currentPane = currentPaneRef.current
    const nextPane = nextPaneRef.current

    return () => {
      clearCloseTimer()
      gsap.killTweensOf(panel)
      gsap.killTweensOf(viewport)
      gsap.killTweensOf([currentPane, nextPane])
    }
  }, [])

  const expandedIndex = nextIndex !== NO_INDEX ? nextIndex : currentIndex
  const triggerClassName =
    'relative flex cursor-pointer items-center gap-1 rounded-md text-sm font-medium outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none'

  return (
    <div
      className="pointer-events-none absolute inset-0 z-50 hidden @lg:block"
      onMouseEnter={onWrapperMouseEnter}
      onMouseLeave={onWrapperMouseLeave}
      onKeyDown={onWrapperKeyDown}
      onBlur={onWrapperBlur}
    >
      <nav aria-label="Main" className="flex h-full items-center justify-center">
        <ul className="pointer-events-auto flex items-center gap-6 @3xl:gap-8">
          {items.map((item, index) => {
            const isActive = highlightedIndex === index
            const color = isActive ? activeColor : inactiveColor
            // Theme tokens unless a colour is passed
            const stateClassName = color
              ? ''
              : isActive
                ? 'text-foreground'
                : 'text-muted-foreground hover:text-foreground'

            if (!hasDropdownContent(item)) {
              return (
                <li key={item.label || index}>
                  <a
                    href={item.href ?? '#'}
                    onMouseEnter={() => onItemEnter(index)}
                    style={color ? { color } : undefined}
                    className={`${triggerClassName} ${stateClassName}`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            }

            return (
              <li key={item.label || index}>
                <button
                  ref={(element) => {
                    triggerRefs.current[index] = element
                  }}
                  type="button"
                  aria-expanded={isOpen && expandedIndex === index}
                  aria-controls={panelId}
                  onMouseEnter={() => onItemEnter(index)}
                  onClick={() => requestSwitch(index)}
                  style={color ? { color } : undefined}
                  className={`${triggerClassName} ${stateClassName}`}
                >
                  {item.label}
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform duration-300 motion-reduce:rotate-0 motion-reduce:transition-none ${isActive ? '-rotate-180' : 'rotate-0'}`}
                  />
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {isOpen && currentIndex !== NO_INDEX && hasDropdownContent(items[currentIndex]) && (
        <div
          className="absolute inset-x-3 @3xl:inset-x-0"
          style={{ top: `calc(100% + ${panelGap}px)` }}
        >
          <div
            ref={menuPanelRef}
            id={panelId}
            role="region"
            aria-label={items[currentIndex]?.label}
            className="pointer-events-auto w-full overflow-hidden"
          >
            <div
              ref={panelRef}
              className="w-full transform-gpu overflow-hidden rounded-2xl border border-border bg-popover p-5 text-popover-foreground shadow-[0_20px_60px_rgba(0,0,0,0.08)] @3xl:rounded-3xl @3xl:p-8"
            >
              <div ref={viewportRef} className="relative">
                <div
                  key={`current-${currentIndex}`}
                  ref={currentPaneRef}
                  className="relative w-full"
                >
                  {items[currentIndex]?.customContent || null}
                </div>

                {nextIndex !== NO_INDEX && hasDropdownContent(items[nextIndex]) && (
                  <div
                    key={`next-${nextIndex}`}
                    ref={nextPaneRef}
                    className="absolute top-0 left-0 w-full"
                  >
                    {items[nextIndex]?.customContent || null}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function MobileDirectionalMenu({ items }) {
  const panelId = useId()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(null)

  const containerRef = useRef(null)
  const toggleButtonRef = useRef(null)

  const closeMenu = () => {
    setIsMenuOpen(false)
    setActiveIndex(null)
  }

  // Trap focus across the toggle + panel while open, restore it on close.
  useFocusTrap({
    active: isMenuOpen,
    containerRef,
    initialFocusRef: toggleButtonRef,
    onEscape: closeMenu,
  })

  // Tapping outside closes
  useEffect(() => {
    if (!isMenuOpen) {
      return
    }

    const onPointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        closeMenu()
      }
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [isMenuOpen])

  const onToggleMenu = () => {
    setIsMenuOpen((currentValue) => {
      const nextValue = !currentValue

      if (!nextValue) {
        setActiveIndex(null)
      }

      return nextValue
    })
  }

  const onToggleSection = (index) => {
    setActiveIndex((currentValue) => (currentValue === index ? null : index))
  }

  return (
    <div ref={containerRef} className="flex items-center @lg:hidden">
      <button
        ref={toggleButtonRef}
        type="button"
        onClick={onToggleMenu}
        className="flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors duration-200 outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
        aria-expanded={isMenuOpen}
        aria-controls={panelId}
        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
      >
        {isMenuOpen ? (
          <CloseIcon className="h-5 w-5" />
        ) : (
          <MenuIcon className="h-6 w-6" />
        )}
      </button>

      <div
        id={panelId}
        inert={!isMenuOpen}
        className={`absolute inset-x-3 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border bg-popover text-popover-foreground shadow-lg transition-all duration-300 ease-in-out motion-reduce:transition-none ${
          isMenuOpen
            ? 'max-h-[80vh] overflow-y-auto border-border p-3 opacity-100'
            : 'pointer-events-none max-h-0 border-transparent p-0 opacity-0'
        }`}
      >
        <div className="flex flex-col">
          {items.map((item, index) => {
            const isOpen = activeIndex === index

            if (!hasDropdownContent(item)) {
              return (
                <a
                  key={item.label}
                  href={item.href ?? '#'}
                  className="rounded-lg px-3 py-4 text-sm font-semibold tracking-[0.14em] text-muted-foreground uppercase transition-colors duration-300 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              )
            }

            return (
              <section key={item.label} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => onToggleSection(index)}
                  className="flex w-full items-center justify-between gap-4 rounded-lg px-3 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                    {item.label}
                  </span>

                  <ChevronDownIcon
                    className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ease-in-out motion-reduce:rotate-0 motion-reduce:transition-none ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  inert={!isOpen}
                  className={`overflow-hidden transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                    isOpen ? 'max-h-240 px-3 pb-5 opacity-100' : 'max-h-0 px-3 opacity-0'
                  }`}
                >
                  {/* Panel grids collapse to one column on small screens */}
                  <div className="[&_.grid]:grid-cols-1">{item.customContent}</div>
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function DirectionalMenu({
  items = [],
  actions,
  activeColor,
  inactiveColor,
  panelGap = 20,
  closeDelay = 80,
  duration = 0.35,
  distance = 100,
  className = '',
}) {
  const config = useMemo(
    () => ({
      contentFadeDelay: CONTENT_FADE_DELAY,
      contentFadeDuration: CONTENT_FADE_DURATION,
      distance,
      duration,
      ease: MENU_EASE,
      fade: true,
      heightDuration: duration,
      heightEase: MENU_EASE,
    }),
    [distance, duration],
  )

  return (
    <header
      className={`@container relative z-50 w-full border-b border-border bg-background text-foreground ${className}`}
    >
      <div className="relative mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 @3xl:h-19 @3xl:px-6">
        <a
          href="/"
          aria-label="Home"
          className="relative z-60 flex shrink-0 items-center"
        >
          <Logo className="h-8 w-auto @3xl:h-10" aria-hidden="true" />
        </a>

        <DirectionalMegaMenu
          items={items}
          config={config}
          closeDelay={closeDelay}
          panelGap={panelGap}
          activeColor={activeColor}
          inactiveColor={inactiveColor}
        />

        <div className="flex items-center gap-2">
          {actions ? (
            <div className="hidden items-center gap-2 @3xl:flex">{actions}</div>
          ) : null}
          <MobileDirectionalMenu items={items} />
        </div>
      </div>
    </header>
  )
}

const settings = {
  duration: 0.35,
  distance: 100,
  closeDelay: 80,
  panelGap: 20,
  activeColor: '#0a0a0a',
  inactiveColor: '#737373',
}

const items = [
  { label: 'Expertise', customContent: <ExpertisePanel /> },
  { label: 'Methodologies', customContent: <MethodologiesPanel /> },
  { label: 'Verticals', customContent: <VerticalsPanel /> },
  { label: 'Impact', customContent: <ImpactPanel /> },
  { label: 'Studio', href: '#' },
]

const actions = (
  <>
    <a href="#" className="btn btn-primary">
      Engage
    </a>
    <LanguageSwitcher />
    <ThemeToggle />
  </>
)

export function Header(props) {
  const s = { ...settings, ...props }
  // Hex keeps a color picker in the Controls panel; until a color is changed,
  // the component's own theme-aware default is used.
  const themed = (key) => (s[key] === settings[key] ? undefined : s[key])

  return (
    <div className="@container w-full bg-background text-foreground">
      <DirectionalMenu
        items={items}
        actions={actions}
        duration={s.duration}
        distance={s.distance}
        closeDelay={s.closeDelay}
        panelGap={s.panelGap}
        activeColor={themed('activeColor')}
        inactiveColor={themed('inactiveColor')}
      />
    </div>
  )
}
