/* Every illustration is a photograph. Motion is a slow camera move, defined in photos.css. */
const SCENE = {
  city: 'town',
  night: 'night',
  taxi: 'taxi-evening',
  lift: 'garage',
  tire: 'tires',
  battery: 'jump',
  tow: 'tow',
  wash: 'wash',
  fuel: 'fuel',
  burger: 'burger',
  sushi: 'sushi',
  pizza: 'pizza',
  borsch: 'borsch',
  shop: 'shop',
  flowers: 'flowers',
  parcel: 'courier-flowers',
  barber: 'barber',
  pet: 'groom',
  plumb: 'handyman',
  volt: 'socket',
  drill: 'drill',
  clean: 'windows',
  laser: 'laser',
  boat: 'boat',
  grill: 'grill',
  fish: 'fishing',
  kids: 'kids',
  kart: 'kart',
  quest: 'quest',
  bowling: 'bowling',
  cinema: 'cinema',
  horse: 'horse',
  pottery: 'pottery',
  billiards: 'billiards',
  bikes: 'bikes',
  sup: 'sup',
  sauna: 'sauna',
  glamping: 'glamping',
  boardgames: 'boardgames',
  tour: 'tour',
  yoga: 'yoga',
  cooking: 'cooking',
  concert: 'concert',
  cafe: 'cafe',
  market: 'market',
  kitchen: 'kitchen',
  office: 'office',
  driver: 'driver',
  owner: 'owner',
  backpack: 'backpack',
  town: 'town',
};
const img = (name, alt = '') => `<img class="scene" src="img/${name}.webp" alt="${alt}" loading="lazy">`;
const scene = name => img(SCENE[name] || SCENE.city);

// A dish without its own photo gets a typical one of the same sort
const KIND = {
  roll: 'd-phil',
  set: 'd-set',
  bowl: 'kitchen',
  plate: 'kitchen',
  salad: 'd-caesar',
  pizza: 'd-marg',
  burger: 'd-classic',
  skewer: 'd-shashlik',
  fries: 'd-fries',
  potato: 'd-fries',
  vare: 'd-vareniki',
  bread: 'd-bread',
  milk: 'd-milk',
  eggs: 'd-eggs',
  water: 'd-water',
  cup: 'd-lemon',
};
const COFFEE = /латте|лате|еспресо|эспрессо|американо|капуч|флет|глясе|раф|лунго|допіо/i;
const dishName = i => {
  const kind = String(i.art || 'plate').split(':')[0];
  if (kind === 'cup' && COFFEE.test(i.name)) return 'd-cappuccino';
  if (kind === 'cup' && /какао/i.test(i.name)) return 'd-cocoa';
  return KIND[kind] || 'kitchen';
};
const dish = i => img(dishName(i));
// Several photographs that fade into one another
const show = names => `<div class="show">${names.map(scene).join('')}</div>`;

export { dish, img, scene, show };
