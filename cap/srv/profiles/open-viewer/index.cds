using from '../../services-auth';
using { DataService } from '../../data-service';

// Opt-in profile for zero-login local demos of the /viewer data browser.
// Activate with: npm run sqlite:open
//            or: cds watch --profile sqlite,open-viewer --livereload false
//
// WARNING: DataService can read every persisted table directly (bypassing
// service-level authorization). Do NOT enable this profile in production.
annotate DataService with @(requires: 'any');
