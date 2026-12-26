/* One entry per installable app. The build turns each into a page and a web app manifest. */
const apps = [
  {
    path: '',
    key: 'client',
    short: 'Мульти',
    title: 'Мульти: усе місто в одному застосунку',
    color: '#8fd3f5',
    bar: '#8fd3f5',
    bundle: 'customer',
  },
  { path: 'courier', key: 'courier', short: "Кур'єр", title: "Мульти Кур'єр", color: '#ff4a3d' },
  { path: 'driver', key: 'driver', short: 'Водій', title: 'Мульти Водій', color: '#1d1330' },
  { path: 'restaurant', key: 'restaurant', short: 'Ресторан', title: 'Мульти Ресторан', color: '#ffcf1a' },
  { path: 'taxi', key: 'taxi', short: 'Таксі', title: 'Мульти Таксі', color: '#35c4c0' },
  { path: 'partner', key: 'partner', short: 'Партнер', title: 'Мульти Партнер', color: '#2f6bff' },
  { path: 'admin', key: 'admin', short: 'Адмін', title: 'Мульти Адмін', color: '#ffffff' },
];

export { apps };
