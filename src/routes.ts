import { type RouteConfig, index, layout, route } from '@react-router/dev/routes'

export default [
  layout('layouts/SiteLayout.tsx', [
    index('pages/HomePage.tsx'),
    route('properties', 'pages/PropertiesPage.tsx'),
    route('properties/:slug', 'pages/PropertyDetailPage.tsx'),
    route('reviews', 'pages/ReviewsPage.tsx'),
    route('contact', 'pages/ContactPage.tsx'),
    route('*', 'pages/NotFoundPage.tsx'),
  ]),
] satisfies RouteConfig
