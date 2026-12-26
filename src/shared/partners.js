/* Built-in catalogue. Partners approved later are stored in the database and merged over it. */
import { gut11 } from './gut11.js';
import { demoPartners } from './demo-partners.js';

const PARTNERS = [gut11, ...demoPartners];

export { PARTNERS };
