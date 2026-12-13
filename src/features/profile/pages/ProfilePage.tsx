'use client'

import { useCallback, useMemo, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { NavBar } from '@/src/features/landing/components/NavBar'
import { useProfileData } from '../hooks/useProfileData'
import type { MockVariant, ProfileStats, ProfileStudent } from '../types'
import { BrowseCoursesButton } from '../components/BrowseCoursesButton'
import { CompletedCoursesSection } from '../components/CompletedCoursesSection'
import { CurrentCourseCard } from '../components/CurrentCourseCard'
import { EnrolledCoursesSection } from '../components/EnrolledCoursesSection'
import { ProfileError } from '../components/ProfileError'
import { ProfileHeader } from '../components/ProfileHeader'
import { ProfileSkeleton } from '../components/ProfileSkeleton'
import { QuickStatsGrid } from '../components/QuickStatsGrid'
import { StudentInfoCard } from '../components/StudentInfoCard'
import { WishlistSection } from '../components/WishlistSection'
import { PROFILE_HERO } from '../labels'
import { TabNavigation, type TabId } from '../components/TabNavigation'
import { ProfileHero } from '../components/ProfileHero'
import { FloatingActionButton } from '../components/FloatingActionButton'
import { ProfileEditModal } from '../components/ProfileEditModal'
import { OrdersPanel } from '@/src/features/eshop/components/orders/OrdersPanel'
import { EshopProvider } from '@/src/features/eshop/context/EshopContext'
import { CartDrawerProvider } from '@/src/features/eshop/context/CartDrawerContext'
import { CartDrawer } from '@/src/features/eshop/components/shared/CartDrawer'
import { FloatingCartButton } from '@/src/features/eshop/components/shop/FloatingCartButton'
import { MobileShopNav } from '@/src/features/eshop/components/shop/MobileShopNav'

const MOCK_VARIANTS: readonly MockVariant[] = [
    'full',
    'no-current',
    'empty-wishlist',
    'empty-enrolled',
    'missing-fields',
    'no-cert',
]

const TAB_IDS: TabId[] = ['learning', 'wishlist', 'certificates', 'completed', 'orders']

function readVariant(params: URLSearchParams): MockVariant {
    const value = params.get('mock')
    return MOCK_VARIANTS.includes(value as MockVariant) ? (value as MockVariant) : 'full'
}

function getDefaultTab(): TabId {
    return 'learning'
}

function readTab(params: URLSearchParams): TabId {
    const raw = params.get('tab')
    return TAB_IDS.includes(raw as TabId) ? (raw as TabId) : getDefaultTab()
}

export default function ProfilePage() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const variant = readVariant(searchParams)
    const fail = searchParams.get('mockFail') === '1'
    const initialTab = readTab(searchParams)

    const {
        status,
        data,
        retry,
        removeWishlistItem,
        removingId,
        removeError,
        clearRemoveError,
    } = useProfileData(variant, fail)

    const [activeTab, setActiveTab] = useState<TabId>(initialTab)
    const [editOpen, setEditOpen] = useState(false)
    const [studentOverride, setStudentOverride] = useState<ProfileStudent | null>(null)
    const tabRefs = useRef<Map<TabId, HTMLButtonElement>>(new Map())

    const stats = useMemo<ProfileStats | null>(() => {
        if (!data) return null
        return {
            enrolled: data.enrolled.length + data.completed.length + (data.currentCourse ? 1 : 0),
            completed: data.completed.length,
            certificates: data.completed.filter((course) => course.certificate).length,
            wishlist: data.wishlist.length,
        }
    }, [data])

    const effectiveStudent = studentOverride ?? data?.student ?? null

    const handleTabChange = useCallback(
        (id: TabId) => {
            setActiveTab(id)
            const params = new URLSearchParams(searchParams.toString())
            params.set('tab', id)
            router.replace(`?${params.toString()}`, { scroll: false })
        },
        [router, searchParams],
    )

    const handleEditOpen = useCallback(() => setEditOpen(true), [])
    const handleEditClose = useCallback(() => setEditOpen(false), [])

    const handleEditSave = useCallback((next: ProfileStudent) => {
        setStudentOverride(next)
    }, [])

    const handleEnterApp = useCallback(() => {
        router.push('/login')
    }, [router])

    return (
        <>
            <NavBar
                auth="guest"
                onEnterApp={handleEnterApp}
            />
            {status === 'error' ? (
                <ProfileError onRetry={retry} />
            ) : !data || !stats ? (
                <ProfileSkeleton />
            ) : (
                <>
                    <a
                        href="#main-content"
                        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:end-4 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-indigo focus:font-bold focus:shadow-lg"
                    >
                        {PROFILE_HERO.skipToContent}
                    </a>
                    <main id="main-content" className="profile-page min-h-screen bg-surface-page pb-24 pt-16">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            {effectiveStudent ? (
                                <>
                                    <div className="mt-6">
                                        <ProfileHero
                                            student={effectiveStudent}
                                            stats={stats}
                                            onEdit={handleEditOpen}
                                        />
                                    </div>
                                    <TabNavigation
                                        activeTab={activeTab}
                                        onTabChange={handleTabChange}
                                        tabRefs={tabRefs}
                                    />
                                </>
                            ) : (
                                <div className="mt-6">
                                    <ProfileHeader student={data.student} />
                                    <QuickStatsGrid stats={stats} />
                                    <StudentInfoCard student={data.student} />
                                </div>
                            )}

                            <div className="mt-6">
                                {activeTab === 'learning' && (
                                    <section
                                        id="tabpanel-learning"
                                        role="tabpanel"
                                        aria-labelledby="tab-learning"
                                        className="focus:outline-none"
                                    >
                                        {data.currentCourse && (
                                            <CurrentCourseCard course={data.currentCourse} />
                                        )}
                                        <EnrolledCoursesSection
                                            courses={data.enrolled}
                                            layout="carousel"
                                            className="mt-12"
                                        />
                                        <BrowseCoursesButton variant="static" />
                                    </section>
                                )}

                                {activeTab === 'wishlist' && (
                                    <section
                                        id="tabpanel-wishlist"
                                        role="tabpanel"
                                        aria-labelledby="tab-wishlist"
                                        className="focus:outline-none"
                                    >
                                        <WishlistSection
                                            items={data.wishlist}
                                            removingId={removingId}
                                            removeError={removeError}
                                            onRemove={(id) => {
                                                void removeWishlistItem(id)
                                            }}
                                            onClearError={clearRemoveError}
                                        />
                                    </section>
                                )}

                                {activeTab === 'certificates' && (
                                    <section
                                        id="tabpanel-certificates"
                                        role="tabpanel"
                                        aria-labelledby="tab-certificates"
                                        className="focus:outline-none"
                                    >
                                        <CompletedCoursesSection
                                            courses={data.completed}
                                            layout="grid"
                                            className="mt-6"
                                        />
                                    </section>
                                )}

                                {activeTab === 'completed' && (
                                    <section
                                        id="tabpanel-completed"
                                        role="tabpanel"
                                        aria-labelledby="tab-completed"
                                        className="focus:outline-none"
                                    >
                                        <CompletedCoursesSection
                                            courses={data.completed}
                                            layout="carousel"
                                            className="mt-6"
                                        />
                                    </section>
                                )}

                                {activeTab === 'orders' && (
                                    <section
                                        id="tabpanel-orders"
                                        role="tabpanel"
                                        aria-labelledby="tab-orders"
                                        className="focus:outline-none"
                                    >
                                        <EshopProvider>
                                            <CartDrawerProvider>
                                                <OrdersPanel />
                                                <CartDrawer />
                                                <FloatingCartButton />
                                                <MobileShopNav />
                                            </CartDrawerProvider>
                                        </EshopProvider>
                                    </section>
                                )}
                            </div>
                        </div>
                        <FloatingActionButton />
                    </main>
                    {effectiveStudent && (
                        <ProfileEditModal
                            open={editOpen}
                            student={effectiveStudent}
                            onClose={handleEditClose}
                            onSave={handleEditSave}
                        />
                    )}
                </>
            )}
        </>
    )
}
