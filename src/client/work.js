/* Work apps: courier, driver, restaurant, taxi company, service partner and administrator.
   The page chooses the role with <meta name="tk-role">; every role installs as its own app. */
import './core/map.js';
import './roles/access.js';
import './roles/work.js';
import './roles/admin.js';
import './roles/alerts.js';
import { start } from './core/start.js';

start();
