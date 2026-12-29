/* One entry per installable app. The build turns each into a page and a web app manifest. */
const apps = [
  {
    path: '',
    key: 'client',
    short: 'MULTI',
    title: 'MULTI: your town in one app',
    color: '#8fd3f5',
    bar: '#8fd3f5',
    bundle: 'customer',
  },
  { path: 'courier', key: 'courier', short: 'Courier', title: 'MULTI Courier', color: '#ff4a3d' },
  { path: 'driver', key: 'driver', short: 'Driver', title: 'MULTI Driver', color: '#1d1330' },
  { path: 'restaurant', key: 'restaurant', short: 'Restaurant', title: 'MULTI Restaurant', color: '#ffcf1a' },
  { path: 'taxi', key: 'taxi', short: 'Taxi', title: 'MULTI Taxi', color: '#35c4c0' },
  { path: 'partner', key: 'partner', short: 'Partner', title: 'MULTI Partner', color: '#2f6bff' },
  { path: 'admin', key: 'admin', short: 'Admin', title: 'MULTI Admin', color: '#ffffff' },
];

export { apps };
