'use client'

import { notFound } from 'next/navigation'
import { Mail, Search } from 'lucide-react'
import { Input } from '@/src/components/Input'
import type { IconPosition, InputSize, InputVariant } from '@/src/components/Input'

const VARIANTS: InputVariant[] = ['text', 'elevated']
const SIZES: InputSize[] = ['sm', 'md', 'lg']
const ICON_POSITIONS: Array<IconPosition | 'none'> = ['prefix', 'suffix', 'none']

export default function InputShowcasePage() {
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
          min-width: 220px;
        }
        .visual-row {
          display: flex;
          gap: 16px;
          align-items: center;
          flex-wrap: wrap;
        }
      `}</style>

      <header className="space-y-2">
        <h1 className="md-typescale-headline-small font-extrabold">Input Showcase</h1>
        <p className="text-muted">
          Dev-only matrix for the unified <code>Input</code> primitive. Each cell is tagged with{' '}
          <code>data-visual</code> for Playwright element screenshots.
        </p>
      </header>

      <section data-visual="matrix-all" className="visual-stable space-y-10">
        {VARIANTS.map((variant) => (
          <div key={variant} className="space-y-4">
            <h2 className="md-typescale-title-medium font-bold">
              variant: <code>{variant}</code>
            </h2>
            {SIZES.map((size) => (
              <div
                key={`${variant}-${size}`}
                data-visual={`matrix-${variant}-${size}`}
                className="visual-stable space-y-3 rounded-xl p-4 bg-surface-card-alt"
              >
                <div className="md-typescale-label-large font-extrabold opacity-80">
                  size: <code>{size}</code>
                </div>
                <div className="visual-row">
                  {ICON_POSITIONS.map((pos) => {
                    const id = `${variant}-${size}-${pos}`
                    const Icon = pos === 'none' ? undefined : pos === 'prefix' ? Search : Mail
                    return (
                      <span key={id} data-visual={`cell-${id}`} className="visual-cell">
                        <Input
                          variant={variant}
                          size={size}
                          icon={Icon}
                          iconPosition={pos === 'none' ? undefined : pos}
                          placeholder="Placeholder"
                          defaultValue="Sample text"
                        />
                      </span>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        ))}
      </section>

      <section data-visual="overrides" className="visual-stable space-y-4">
        <h2 className="md-typescale-title-medium font-bold">Overrides</h2>
        <div className="visual-row bg-surface-card-alt p-4 rounded-xl">
          <span data-visual="override-textSize" className="visual-cell">
            <Input textSize="0.75rem" placeholder="Small text" defaultValue="Small text" />
          </span>
          <span data-visual="override-textSize-token" className="visual-cell">
            <Input
              textSize="var(--md-sys-typescale-body-large-size)"
              placeholder="Token text"
              defaultValue="Token text"
            />
          </span>
          <span data-visual="override-colors" className="visual-cell">
            <Input
              backgroundColor="#22205F"
              textColor="#F5CB5C"
              placeholder="Custom colors"
              defaultValue="Custom colors"
            />
          </span>
          <span data-visual="override-iconSize" className="visual-cell">
            <Input
              icon={Search}
              iconSize={28}
              placeholder="Big icon"
              defaultValue="Big icon"
            />
          </span>
        </div>
      </section>

      <section data-visual="states" className="visual-stable space-y-4">
        <h2 className="md-typescale-title-medium font-bold">States (text · md)</h2>
        <div className="visual-row bg-surface-card-alt p-4 rounded-xl">
          <span data-visual="state-default" className="visual-cell">
            <Input placeholder="Default" defaultValue="Default" />
          </span>
          <span data-visual="state-hover" className="visual-cell">
            <Input className="shadow-elevation-3" placeholder="Hover" defaultValue="Hover" />
          </span>
          <span data-visual="state-focus" className="visual-cell">
            <Input placeholder="Focus" defaultValue="Focus" />
          </span>
          <span data-visual="state-disabled" className="visual-cell">
            <Input disabled placeholder="Disabled" defaultValue="Disabled" />
          </span>
          <span data-visual="state-error" className="visual-cell">
            <Input hasError placeholder="Error" defaultValue="Error" />
          </span>
        </div>
      </section>
    </main>
  )
}
