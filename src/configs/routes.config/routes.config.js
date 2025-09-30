import { lazy } from 'react'
import authRoute from './authRoute'
import othersRoute from './othersRoute'

export const publicRoutes = [...authRoute]

export const protectedRoutes = [
    {
        key: 'home',
        path: '/home',
        component: lazy(() => import('@/views/Home')),
        authority: [],
    },
    {
        key: 'rack',
        path: '/rack',
        component: lazy(() => import('@/views/pages/Rack')),
        authority: [],
    },

    {
        key: 'template',
        path: '/template',
        component: lazy(() => import('@/views/pages/Template')),
        authority: [],
    },

    {
        key: 'node',
        path: '/node',
        component: lazy(() => import('@/views/pages/Node')),
        authority: [],
    },
    {
        key: 'epaper',
        path: '/epaper',
        component: lazy(() => import('@/views/pages/Epaper')),
        authority: [],
    },
    {
        key: 'station',
        path: '/station',
        component: lazy(() => import('@/views/pages/Station')),
        authority: [],
    },
    {
        key: 'branch',
        path: '/branch',
        component: lazy(() => import('@/views/pages/Branch')),
        authority: [],
    },

    {
        key: 'user',
        path: '/user',
        component: lazy(() => import('@/views/pages/User')),
        authority: [],
    },

    {
        key: 'role',
        path: '/role',
        component: lazy(() => import('@/views/pages/Role')),
        authority: [],
    },

    {
        key: 'setting',
        path: '/setting',
        component: lazy(() => import('@/views/pages/Setting')),
        authority: [],
    },

    ...othersRoute,
]
