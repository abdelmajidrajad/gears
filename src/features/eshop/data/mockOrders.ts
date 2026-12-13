import type { Order } from '../types'

export const MOCK_ORDERS: Order[] = [
    {
        id: 'GH-102341',
        clientName: 'أحمد يوسف',
        phone: '0790000001',
        city: 'عمّان',
        date: '2026-08-12',
        total: 53,
        status: 'delivered',
        items: [
            { id: 'book-1', title: 'كتاب الأدب المفرد', qty: 1, price: 18 },
            { id: 'book-3', title: 'الأربعين النووية', qty: 1, price: 12 },
            { id: 'kit-2', title: 'حقيبة الحافظ', qty: 1, price: 18 },
        ],
    },
    {
        id: 'GH-103128',
        clientName: 'سارة عبد الرحمن',
        phone: '0791112233',
        city: 'إربد',
        date: '2026-09-02',
        total: 70,
        status: 'delivered',
        items: [
            { id: 'book-5', title: 'تفسير ابن كثير', qty: 1, price: 65 },
        ],
    },
    {
        id: 'GH-104512',
        clientName: 'محمد عطية',
        phone: '0781234567',
        city: 'الزرقاء',
        date: '2026-09-18',
        total: 43,
        status: 'delivered',
        items: [
            { id: 'book-2', title: 'رياض الصالحين', qty: 1, price: 22 },
            { id: 'book-8', title: 'الرحيق المختوم', qty: 1, price: 16 },
        ],
    },
    {
        id: 'GH-105901',
        clientName: 'ليلى قاسم',
        phone: '0793334455',
        city: 'العقبة',
        date: '2026-09-25',
        total: 80,
        status: 'shipped',
        items: [
            { id: 'kit-1', title: 'حقيبة طالب العلم', qty: 1, price: 35 },
            { id: 'book-6', title: 'صحيح البخاري', qty: 1, price: 40 },
        ],
    },
    {
        id: 'GH-106243',
        clientName: 'إسلام الراشد',
        phone: '0795566778',
        city: 'الكرك',
        date: '2026-09-30',
        total: 45,
        status: 'processing',
        items: [
            { id: 'book-4', title: 'كتاب التوحيد', qty: 1, price: 20 },
            { id: 'kit-2', title: 'حقيبة الحافظ', qty: 1, price: 20 },
        ],
    },
    {
        id: 'GH-107812',
        clientName: 'حنين عبد الله',
        phone: '0797788990',
        city: 'جرش',
        date: '2026-10-04',
        total: 65,
        status: 'pending',
        items: [
            { id: 'book-9', title: 'زاد المعاد', qty: 1, price: 45 },
            { id: 'book-7', title: 'حصن المسلم', qty: 1, price: 0 },
        ],
    },
    {
        id: 'GH-108120',
        clientName: 'بكر التونسي',
        phone: '0799090112',
        city: 'السلط',
        date: '2026-10-07',
        total: 60,
        status: 'pending',
        items: [
            { id: 'kit-3', title: 'حقيبة الداعية', qty: 1, price: 55 },
        ],
    },
]
