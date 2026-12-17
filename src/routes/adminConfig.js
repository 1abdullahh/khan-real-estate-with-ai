/**
 * Future `/admin` Route & Module Registry
 *
 * The current scope is strictly the public landing page.
 * No admin controls or links are rendered on the public site.
 * When implementing the separate `/admin` page, register its guarded route and modules here.
 */
export const ADMIN_ARCHITECTURE = {
  routePath: '/admin',
  requiresAuth: true,
  plannedModules: [
    'auth-login',
    'property-create-edit-delete',
    'property-image-uploads',
    'price-and-status-management',
    'location-and-category-taxonomy',
    'featured-listings-curator',
    'customer-inquiries-inbox',
  ],
};
