'use client'

import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Heart, Search } from 'lucide-react'
import { Button, ButtonLink } from '@/src/components/Button'
import type { ButtonSize, ButtonTone, ButtonVariant, IconPosition } from '@/src/components/Button'

const VARIANTS: ButtonVariant[] = ['text', 'elevated']
const TONES: ButtonTone[] = ['primary', 'neutral', 'inverse']
const SIZES: ButtonSize[] = ['sm', 'md', 'lg']
const ICON_POSITIONS: Array<IconPosition | 'none'> = ['start', 'end', 'none']

export default function ButtonShowcasePage() {
  if (process.env.NODE_ENV === 'production') {
    notFound()
  }

  return (
    <main
      className="mx-auto max-w-6xl space-y-12 px-6 py-12 md-typescale-body-medium text-ink"
      style={{ background: 'var(--color-background)', minHeight: '100vh' }}
    >
      <style>{`
        .visual-stable, .visual-stable *, .visual-stable *::before, .visual-stable *::after {
          transition: none !important;
          animation: none !important;
        }
        .visual-cell {
          padding: 16px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .visual-row {
          display: flex;
          gap: 12px;
          align-items: center;
          flex-wrap: wrap;
        }
        .visual-inverse-bg {
          background: linear-gradient(135deg, #22205F 0%, var(--grad-rose) 100%);
          border-radius: 12px;
        }
      `}</style>

      <header className="space-y-2">
        <h1 className="md-typescale-headline-small font-extrabold">Button Showcase</h1>
        <p className="text-muted">
          Dev-only matrix for the unified <code>Button</code> / <code>ButtonLink</code> primitive.
          Each cell is tagged with <code>data-visual</code> for Playwright element screenshots.
        </p>
      </header>

      <section data-visual="matrix-all" className="visual-stable space-y-10">
        {VARIANTS.map((variant) => (
          <div key={variant} className="space-y-4">
            <h2 className="md-typescale-title-medium font-bold">
              variant: <code>{variant}</code>
            </h2>
            {TONES.map((tone) => (
              <div
                key={`${variant}-${tone}`}
                data-visual={`matrix-${variant}-${tone}`}
                className={`visual-stable space-y-3 rounded-xl p-4 ${
                  tone === 'inverse' ? 'visual-inverse-bg text-white' : 'bg-surface-card-alt'
                }`}
              >
                <div className="md-typescale-label-large font-extrabold opacity-80">
                  tone: <code>{tone}</code>
                </div>
                {SIZES.map((size) => (
                  <div key={size} className="visual-row">
                    {ICON_POSITIONS.map((pos) => {
                      const id = `${variant}-${tone}-${size}-${pos}`
                      const Icon =
                        pos === 'start' ? ArrowRight : pos === 'end' ? ArrowLeft : null
                      return (
                        <span
                          key={id}
                          data-visual={`cell-${id}`}
                          className="visual-cell"
                        >
                          <Button
                            variant={variant}
                            tone={tone}
                            size={size}
                            icon={Icon ?? undefined}
                            iconPosition={pos === 'none' ? undefined : pos}
                            aria-label={pos === 'none' && !hasLabel(variant) ? 'Action' : undefined}
                          >
                            {pos === 'none' && hasLabel(variant) ? 'Button' : null}
                            {pos !== 'none' ? 'Button' : null}
                          </Button>
                        </span>
                      )
                    })}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </section>

      <section data-visual="overrides" className="visual-stable space-y-4">
        <h2 className="md-typescale-title-medium font-bold">Overrides</h2>
        <div className="visual-row bg-surface-card-alt p-4 rounded-xl">
          <span data-visual="override-textSize" className="visual-cell">
            <Button textSize="0.625rem">Small text</Button>
          </span>
          <span data-visual="override-textSize-token" className="visual-cell">
            <Button textSize="var(--md-sys-typescale-body-large-size)">Token text</Button>
          </span>
          <span data-visual="override-colors" className="visual-cell">
            <Button
              bgColor="#22205F"
              textColor="#F5CB5C"
              className="border border-divider"
            >
              Custom colors
            </Button>
          </span>
          <span data-visual="override-iconSize" className="visual-cell">
            <Button icon={ArrowLeft} iconSize={28}>
              Big icon
            </Button>
          </span>
          <span data-visual="override-radius" className="visual-cell">
            <Button className="rounded-md">Square radius</Button>
          </span>
        </div>
      </section>

      <section data-visual="states" className="visual-stable space-y-4">
        <h2 className="md-typescale-title-medium font-bold">States (elevated · primary · md)</h2>
        <div className="visual-row bg-surface-card-alt p-4 rounded-xl">
          <span data-visual="state-default" className="visual-cell">
            <Button>Default</Button>
          </span>
          <span data-visual="state-hover" className="visual-cell">
            <Button className="bg-accent-green-hover">Hover</Button>
          </span>
          <span data-visual="state-focus" className="visual-cell">
            <Button className="ring-2 ring-[var(--ring-brand)] ring-offset-2 ring-offset-[var(--color-background)]">
              Focus
            </Button>
          </span>
          <span data-visual="state-disabled" className="visual-cell">
            <Button disabled>Disabled</Button>
          </span>
          <span data-visual="state-loading" className="visual-cell">
            <Button className="active:scale-[0.98] opacity-90">Pressed</Button>
          </span>
        </div>
      </section>

      <section data-visual="icon-only" className="visual-stable space-y-4">
        <h2 className="md-typescale-title-medium font-bold">Icon-only</h2>
        <div className="visual-row bg-surface-card-alt p-4 rounded-xl">
          <span data-visual="icon-only-primary" className="visual-cell">
            <Button icon={Heart} aria-label="Like" />
          </span>
          <span data-visual="icon-only-neutral" className="visual-cell">
            <Button tone="neutral" icon={Search} aria-label="Search" />
          </span>
          <span data-visual="icon-only-inverse" className="visual-cell">
            <Button tone="inverse" icon={Heart} aria-label="Like" />
          </span>
        </div>
      </section>

      <section data-visual="links" className="visual-stable space-y-4">
        <h2 className="md-typescale-title-medium font-bold">ButtonLink</h2>
        <div className="visual-row bg-surface-card-alt p-4 rounded-xl">
          <span data-visual="link-primary" className="visual-cell">
            <ButtonLink href="#primary" icon={ArrowLeft}>
              Continue
            </ButtonLink>
          </span>
          <span data-visual="link-neutral" className="visual-cell">
            <ButtonLink href="#neutral" tone="neutral" icon={ArrowLeft}>
              Browse
            </ButtonLink>
          </span>
          <span data-visual="link-text" className="visual-cell">
            <ButtonLink href="#text" variant="text">
              Forgot password?
            </ButtonLink>
          </span>
          <span data-visual="link-disabled" className="visual-cell">
            <ButtonLink href="#disabled" disabled icon={ArrowLeft}>
              Unavailable
            </ButtonLink>
          </span>
        </div>
      </section>
    </main>
  )
}

function hasLabel(variant: ButtonVariant): boolean {
  return variant === 'elevated'
}
