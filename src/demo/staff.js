/* People who are already signed in when the demo opens. The tokens open nothing but the visitor's own browser. */
const STAFF = {
  restaurant: { id: 'r1', token: 'demo-restaurant' },
  courier: { id: 'c1', token: 'demo-courier' },
  driver: { id: 'd1', token: 'demo-driver' },
  taxi: { id: 't1', token: 'demo-taxi' },
  partner: { id: 'a1', token: 'demo-partner' },
  admin: { id: 'admin', token: 'demo-admin' },
};

// A customer with an address, so that the first order takes two taps
const VISITOR = {
  name: 'Alex Winter',
  phone: '+49 30 23125 900',
  addr: 'Gartenweg 14, 2nd floor',
  to: { lat: 51.7921, lng: 11.1532, text: 'Gartenweg 14' },
  A: { lat: 51.7889, lng: 11.1475, text: 'Marktplatz' },
  B: { lat: 51.7853, lng: 11.1538, text: 'Bahnhof' },
};

export { STAFF, VISITOR };
