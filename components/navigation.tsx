'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import { navigationItems } from '@/content/navigation'

export function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const isHomePage = pathname === '/'
  const isProjectPage = pathname === '/projects' || pathname.startsWith('/projects/')

  useEffect(() => {
    if (!isHomePage) {
      return
    }

    const sections = navigationItems
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id)
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [isHomePage])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        document.getElementById('mobile-navigation-toggle')?.focus()
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  const sectionHref = (id: string) =>
    `${isHomePage ? '' : '/'}#${id}`

  const renderLinks = (mobile = false) =>
    navigationItems.map((item) => {
      const isActive = isHomePage
        ? activeSection === item.id
        : isProjectPage && item.id === 'projects'

      return (
        <a
          key={item.id}
          href={sectionHref(item.id)}
          aria-current={isActive ? 'location' : undefined}
          onClick={() => {
            setActiveSection(item.id)
            setIsOpen(false)
          }}
          className={`rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150 hover:bg-accent hover:text-accent-foreground focus-visible:outline-offset-2 ${
            isActive ? 'text-foreground' : 'text-muted-foreground'
          } ${mobile ? 'block w-full' : ''}`}
        >
          {item.label}
        </a>
      )
    })

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-background focus:px-4 focus:py-3 focus:text-foreground focus:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90">
        <div className="site-container">
          <div className="flex min-h-[var(--header-height)] items-center justify-between gap-4">
            <a
              href={sectionHref('home')}
              onClick={() => setActiveSection('home')}
              className="shrink-0 rounded-sm text-base font-semibold tracking-tight text-foreground focus-visible:outline-offset-4 sm:text-lg"
            >
              Bernard Ekoli
            </a>

            <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
              {renderLinks()}
            </nav>

            <div className="flex items-center gap-1">
              <ThemeToggle />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="lg:hidden"
                id="mobile-navigation-toggle"
                aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
                onClick={() => setIsOpen((open) => !open)}
              >
                {isOpen ? (
                  <X aria-hidden="true" className="size-5" />
                ) : (
                  <Menu aria-hidden="true" className="size-5" />
                )}
              </Button>
            </div>
          </div>

          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            hidden={!isOpen}
            className="border-t border-border py-3 lg:hidden"
          >
            <div className="flex flex-col gap-1">{renderLinks(true)}</div>
          </nav>
        </div>
      </header>
    </>
  )
}
