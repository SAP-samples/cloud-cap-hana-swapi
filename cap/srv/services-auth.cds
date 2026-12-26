using { StarWarsFilm } from './film-service';
using { StarWarsPeople } from './people-service';
using { StarWarsPlanet } from './planet-service';
using { StarWarsSpecies } from './species-service';
using { StarWarsStarship } from './starship-service';
using { StarWarsVehicle } from './vehicle-service';
using { StarWarsShow } from './show-service';
using { StarWarsEpisode } from './episode-service';
using { DataService } from './data-service';

// ─── Showcase: Service-Level Access ──────────────────────────────────────────
// This is a learning/showcase project: the Star Wars domain services below are
// intentionally public (@requires: 'any') so learners can explore OData, REST,
// GraphQL, and Fiori previews out of the box without configuring auth.
// Do NOT treat @requires: 'any' as a production security baseline.
//
// Exception — DataService (/-data, used by /viewer):
// DataService can query every persisted table directly (dataSource=db), past
// the authorization of other services (including outbox and change-log tables).
// It therefore defaults to @requires: 'admin' (locally: mocked user 'alice'
// with an empty password, matching /data-inspector-ui/).
//
// To open DataService without login for local demos only, activate the opt-in
// 'open-viewer' profile:
//   npm run sqlite:open
//   # or: cds watch --profile sqlite,open-viewer --livereload false
//
// To restrict the domain services, change 'any' to:
//   'authenticated-user'        → any logged-in user
//   'Viewer'                    → only users with the Viewer role
//   ['Viewer', 'Editor']        → any user with at least one matching role
//
// Mock users for local development (add to package.json cds.[development].requires.auth):
//
//   "auth": {
//     "kind": "mocked",
//     "users": {
//       "viewer@test.com": { "roles": ["Viewer"] },
//       "editor@test.com": { "roles": ["Editor"] },
//       "admin@test.com":  { "roles": ["Admin", "Editor", "admin"] }
//     }
//   }
//
// Role matrix for this showcase:
//   Viewer  → read-only access to all domain services
//   Editor  → read + create/update People (the only writable entity)
//   Admin   → full access: read, create, update, and delete across domain services
//   admin   → built-in CAP mocked admin role (user 'alice') required for DataService
// ─────────────────────────────────────────────────────────────────────────────

annotate StarWarsFilm with @(requires: 'any');
annotate StarWarsPeople with @(requires: 'any');
annotate StarWarsPlanet with @(requires: 'any');
annotate StarWarsSpecies with @(requires: 'any');
annotate StarWarsStarship with @(requires: 'any');
annotate StarWarsVehicle with @(requires: 'any');
annotate StarWarsShow with @(requires: 'any');
annotate StarWarsEpisode with @(requires: 'any');

// Restricted by default — reads all DB tables directly.
// Override for zero-login local demos via --profile ...,open-viewer.
annotate DataService with @(requires: 'admin');

// ─── Showcase: Entity-Level Role Restrictions ─────────────────────────────────
// People is the only writable entity in this showcase (all others are @readonly).
//
// The @restrict annotation declares granular privileges per OData event.
// When the service above uses @requires: 'any', these become effective only for
// authenticated sessions. To fully enforce, change the service-level @requires
// to 'authenticated-user' (see comment above).
//
// To activate role-based access on People, uncomment the block below
// AND change StarWarsPeople @requires to 'authenticated-user':
//
//   annotate StarWarsPeople.People with @(restrict: [
//     { grant: 'READ' },                                        // Viewer: any user can read
//     { grant: ['CREATE', 'UPDATE'], to: ['Editor', 'Admin'] }, // Editor+Admin can write
//     { grant: 'DELETE', to: 'Admin' }                          // Admin-only deletes
//   ]);
//
// Instance-level restriction example (users can only modify their own records):
//   annotate StarWarsPeople.People with @(restrict: [
//     { grant: 'READ' },
//     { grant: ['UPDATE'], where: 'CreatedBy = $user' },
//     { grant: ['CREATE', 'DELETE'], to: 'Admin' }
//   ]);
