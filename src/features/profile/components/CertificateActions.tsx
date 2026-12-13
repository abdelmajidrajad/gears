import { useState } from 'react'
import { Download, Eye, Loader2 } from 'lucide-react'
import { CERTIFICATE, COMPLETED_COURSE } from '../labels'
import type { Certificate } from '../types'

type Props = {
    certificate: Certificate
    courseTitle: string
}

const DOWNLOAD_LATENCY_MS = 800

const BUTTON_BASE =
    'inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 md-typescale-label-medium font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'

export function CertificateActions({ certificate, courseTitle }: Props) {
    const [isDownloading, setIsDownloading] = useState(false)

    const handleDownload = () => {
        if (isDownloading) return
        setIsDownloading(true)
        window.setTimeout(() => {
            const anchor = document.createElement('a')
            anchor.href = certificate.downloadUrl
            anchor.download = certificate.fileName
            document.body.appendChild(anchor)
            anchor.click()
            anchor.remove()
            setIsDownloading(false)
        }, DOWNLOAD_LATENCY_MS)
    }

    return (
        <div className="grid grid-cols-2 gap-2">
            <a
                href={certificate.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={COMPLETED_COURSE.ariaPreview(courseTitle)}
                className={`${BUTTON_BASE} border border-white/25 bg-white/10 text-white hover:border-white/40 hover:bg-white/20`}
            >
                <Eye size={14} aria-hidden />
                {COMPLETED_COURSE.previewCta}
            </a>
            <button
                type="button"
                onClick={handleDownload}
                disabled={isDownloading}
                aria-label={COMPLETED_COURSE.ariaDownload(courseTitle)}
                className={`${BUTTON_BASE} bg-white text-brand-indigo hover:bg-white/90 disabled:cursor-wait disabled:opacity-75`}
            >
                {isDownloading ? (
                    <Loader2 size={14} aria-hidden className="animate-spin" />
                ) : (
                    <Download size={14} aria-hidden />
                )}
                {isDownloading ? CERTIFICATE.downloading : COMPLETED_COURSE.downloadCta}
            </button>
        </div>
    )
}
