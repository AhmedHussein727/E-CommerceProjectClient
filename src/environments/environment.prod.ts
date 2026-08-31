// Values baked in at build time by `ng build --prod`.
//
// DEPLOYMENT: set apiUrl to the public address of the deployed API, including the
// trailing "/api/". The origin used here must also be listed in the API's
// Cors__AllowedOrigins setting, or the browser will block every request.
//
//   e.g. 'https://ecommerce-api.onrender.com/api/'
//
// Leave it as 'api/' only when the API serves this bundle from its own wwwroot,
// in which case the relative path resolves to the same origin.
export const environment = {
  production: true,
  apiUrl: 'api/',
  // Stripe *publishable* key - safe in the browser. Swap for the pk_live_... key
  // if this ever takes real payments; it is currently a test-mode key.
  stripePublishableKey: 'pk_test_51TMI0O1QZdpMZiZhRemKCOlKKvpMsAzsBWqR9HrAU8e2yTlo94UJxOgAtmNqOOJ5pbIgd8LxK8GlBcATsDLmX8Aa00KcfkYQUO'
};
