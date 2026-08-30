// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  apiUrl: 'https://localhost:7275/api/',
  // Stripe *publishable* key - safe to ship to the browser, but it must differ
  // between environments so the production build does not run on test keys.
  stripePublishableKey: 'pk_test_51TMI0O1QZdpMZiZhRemKCOlKKvpMsAzsBWqR9HrAU8e2yTlo94UJxOgAtmNqOOJ5pbIgd8LxK8GlBcATsDLmX8Aa00KcfkYQUO'
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
