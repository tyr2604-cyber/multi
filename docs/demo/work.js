(()=>{var ta=Object.defineProperty;var na=(e,t)=>{for(var n in t)ta(e,n,{get:t[n],enumerable:!0})};var Ft=new WeakMap,d=(e,...t)=>{let n=Ft.get(e);return n||Ft.set(e,n=e.map(a=>a.replace(/\s*\n\s*/g,""))),n.reduce((a,i,l)=>a+t[l-1]+i)};var aa=[{id:"r1",kind:"food",name:"Bistro Lindenhof",tag:"Burgers and grill",scene:"burger",phone:"+49 30 23125 101",at:7,about:"Beef over an open flame, buns baked next door.",addr:"Lindenplatz 4",hours:"11:00\u201323:00",fee:2.9,min:12,eta:"30\u201345 min",tables:8,light:[["Classic burger",9.8],["BBQ burger",11.4],["Grill skewers",13.5]],items:[{id:"clas",name:"Classic burger",price:9.8,desc:"Beef 150 g, cheddar, tomato, lettuce",art:"burger",photo:"img/d-classic.webp",group:"Burger",hit:1},{id:"bbq",name:"BBQ burger",price:11.4,desc:"Beef 150 g, bacon, caramelised onion",art:"burger",photo:"img/d-bbq.webp",hit:1},{id:"skew",name:"Grill skewers",price:13.5,desc:"Pork neck, pickled onion, flatbread. 250 g",art:"skewer",photo:"img/d-shashlik.webp"},{id:"frie",name:"French fries",price:3.9,desc:"With a sauce of your choice. 150 g",art:"fries",photo:"img/d-fries.webp"},{id:"caeg",name:"Chicken Caesar",price:10.9,desc:"Grilled chicken, parmesan. 260 g",art:"salad",photo:"img/d-caesar.webp",group:"Caesar"}]},{id:"r2",kind:"food",name:"Forno Vecchio",tag:"Pizza",scene:"pizza",phone:"+49 30 23125 102",at:0,about:"The dough rests for 24 hours, the oven burns beech wood.",addr:"Marktplatz 3",hours:"11:30\u201322:30",fee:2.5,min:10,eta:"30\u201345 min",tables:8,light:[["Margherita",8.9],["Pizza salami",10.5],["Four cheeses",11.9]],items:[{id:"marg",name:"Margherita",price:8.9,desc:"Tomatoes, mozzarella, basil. 30 cm",art:"pizza",photo:"img/d-marg.webp",group:"Margherita",hit:1},{id:"sala",name:"Pizza salami",price:10.5,desc:"Spicy salami, mozzarella. 30 cm",art:"pizza",photo:"img/d-pepp.webp",hit:1},{id:"four",name:"Four cheeses",price:11.9,desc:"Mozzarella, gorgonzola, parmesan, cheddar. 30 cm",art:"pizza",photo:"img/d-four.webp"},{id:"caes",name:"Chicken Caesar",price:9.6,desc:"Romaine, chicken, parmesan, croutons. 280 g",art:"salad",photo:"img/d-caesar.webp",group:"Caesar"},{id:"lemo",name:"Homemade lemonade",price:3.8,desc:"Lemon and mint. 400 ml",art:"cup",photo:"img/d-lemon.webp"}]},{id:"r3",kind:"food",name:"Kaito Sushi",tag:"Sushi and rolls",scene:"sushi",phone:"+49 30 23125 103",at:2,about:"Rolled after you order, fresh rice every two hours.",addr:"Uferweg 12",hours:"12:00\u201322:00",fee:3.2,min:15,eta:"35\u201350 min",tables:8,light:[["Philadelphia",11.9],["California",10.9],["Green Dragon",13.5]],items:[{id:"phil",name:"Philadelphia",price:11.9,desc:"Salmon, cream cheese, cucumber. 8 pieces, 260 g",art:"roll",photo:"img/d-phil.webp",hit:1},{id:"cali",name:"California",price:10.9,desc:"Crab, avocado, tobiko. 8 pieces, 240 g",art:"roll",photo:"img/d-cali.webp"},{id:"drag",name:"Green Dragon",price:13.5,desc:"Eel, avocado, unagi sauce. 8 pieces, 280 g",art:"roll",photo:"img/d-dragon.webp"},{id:"set1",name:"Set for two",price:29.9,desc:"Three rolls and nigiri, 24 pieces, 760 g",art:"set",photo:"img/d-set.webp",hit:1},{id:"miso",name:"Miso soup",price:4.5,desc:"Tofu, seaweed, spring onion. 300 ml",art:"bowl",photo:"img/d-miso.webp",group:"Soup"}]},{id:"r4",kind:"food",name:"Omas K\xFCche",tag:"Home cooking",scene:"kitchen",phone:"+49 30 23125 104",at:5,about:"Family recipes, vegetables from the Saturday market.",addr:"Gartenweg 7",hours:"08:00\u201321:00",fee:2.5,min:10,eta:"25\u201340 min",tables:8,light:[["Chicken Kyiv with mash",12.9],["Potato pancakes",7.9],["Potato dumplings",8.9]],items:[{id:"kiew",name:"Chicken Kyiv with mash",price:12.9,desc:"Chicken fillet, herb butter. 350 g",art:"plate",photo:"img/d-kyiv.webp",hit:1},{id:"reib",name:"Potato pancakes",price:7.9,desc:"With sour cream. 5 pieces",art:"plate",photo:"img/d-deruny.webp"},{id:"mlsp",name:"Potato dumplings",price:8.9,desc:"Fried onion and sour cream. 12 pieces",art:"vare",photo:"img/d-vareniki.webp"},{id:"rote",name:"Beetroot soup",price:6.5,desc:"Beef, sour cream, dill. 400 ml",art:"bowl",photo:"img/d-borsch.webp",group:"Soup"},{id:"cher",name:"Cherry drink",price:2.9,desc:"Cherry and apple. 300 ml",art:"cup",photo:"img/d-kompot.webp"}]},{id:"r5",kind:"food",name:"Caf\xE9 Morgenrot",tag:"Coffee and cakes",scene:"cafe",phone:"+49 30 23125 105",at:1,about:"We roast on Tuesdays and bake every morning from five.",addr:"Schlossstra\xDFe 9",hours:"07:30\u201319:00",fee:2.2,min:8,eta:"20\u201335 min",tables:8,light:[["Cappuccino",3.4],["Cocoa with marshmallows",3.9],["Butter croissant",2.6]],items:[{id:"capp",name:"Cappuccino",price:3.4,desc:"Double espresso, 250 ml",art:"cup",photo:"img/d-cappuccino.webp",hit:1},{id:"coco",name:"Cocoa with marshmallows",price:3.9,desc:"300 ml",art:"cup",photo:"img/d-cocoa.webp"},{id:"croi",name:"Butter croissant",price:2.6,desc:"Baked this morning",art:"bread",photo:"img/d-croissant.webp",hit:1},{id:"chee",name:"Cheesecake",price:4.8,desc:"With berries",art:"plate",photo:"img/d-cheesecake.webp"},{id:"honi",name:"Honey cake",price:4.6,desc:"Twelve thin layers",art:"plate",photo:"img/d-medovik.webp"}]},{id:"s1",kind:"shop",name:"Marktkorb",tag:"Groceries",scene:"shop",phone:"+49 30 23125 151",at:4,about:"We pick your groceries by hand and give them to the courier.",addr:"Hauptstra\xDFe 18",hours:"07:00\u201321:00",fee:2.9,min:15,eta:"40\u201360 min",light:[["Rye bread",3.6],["Fresh milk",1.6],["Free-range eggs",3.4]],items:[{id:"brot",name:"Rye bread",price:3.6,desc:"500 g loaf",art:"bread",photo:"img/d-bread.webp"},{id:"milk",name:"Fresh milk",price:1.6,desc:"1 l, 3.8%",art:"milk",photo:"img/d-milk.webp"},{id:"eggs",name:"Free-range eggs",price:3.4,desc:"10 pieces",art:"eggs",photo:"img/d-eggs.webp"},{id:"pota",name:"Potatoes",price:1.9,desc:"Per 1 kg",art:"potato",photo:"img/d-potato.webp"},{id:"watr",name:"Still water",price:.9,desc:"1.5 l",art:"water",photo:"img/d-water.webp"}]},{id:"t1",kind:"taxi",name:"Taxi Altstadt",tag:"Largest fleet",scene:"taxi",phone:"+49 30 23125 201",color:"#f3e9c9",base:4.5,km:2.4,wait:4,about:"Fastest pickup in the centre."},{id:"t2",kind:"taxi",name:"Flussfunk",tag:"Best value for short trips",scene:"taxi",phone:"+49 30 23125 202",color:"#6fc4f2",base:3.6,km:2.7,wait:7,about:"A low base fare for short rides."},{id:"t3",kind:"taxi",name:"Komet Mobil",tag:"Child seats",scene:"taxi",phone:"+49 30 23125 203",color:"#ff7a59",base:5.2,km:2.1,wait:6,about:"Best value on longer rides, child seats available."},{id:"a1",kind:"auto",name:"Werkstatt Brandt",tag:"Full-service garage",scene:"lift",phone:"+49 30 23125 301",at:9,mode:"visit",about:"We show you the worn part and agree the price first.",addr:"Industrieweg 5",hours:"08:00\u201318:00",items:[{id:"diag",name:"Suspension check",price:45,desc:"Lift, inspection, list of work. 40 minutes"},{id:"oil",name:"Oil and filter change",price:59,desc:"Labour only, 30 minutes"},{id:"brak",name:"Front brake pads",price:95,desc:"Labour per axle, 1 hour"}]},{id:"a2",kind:"auto",name:"Reifen 24",tag:"Tyre service",scene:"tire",phone:"+49 30 23125 302",at:11,mode:"visit",about:"Punctures are fixed right away, without booking.",addr:"Ringstra\xDFe 2",hours:"07:00\u201320:00",items:[{id:"swap",name:"Tyre change, 4 wheels",price:49,desc:"Fitting and balancing"},{id:"punc",name:"Puncture repair",price:18,desc:"While you wait"}]},{id:"a3",kind:"auto",name:"Startklar",tag:"Mobile car electrician",scene:"battery",phone:"+49 30 23125 303",at:6,mode:"call",about:"Comes to you when the car will not start.",hours:"07:00\u201322:00",items:[{id:"jump",name:"Jump start",price:39,desc:"We bring our own booster"},{id:"batt",name:"Battery replacement",price:35,desc:"Labour; battery sold separately"}]},{id:"a4",kind:"auto",name:"Abschleppdienst Nord",tag:"Tow truck",scene:"tow",phone:"+49 30 23125 304",at:11,mode:"call",about:"Usually there within half an hour.",hours:"00:00\u201300:00",items:[{id:"town",name:"Tow within town",price:119,desc:"Up to 10 km"},{id:"land",name:"Tow outside town",price:2.9,desc:"Per kilometre",unit:"km"}]},{id:"a5",kind:"auto",name:"Glanzwerk",tag:"Car wash",scene:"wash",phone:"+49 30 23125 305",at:10,mode:"visit",about:"Hand wash with filtered water.",addr:"Uferweg 40",hours:"08:00\u201319:00",items:[{id:"body",name:"Exterior wash",price:19,desc:"20 minutes"},{id:"full",name:"Inside and out",price:49,desc:"1.5 hours"}]},{id:"u1",kind:"care",name:"Blumen Pfingstrose",tag:"Flowers with delivery",scene:"flowers",phone:"+49 30 23125 401",at:0,mode:"call",about:"Bouquets are tied after you order.",addr:"Marktplatz 11",hours:"08:00\u201319:00",items:[{id:"seas",name:"Seasonal bouquet",price:24,desc:"Card included"},{id:"rose",name:"Eleven roses",price:39,desc:"60 cm"}]},{id:"u2",kind:"care",name:"Botengang",tag:"Parcels and documents",scene:"parcel",phone:"+49 30 23125 402",at:7,mode:"call",about:"Picked up within the hour.",hours:"08:00\u201320:00",items:[{id:"docu",name:"Documents",price:7.5,desc:"Across town"},{id:"parc",name:"Parcel up to 10 kg",price:12,desc:"Across town"}]},{id:"u3",kind:"care",name:"Salon Locke",tag:"Hairdresser",scene:"barber",phone:"+49 30 23125 403",at:5,mode:"visit",about:"Haircuts for adults and children.",addr:"Gartenweg 2",hours:"09:00\u201319:00",items:[{id:"hair",name:"Haircut",price:29,desc:"45 minutes"},{id:"kids",name:"Children\u2019s haircut",price:18,desc:"30 minutes"}]},{id:"u4",kind:"care",name:"Pfote",tag:"Pet grooming",scene:"pet",phone:"+49 30 23125 404",at:4,mode:"visit",about:"Calm handling, one dog at a time.",addr:"Hauptstra\xDFe 31",hours:"09:00\u201318:00",items:[{id:"groo",name:"Full grooming",price:45,desc:"Wash, cut, claws"}]},{id:"h1",kind:"home",name:"Rohr & Ventil",tag:"Plumber",scene:"plumb",phone:"+49 30 23125 501",at:3,mode:"call",about:"The price is agreed before work starts.",hours:"07:00\u201321:00",items:[{id:"leak",name:"Fix a leak",price:69,desc:"First hour"},{id:"tap",name:"Replace a tap",price:59,desc:"Your tap or ours"}]},{id:"h2",kind:"home",name:"Elektro Volt",tag:"Electrician",scene:"volt",phone:"+49 30 23125 502",at:6,mode:"call",about:"Certified, with a written report.",hours:"08:00\u201320:00",items:[{id:"sock",name:"Socket or switch",price:35,desc:"Per point"},{id:"lamp",name:"Hang a lamp",price:45,desc:"Up to 3 m"}]},{id:"h3",kind:"home",name:"Meister Paul",tag:"Handyman by the hour",scene:"drill",phone:"+49 30 23125 503",at:1,mode:"call",about:"Shelves, doors, furniture: one visit, one list.",hours:"08:00\u201320:00",items:[{id:"hour",name:"Handyman",price:42,desc:"Own tools",unit:"hour"},{id:"shel",name:"Furniture assembly",price:55,desc:"Per item"}]},{id:"h4",kind:"home",name:"Klarblick",tag:"Cleaning",scene:"clean",phone:"+49 30 23125 504",at:4,mode:"call",about:"The same person every time, if you like.",hours:"08:00\u201318:00",items:[{id:"room",name:"One room",price:39,desc:"Up to 25 m\xB2"},{id:"wind",name:"Window",price:9,desc:"Both sides"}]},{id:"f1",kind:"fun",name:"Boule & Bowling",tag:"Bowling",scene:"bowling",phone:"+49 30 23125 601",at:7,mode:"visit",about:"Six lanes and a small kitchen.",addr:"Hauptstra\xDFe 44",hours:"14:00\u201323:00",items:[{id:"lane",name:"Lane for an hour",price:24,desc:"Up to 6 people"}]},{id:"f2",kind:"fun",name:"Lichtspielhaus",tag:"Cinema",scene:"cinema",phone:"+49 30 23125 602",at:0,mode:"visit",about:"One screen, original versions on Tuesdays.",addr:"Marktplatz 8",hours:"15:00\u201323:00",items:[{id:"tick",name:"Ticket",price:9.5,desc:"Any seat"}]},{id:"f3",kind:"fun",name:"Reiterhof Hufeisen",tag:"Horse riding",scene:"horse",phone:"+49 30 23125 603",at:11,mode:"visit",about:"Quiet horses for beginners.",addr:"Ringstra\xDFe 90",hours:"09:00\u201318:00",items:[{id:"ride",name:"One-hour ride",price:38,desc:"With a guide",unit:"person"}]},{id:"f4",kind:"fun",name:"Tonwerk",tag:"Pottery workshop",scene:"pottery",phone:"+49 30 23125 604",at:5,mode:"visit",about:"Your cup is fired and ready in a week.",addr:"Gartenweg 15",hours:"10:00\u201320:00",items:[{id:"clas",name:"Two-hour class",price:45,desc:"Clay and firing included",unit:"person"}]},{id:"f5",kind:"fun",name:"Stille Bucht",tag:"Paddleboards and boats",scene:"sup",phone:"+49 30 23125 605",at:10,mode:"visit",about:"Open from April to October.",addr:"Uferweg 1",hours:"09:00\u201320:00",items:[{id:"sup",name:"Paddleboard, 1 hour",price:15,desc:"Vest and dry bag"},{id:"boat",name:"Rowing boat, 1 hour",price:18,desc:"Up to 3 people"}]},{id:"f6",kind:"fun",name:"Radhaus",tag:"Bike rental",scene:"bikes",phone:"+49 30 23125 606",at:3,mode:"visit",about:"City bikes, e-bikes and children\u2019s seats.",addr:"Lindenplatz 1",hours:"08:00\u201320:00",items:[{id:"city",name:"City bike, one day",price:14,desc:"Helmet and lock"},{id:"ebik",name:"E-bike, one day",price:32,desc:"Range about 80 km"}]},{id:"f7",kind:"fun",name:"Aufguss",tag:"Sauna",scene:"sauna",phone:"+49 30 23125 607",at:2,mode:"visit",about:"Wood-fired, with a river plunge.",addr:"Uferweg 22",hours:"12:00\u201323:00",items:[{id:"even",name:"Evening ticket",price:22,desc:"Three hours, towel included",unit:"person"}]},{id:"f8",kind:"fun",name:"Sternenlager",tag:"Glamping",scene:"glamping",phone:"+49 30 23125 608",at:11,mode:"visit",about:"Four tents at the edge of the forest.",addr:"Ringstra\xDFe 120",hours:"10:00\u201320:00",items:[{id:"nigh",name:"One night",price:89,desc:"Two people, breakfast"}]},{id:"f9",kind:"fun",name:"Raum 13",tag:"Escape room",scene:"quest",phone:"+49 30 23125 609",at:5,mode:"visit",about:"Two rooms for 2 to 6 people.",addr:"Schlossstra\xDFe 13",hours:"12:00\u201322:00",items:[{id:"team",name:"One room, 60 minutes",price:79,desc:"Per team"}]},{id:"f10",kind:"fun",name:"Stadtgefl\xFCster",tag:"Guided walks",scene:"tour",phone:"+49 30 23125 610",at:0,mode:"visit",about:"For people who have just moved in.",addr:"Marktplatz 1",hours:"10:00\u201318:00",items:[{id:"walk",name:"Two-hour walk",price:12,desc:"Small group",unit:"person"}]},{id:"f11",kind:"fun",name:"Yoga im Park",tag:"Yoga",scene:"yoga",phone:"+49 30 23125 611",at:3,mode:"visit",about:"Mats are provided.",addr:"Lindenplatz 7",hours:"08:00\u201320:00",items:[{id:"less",name:"One class",price:11,desc:"All levels",unit:"person"}]},{id:"f12",kind:"fun",name:"Kleinkunstkeller",tag:"Live music",scene:"concert",phone:"+49 30 23125 612",at:3,mode:"visit",about:"Forty seats and a very old piano.",addr:"Schlossstra\xDFe 3",hours:"18:00\u201323:00",items:[{id:"seat",name:"Seat at a table",price:14,desc:"Thursday to Saturday",unit:"person"}]}],Kt=aa.map(e=>({...e,demo:1}));var Rt={food:{one:"Restaurant",many:"Restaurants",route:"restaurant",title:"Restaurant workspace"},shop:{one:"Shop",many:"Shops",route:"restaurant",title:"Shop workspace"},courier:{one:"Courier",many:"Couriers",route:"courier",title:"Courier app"},driver:{one:"Driver",many:"Drivers",route:"driver",title:"Driver app"},taxi:{one:"Taxi company",many:"Taxi companies",route:"taxi-company",title:"Taxi company workspace"},auto:{one:"Car service",many:"Car services",route:"service",title:"Car service workspace"},fun:{one:"Leisure",many:"Entertainment",route:"organizer",title:"Organiser workspace"},care:{one:"Services",many:"Services",route:"helper",title:"Services workspace"},home:{one:"Handyman",many:"Handymen",route:"master",title:"Handyman workspace"}},Wt={restaurant:["food","shop"],courier:["courier"],driver:["driver"],taxi:["taxi"],partner:["auto","home","care","fun"]},st={delivery:["new","cooking","ready","onway","done"],pickup:["new","cooking","ready","done"],table:["new","accepted","done"],ride:["new","accepted","arrived","riding","done"],visit:["new","accepted","working","done"],call:["new","accepted","onway","working","done"]},ot={new:"Awaiting confirmation",accepted:"Confirmed",cooking:"Being prepared",ready:"Ready",onway:"On the way",arrived:"The car has arrived",riding:"On the road",working:"In progress",done:"Completed",rejected:"Declined",cancelled:"Cancelled"},Ht={accepted:"Accept",cooking:"Accept",ready:"Ready",onway:"On my way",arrived:"I have arrived",riding:"Let's go",working:"Start work",done:"Finish"},me={delivery:"Delivery",pickup:"Pickup",table:"Table",ride:"Ride",visit:"Booking",call:"Home visit"},ge={cash:"Cash",transfer:"Bank transfer"},Ua=[["Market Square",200,120],["Old Park",90,60],["Riverside",330,60],["Hospital",90,180],["Main Street",200,200],["Garden Lane",140,120],["Primary School",260,160],["Castle Street",260,120],["Bus station",330,200],["Industrial Estate",60,240],["Boat Rental",370,120],["Ring road",370,260]].map(([e,t,n])=>({name:e,x:t,y:n})),Ae={eco:["Economy",1],comf:["Comfort",1.3],van:["Minivan",1.6]},ia=(e,t)=>{let n=Math.PI/180,a=Math.sin((t.lat-e.lat)*n/2)**2+Math.cos(e.lat*n)*Math.cos(t.lat*n)*Math.sin((t.lng-e.lng)*n/2)**2;return 12742*Math.asin(Math.sqrt(a))},jt=(e,t)=>Math.max(1,Math.round(ia(e,t)*13)/10),Gt=(e,t,n)=>Math.round((+e.base+e.km*t)*Ae[n][1]*10)/10;var dt=e=>Math.round(e*100)/100;function Fe(e){let t=st[e.mode],n=t[t.indexOf(e.status)+1];return n?{next:n,by:e.mode==="ride"||e.mode==="delivery"&&!e.self&&(n==="onway"||n==="done")?"courier":"partner"}:null}var te=e=>e.mode==="delivery"?dt((e.items||[]).reduce((t,n)=>t+n.price*n.n,0)):e.total,Ke=e=>e.mode==="ride"?e.courier:e.pid;var _a=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Berlin",hour:"2-digit",minute:"2-digit"});var x=e=>["done","rejected","cancelled"].includes(e.status);var Re=navigator.userAgent,Pe=/iPhone|iPad|iPod/.test(Re)||/Macintosh/.test(Re)&&navigator.maxTouchPoints>1?"ios":/Android/.test(Re)?"android":"desktop",Ut=/Instagram|FBAN|FBAV|Telegram|Viber|Line\//.test(Re),Ce=matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0;Object.assign(document.documentElement.dataset,{os:Pe,app:Ce?"1":"0"});var s=(()=>{let e={partners:{},apps:{},orders:{},conf:{},pos:{},busy:[],reviews:[],hide:[],ver:"",setup:!1},t=[],n={get(p,f){try{return JSON.parse(localStorage.getItem("tk-"+p))??f}catch{return f}},remove(p){try{localStorage.removeItem("tk-"+p)}catch{}},set(p,f){try{localStorage.setItem("tk-"+p,JSON.stringify(f))}catch{}}},a=p=>Array.from(crypto.getRandomValues(new Uint8Array(p)),f=>"abcdefghjkmnpqrstuvwxyz23456789"[f%31]).join(""),i=n.get("cid");i||n.set("cid",i=a(26));let l=document.querySelector('meta[name="tk-role"]')?.content||"",c="ses-"+l,h=l?n.get(c,null):null,$,y=()=>{clearTimeout($),$=setTimeout(()=>t.forEach(p=>p()),30)},z=(p,f)=>Object.assign(Error(p),{user:!0,code:f}),g,D,m=()=>{if(g&&D===e.partners)return g;let p={};Kt.forEach(T=>p[T.id]=T);for(let T in e.partners)p[T]={...p[T],...e.partners[T],id:T};D=e.partners;let f=new Set(e.hide);return g=Object.values(p).filter(T=>!f.has(T.id))},M=p=>m().find(f=>f.id===p),b=p=>Object.entries(p).map(([f,T])=>({...T,id:f})).sort((f,T)=>T.ts-f.ts),u=()=>b(e.orders),E=()=>b(e.apps),En=()=>({title:"What do you need today?",city:"",center:null,fee:10,demo:!0,...e.conf}),Ln=p=>e.reviews.filter(f=>f.pid===p||f.by===p),Dn=(p,f,T)=>{let[F,Z]=String(T).split(":"),Oe=Math.floor((F*60+ +Z)/30),Ot=new Set;return e.busy.forEach(Vn=>{let[Jn,Qn,Xn,ea]=Vn.split("|");Jn===p&&Qn===f&&Math.abs(ea-Oe)<4&&Ot.add(+Xn)}),[...Ot]};async function G(p,f,T={}){let F={"x-client":i};h?.token&&(F.authorization="Bearer "+h.token);let Z;try{Z=await fetch("api/"+p,f instanceof Blob?{method:"POST",headers:{...F,"content-type":f.type},body:f}:f?{method:"POST",headers:{...F,"content-type":"application/json"},body:JSON.stringify(f)}:{headers:F,signal:T.signal})}catch{throw z("No connection. Check the internet and try again.",0)}let Oe=await Z.json().catch(()=>({}));if(Z.status===401&&h?.token&&(h=null,n.set(c,null),y()),!Z.ok)throw z(Oe.error||"The server did not respond, please try again",Z.status);return Oe}let De,X=()=>De||=(async()=>{try{Object.assign(e,await G("state")),n.set("cache",{partners:Object.fromEntries(Object.entries(e.partners).map(([p,f])=>[p,{...f,pay:void 0}])),conf:e.conf,hide:e.hide}),y()}finally{De=null}})(),Te=async()=>{for(;De;)await De.catch(()=>{});await X(),Et()},xt=()=>h||u().some(p=>p.mine&&!x(p))||E().some(p=>p.status==="pending"),rt,zt=p=>new Promise(f=>{rt=f,setTimeout(f,p)}),Et=()=>{xt()&&rt?.()},On=()=>l==="admin"?m().some(p=>p.online):!l&&u().some(p=>p.mine&&p.courier&&!x(p)),Lt;async function Fn(){let p=0;for(;;){document.hidden&&!h&&(await new Promise(f=>document.addEventListener("visibilitychange",f,{once:!0})),await X().catch(()=>{}));try{if(xt()){Lt=new AbortController;let{ver:f}=await G("wait?v="+encodeURIComponent(e.ver),null,{signal:Lt.signal});(f!==e.ver||On())&&await X()}else await zt(6e4),document.hidden||await X();p=0}catch{await zt(Math.min(3e4,2e3*2**p++)),e.ver||await X().catch(()=>{})}}}let Kn=(async()=>{let p=n.get("cache",null);p&&Object.assign(e,p),y(),await X().catch(()=>{}),Fn()})();document.addEventListener("visibilitychange",()=>{document.hidden||X().then(Et,()=>{})}),addEventListener("online",()=>X().then(()=>rt?.(),()=>{}));let Rn=async(p,f,T)=>{try{await G("write",{col:p,id:f,patch:T})}finally{await Te().catch(()=>{})}},Wn=async p=>{let f=await G("order",p);return await Te().catch(()=>{}),f.id},Dt=async p=>{h={id:p.id||"admin",token:p.token},n.set(c,h),await Te()},Hn=async p=>Dt(await G("login",p)),jn=async p=>Dt(await G("setup",p)),Gn=async()=>{await G("logout",{}).catch(()=>{}),h=null,n.set(c,null),e.orders={},await Te().catch(()=>{})},Un=async(p,f)=>{let T=await G(p,f);return await Te().catch(()=>{}),T},_n=()=>{for(;;){let p=String(1e5+crypto.getRandomValues(new Uint32Array(1))[0]%9e5);if(!/(\d)\1\1/.test(p))return p}};async function qn(p){let f=await createImageBitmap(p).catch(()=>{throw z("Could not open the photo. JPEG, PNG and WebP will work.")}),T=Math.min(1,1e3/Math.max(f.width,f.height)),F=document.createElement("canvas");return F.width=Math.round(f.width*T),F.height=Math.round(f.height*T),F.getContext("2d").drawImage(f,0,0,F.width,F.height),(await G("photo",await new Promise(Z=>F.toBlob(Z,"image/jpeg",.8)))).url}let Zn=p=>/^(\/photos\/[\w.-]+|img\/[\w-]+\.webp)$/.test(p||"")?p:"";async function Yn(){if(!("serviceWorker"in navigator)||!("PushManager"in globalThis))throw z(Pe==="ios"&&!Ce?"On iPhone, add the app to the Home Screen first and open it from the icon.":"This browser cannot send notifications.");if(await Notification.requestPermission()!=="granted")throw z("Notifications are blocked. Allow them in the browser settings.");let p=await navigator.serviceWorker.ready,{key:f}=await G("vapid"),T=Uint8Array.from(atob(f.replace(/-/g,"+").replace(/_/g,"/")),Z=>Z.charCodeAt(0)),F=await p.pushManager.getSubscription()||await p.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:T});await G("sub",{endpoint:F.endpoint}),n.set("push-"+l,1)}return{ROLE:l,ready:Kn,ls:n,partners:m,partner:M,apps:E,orders:u,conf:En,reviews:Ln,busy:Dn,write:Rn,create:Wn,login:Hn,setup:jn,logout:Gn,post:Un,newPin:_n,upload:qn,photo:Zn,pushOn:Yn,pushIs:()=>!!n.get("push-"+l,0)&&globalThis.Notification?.permission==="granted",api:G,pull:X,D:e,mine:p=>!!p.mine,on:p=>t.push(p),get ses(){return h}}})();var se=(e,t,n,a,i,l=0,c="",h="")=>`<rect x="${e}" y="${t}" width="${n}" height="${a}" rx="${l}" fill="${i}"${c&&` class="${c}"`}${h&&` style="${h}"`}/>`,lt=(e,t,n,a,i="",l="")=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${a}"${i&&` class="${i}"`}${l&&` style="${l}"`}/>`,Me=(e,t,n="",a="")=>`<path d="${e}" fill="${t}"${n&&` class="${n}"`} ${a}/>`,re=(e,t,n,a="",i="")=>`<path d="${e}" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"${a&&` class="${a}"`} ${i}/>`,ra=(e,t,n,a=1)=>`<g transform="translate(${e} ${t}) scale(${a})">${n}</g>`,_t=(e,t)=>Array.from({length:e},(n,a)=>t(a)).join(""),Be="#1d1330",We=(e,t=0,n=12)=>ra(e,t,`<g class="spin">${lt(0,0,n,"#241b33")}${lt(0,0,n*.55,"#d9dbe6")}${re(`M${-n*.45} 0H${n*.45}M0 ${-n*.45}V${n*.45}`,"#8a8da3",2)}</g>`),sa=e=>Me("M-62-10c-2-14 4-20 16-22l12-2c10-16 20-22 34-22h14c14 0 24 8 32 21l12 3c8 2 10 8 9 22z",e)+Me("M-62-10h129v3a4 4 0 0 1-4 4H-58a4 4 0 0 1-4-4z","#0002")+Me("M-25-34c7-11 14-15 25-15h2v15z","#cfeefd")+Me("M8-49h7c10 0 16 5 23 15H8z","#cfeefd")+se(62,-26,6,7,"#fff3b0",2)+se(-63,-26,5,7,"#ff5a4d",2)+re("M5-32V-12","#0002",2),qt=(e,t)=>sa(e)+(t?se(-10,-66,26,11,"#fff",3)+_t(4,n=>se(-8+n*6,-63,3,5,Be))+_t(9,n=>se(-52+n*12,-20,6,5,Be)):"")+We(-34,-3)+We(38,-3),Zt=()=>re("M-20-4L-6-22H14L26-4","#ff4a3d",7)+re("M22-6L14-42H22",Be,4)+se(-34,-50,28,26,"#ffcf1a",4)+se(-34,-40,28,4,Be)+re("M0-24L2-44","#2f6bff",13)+re("M3-42L16-36","#2f6bff",6)+re("M0-24L12-20V-8",Be,7)+lt(4,-58,9,"#f2b98d")+Me("M-6-59a10 10 0 0 1 20 0z","#ff4a3d")+We(-22,-3,10)+We(27,-3,10);var V={};na(V,{F:()=>o,S:()=>w,acts:()=>O,area:()=>Q,art:()=>mt,draw:()=>I,empty:()=>j,esc:()=>r,go:()=>hn,hooks:()=>_e,ico:()=>N,inp:()=>v,items:()=>be,money:()=>A,need:()=>C,open:()=>_,phoneOr:()=>fa,pic:()=>Ze,receipt:()=>ft,render:()=>Ye,route:()=>gt,seg:()=>ga,sel:()=>Ie,steps:()=>wa,tag:()=>Ve,tel:()=>le,ticket:()=>Je,time:()=>fe,toast:()=>S,today:()=>qe,views:()=>ee,when:()=>de});var Yt={city:"town",night:"night",taxi:"taxi-evening",lift:"garage",tire:"tires",battery:"jump",tow:"tow",wash:"wash",fuel:"fuel",burger:"burger",sushi:"sushi",pizza:"pizza",borsch:"borsch",shop:"shop",flowers:"flowers",parcel:"courier-flowers",barber:"barber",pet:"groom",plumb:"handyman",volt:"socket",drill:"drill",clean:"windows",laser:"laser",boat:"boat",grill:"grill",fish:"fishing",kids:"kids",kart:"kart",quest:"quest",bowling:"bowling",cinema:"cinema",horse:"horse",pottery:"pottery",billiards:"billiards",bikes:"bikes",sup:"sup",sauna:"sauna",glamping:"glamping",boardgames:"boardgames",tour:"tour",yoga:"yoga",cooking:"cooking",concert:"concert",cafe:"cafe",market:"market",kitchen:"kitchen",office:"office",driver:"driver",owner:"owner",backpack:"backpack",town:"town"},Vt=(e,t="")=>`<img class="scene" src="img/${e}.webp" alt="${t}" loading="lazy">`,U=e=>Vt(Yt[e]||Yt.city),da={roll:"d-phil",set:"d-set",bowl:"kitchen",plate:"kitchen",salad:"d-caesar",pizza:"d-marg",burger:"d-classic",skewer:"d-shashlik",fries:"d-fries",potato:"d-fries",vare:"d-vareniki",bread:"d-bread",milk:"d-milk",eggs:"d-eggs",water:"d-water",cup:"d-lemon"},la=/latte|espresso|americano|cappuc|flat white|kaffee|coffee/i,ca=e=>{let t=String(e.art||"plate").split(":")[0];return t==="cup"&&la.test(e.name)?"d-cappuccino":t==="cup"&&/cocoa|kakao/i.test(e.name)?"d-cocoa":da[t]||"kitchen"},Jt=e=>Vt(ca(e));var Y,ct;var ut=()=>{ct&&(ct.stop(),ct=null)},Ne=()=>{Y&&[660,880].forEach((e,t)=>{let n=Y.createOscillator(),a=Y.createGain();n.frequency.value=e,a.gain.setValueAtTime(.12,Y.currentTime+t*.14),a.gain.exponentialRampToValueAtTime(.001,Y.currentTime+t*.14+.3),n.connect(a).connect(Y.destination),n.start(Y.currentTime+t*.14),n.stop(Y.currentTime+t*.14+.32)})},Qt=()=>{try{Y=Y||new(globalThis.AudioContext||globalThis.webkitAudioContext),Y.resume()}catch{}};var Xt={"20\u201335 min":"20\u201335 Min","25\u201340 min":"25\u201340 Min","30\u201345 min":"30\u201345 Min","35\u201350 min":"35\u201350 Min","40\u201360 min":"40\u201360 Min","A driver picks your company in the application and appears here once approved.":"Fahrer w\xE4hlen Ihr Unternehmen in der Bewerbung aus und erscheinen hier nach der Freigabe.","A JPEG file is needed":"Bitte eine JPEG-Datei w\xE4hlen","A new order comes with a sound.":"Neue Bestellungen melden sich mit einem Ton.","A new order will appear here by itself, with a sound.":"Neue Bestellungen erscheinen hier von selbst, mit einem Ton.","About you":"\xDCber Sie",Accept:"Annehmen","Accept, ready in":"Annehmen, fertig in","Accepting orders":"Nimmt Bestellungen an","Access closed":"Zugang gesperrt","Access for":"Zugang f\xFCr","Access is open, the person can sign in now":"Zugang ist offen, die Anmeldung ist jetzt m\xF6glich","Access open":"Zugang offen","Access saved":"Zugang gespeichert",Active:"Aktiv",Ad:"Anzeige",Add:"Hinzuf\xFCgen","Add a menu or services":"Speisekarte oder Leistungen anlegen","Add dishes or groceries and they will appear here.":"F\xFCgen Sie Gerichte oder Lebensmittel hinzu, dann erscheinen sie hier.","Add dishes to the table":"Gerichte zum Tisch bestellen","Add to cart":"In den Warenkorb","Add to favourites":"Merken","Add to home screen":"Zum Startbildschirm","Add your first item: name, price and photo. Customers will see it right away.":"Legen Sie den ersten Eintrag an: Name, Preis und Foto. G\xE4ste sehen ihn sofort.","Added to favourites. The phone number is saved for offline use.":"Gemerkt. Die Telefonnummer ist auch offline verf\xFCgbar.","Added to favourites. The phone number is saved for power cuts.":"Gemerkt. Die Telefonnummer ist auch offline verf\xFCgbar.",Address:"Adresse",address:"Adresse","address and range of goods":"Adresse und Sortiment","Address search is not responding. Move the map.":"Die Adresssuche antwortet nicht. Verschieben Sie die Karte.","address, menu and food safety documents":"Adresse, Karte und Hygienenachweise",Administrator:"Administration","Administrator only":"Nur f\xFCr die Administration","All leisure":"Alle Freizeitangebote","All restaurants":"Alle Restaurants","Always open in the demo":"In der Demo immer ge\xF6ffnet","An application with this number is already being checked":"Eine Bewerbung mit dieser Nummer wird bereits gepr\xFCft","An item has run out, refresh your cart":"Ein Artikel ist ausverkauft, bitte Warenkorb aktualisieren","Another courier has already taken this order":"Diese Lieferung hat schon jemand anderes \xFCbernommen","Another driver has already taken this ride":"Diese Fahrt hat schon jemand anderes \xFCbernommen","Anything we should know":"Was sollten wir wissen?",Application:"Bewerbung","Application declined":"Bewerbung abgelehnt","Application sent":"Bewerbung gesendet",Applications:"Bewerbungen",Apply:"Bewerben",Approve:"Freigeben",Approved:"Freigegeben","Arrival, minutes":"Anfahrt, Minuten","arrives in":"Ankunft in","Ask for the address by phone":"Adresse telefonisch erfragen","Ask the administrator for the reason.":"Den Grund erfahren Sie bei der Administration.","Available orders":"Freie Auftr\xE4ge","average order":"\xD8 Bestellung","Awaiting confirmation":"Wartet auf Best\xE4tigung","Awaiting decision":"Wartet auf Entscheidung",Back:"Zur\xFCck","Bank transfer":"\xDCberweisung","Base fare, \u20AC":"Grundpreis, \u20AC","Become a courier":"Kurier werden","Become a driver":"Fahrer werden","Become a partner":"Partner werden","Before you start, the administrator will ask to see your licence, registration and insurance.":"Vor dem Start pr\xFCft die Administration F\xFChrerschein, Fahrzeugschein und Versicherung.","Being prepared":"Wird zubereitet","being prepared":"in Zubereitung","Below the minimum order":"Mindestbestellwert nicht erreicht",Bicycle:"Fahrrad","Boat Rental":"Bootsverleih","Boat station":"Bootsverleih",Book:"Buchen","Book a table":"Tisch reservieren",Booking:"Termin","Briefly about you":"Kurz \xFCber Sie","Bus station":"Busbahnhof","Call and order":"Anrufen und bestellen","Call out":"Rufen",Cancel:"Abbrechen","Cancel order":"Bestellung stornieren","Cancel the order?":"Bestellung stornieren?",Cancelled:"Storniert",Car:"Auto","Car make and what happened":"Automarke und was passiert ist","Car service":"Autoservice","Car service workspace":"Autoservice-Bereich","Car services":"Autoservices","Cards marked Example show how things will look. Nobody will fulfil orders placed there.":"Karten mit \u201EBeispiel\u201C zeigen, wie es aussehen wird. Bestellungen dort werden nicht ausgef\xFChrt.",Cars:"Autos",Cart:"Warenkorb",Cash:"Bar","Castle Street":"Schlossstra\xDFe",Change:"\xC4ndern","Change language":"Sprache wechseln","Change PIN":"PIN \xE4ndern",Check:"Pr\xFCfen","Check the day and time":"Pr\xFCfen Sie Tag und Uhrzeit","Check the phone number":"Pr\xFCfen Sie die Telefonnummer","Check your cart":"Pr\xFCfen Sie den Warenkorb","Choose a PIN, 6 digits":"PIN w\xE4hlen, 6 Ziffern","Choose a place on the map":"Ort auf der Karte w\xE4hlen","Choose a point on the map":"Punkt auf der Karte w\xE4hlen","Choose a service":"Leistung w\xE4hlen","Choose a table on the floor plan":"Tisch im Raumplan w\xE4hlen","Choose food":"Essen ausw\xE4hlen","Choose on the map":"Auf der Karte w\xE4hlen","Choose the city":"Stadt w\xE4hlen","Choose the city so the map and address search work":"W\xE4hlen Sie die Stadt, damit Karte und Adresssuche funktionieren","Choose what you do":"W\xE4hlen Sie Ihre T\xE4tigkeit","Choose where from and where to":"W\xE4hlen Sie Start und Ziel","Cinema, bowling, water, sauna, classes and more":"Kino, Bowling, Wasser, Sauna, Kurse und mehr",City:"Stadt","City name":"Name der Stadt",Close:"Schlie\xDFen","Close access":"Zugang sperren",Closed:"Geschlossen","Closed at this time, choose another":"Zu dieser Zeit geschlossen, bitte andere w\xE4hlen","Closed now":"Jetzt geschlossen","Closed now. Orders are accepted during opening hours.":"Jetzt geschlossen. Bestellungen sind zu den \xD6ffnungszeiten m\xF6glich.","Closed now. You can view the menu and book a table in advance.":"Jetzt geschlossen. Sie k\xF6nnen die Karte ansehen und vorab einen Tisch reservieren.","Closed now. You can view the menu and order once it opens.":"Jetzt geschlossen. Ansehen geht, bestellen k\xF6nnen Sie nach der \xD6ffnung.","Collect in cash":"Bar kassieren","Collect the order":"Bestellung abholen",Colour:"Farbe",Comfort:"Komfort",Comment:"Kommentar","Comment for the driver":"Hinweis f\xFCr den Fahrer",commission:"Provision","commission due":"offene Provision","Commission from 0 to 50%":"Provision von 0 bis 50 %","Commission received?":"Provision erhalten?",Company:"Unternehmen","Compare all prices":"Alle Preise vergleichen","Compare prices":"Preise vergleichen",Completed:"Abgeschlossen","Completed orders will appear here.":"Abgeschlossene Bestellungen erscheinen hier.",Confirmed:"Best\xE4tigt","Connect a business":"Betrieb anbinden","Connect a taxi company":"Taxiunternehmen anbinden","Connect the first restaurant: send them the link":"Das erste Restaurant anbinden: Link schicken","Connecting\u2026":"Verbindung wird aufgebaut\u2026",Cooking:"In der K\xFCche",Copy:"Kopieren","Could not find your location. Search for the address.":"Standort nicht gefunden. Suchen Sie die Adresse.","Could not open the photo. JPEG, PNG and WebP will work.":"Foto konnte nicht ge\xF6ffnet werden. JPEG, PNG und WebP funktionieren.",Courier:"Kurier","Courier app":"Kurier-App",Couriers:"Kuriere","Cover photo":"Titelbild","Create the administrator":"Administration einrichten",Customers:"Kunden","Customers find you themselves":"Kunden finden Sie von selbst","customers returned":"Stammkunden",Day:"Tag",Decline:"Ablehnen","Decline the application":"Bewerbung ablehnen","Decline the order?":"Bestellung ablehnen?",Declined:"Abgelehnt","Default commission, %":"Standardprovision, %",Delete:"L\xF6schen","Delete my data":"Meine Daten l\xF6schen","Delete my data?":"Meine Daten l\xF6schen?",Deleted:"Gel\xF6scht","Deliver to":"Liefern an","Deliver to the customer":"Zum Kunden bringen","Deliver when it suits you":"Liefern, wann es Ihnen passt",deliveries:"Lieferungen",Delivery:"Lieferung","delivery and tables":"Lieferung und Tische","Delivery time":"Lieferzeit","Delivery, pickup or a table":"Lieferung, Abholung oder Tisch","Delivery, \u20AC":"Lieferung, \u20AC",Description:"Beschreibung",Details:"Details",Dishes:"Gerichte","Done, the order is complete":"Fertig, die Bestellung ist abgeschlossen","Done, we will notify you even when the app is closed":"Fertig, wir benachrichtigen Sie auch bei geschlossener App","Done. Now choose the city.":"Fertig. W\xE4hlen Sie jetzt die Stadt.","Download orders for accounting":"Bestellungen f\xFCr die Buchhaltung laden","Drive the customer":"Fahrgast fahren",Driver:"Fahrer","Driver app":"Fahrer-App",Drivers:"Fahrer",due:"offen",Earnings:"Einnahmen",Economy:"Standard",Edit:"Bearbeiten",Embankment:"Uferpromenade","Enter 6 digits":"6 Ziffern eingeben","Enter a name":"Namen eingeben","Enter an address":"Adresse eingeben","Enter opening hours":"\xD6ffnungszeiten eingeben","Enter the address":"Geben Sie die Adresse ein","Enter the car":"Geben Sie das Auto ein","Enter the car and its plate number":"Geben Sie Auto und Kennzeichen ein","Enter the code":"Code eingeben","Enter the one-time code and choose your PIN. The code works only once.":"Geben Sie den Einmalcode ein und w\xE4hlen Sie Ihre PIN. Der Code gilt nur einmal.","Enter the phone number first":"Geben Sie zuerst die Telefonnummer ein","Enter the PIN you chose in the application.":"Geben Sie die PIN aus Ihrer Bewerbung ein.","Enter the plate number":"Kennzeichen eingeben","Enter the price as a number":"Preis als Zahl eingeben","Enter the street and building":"Stra\xDFe und Hausnummer eingeben",Entertainment:"Unterhaltung","Entrance, child, luggage":"Eingang, Kind, Gep\xE4ck",Everyone:"Alle","everything in town":"alles in der Stadt",Example:"Beispiel","Example businesses":"Beispielbetriebe",Examples:"Beispiele",Factory:"Gewerbegebiet",Favourites:"Favoriten",Find:"Suchen","Find a dish":"Gericht suchen",Finish:"Abschlie\xDFen",finish:"abschlie\xDFen","Finish the orders you have taken first":"Schlie\xDFen Sie zuerst Ihre laufenden Auftr\xE4ge ab","First confirm that the payment was received":"Best\xE4tigen Sie zuerst den Zahlungseingang","First sign-in":"Erste Anmeldung","Floor plan":"Raumplan","flowers, parcels":"Blumen, Pakete","Flowers, parcels, beauty, pets":"Blumen, Pakete, Beauty, Haustiere",Food:"Essen","Food and groceries":"Essen und Lebensmittel","For example, call 5 minutes before":"Zum Beispiel: 5 Minuten vorher anrufen","For example, car documents are needed":"Zum Beispiel: Fahrzeugpapiere fehlen","For example, weekdays after 17:00":"Zum Beispiel: werktags ab 17:00","For the weekend":"F\xFCrs Wochenende","Free delivery from, \u20AC":"Gratis-Lieferung ab, \u20AC","Free from":"Kostenlos ab",From:"Von",from:"ab","Full menu":"Ganze Karte","Full name":"Vor- und Nachname","Garage, tyres, wash, fuel, tow truck":"Werkstatt, Reifen, W\xE4sche, Tanken, Abschleppen","Garden Lane":"Gartenweg","Give a rating from 1 to 5":"Bewerten Sie von 1 bis 5","Give the PIN in person or by phone. They can change it in their profile. The old PIN will stop working.":"Geben Sie die PIN pers\xF6nlich oder telefonisch weiter. Sie l\xE4sst sich im Profil \xE4ndern. Die alte PIN gilt dann nicht mehr.","Give up":"Abgeben","Give up this order":"Auftrag abgeben","Give up this order?":"Auftrag abgeben?","Go online":"Online gehen","Go to the restaurant":"Zum Restaurant fahren",Goods:"Waren","Grey tables are taken at this time. Tables 4 and 8 seat four, the rest seat two.":"Graue Tische sind zu dieser Zeit belegt. Tische 4 und 8 haben vier Pl\xE4tze, die anderen zwei.",Guests:"G\xE4ste",guests:"G\xE4ste","Guests choose a table in the app and the reservation appears here.":"G\xE4ste w\xE4hlen in der App einen Tisch, die Reservierung erscheint hier.","Hand over":"\xDCbergeben",Handyman:"Handwerker","Handyman workspace":"Handwerker-Bereich","Handyman, repairs, cleaning":"Handwerker, Reparatur, Reinigung",Handymen:"Handwerker",handymen:"Handwerker",Hidden:"Ausgeblendet",Hide:"Ausblenden",History:"Verlauf",Home:"Start","Home and repairs":"Haus und Reparatur","Home visit":"Hausbesuch",Hospital:"Krankenhaus","How did it go?":"Wie war es?","How they deliver":"Fahrzeug","How we store data":"So speichern wir Daten","How you deliver":"Womit liefern Sie?","I already have access":"Ich habe schon einen Zugang","I am here":"Ich bin hier","I have arrived":"Ich bin da","I want to work":"Ich m\xF6chte arbeiten","I work on my own":"Ich arbeite selbstst\xE4ndig","ID and phone number":"Ausweis und Telefonnummer","If the screen does not change, check your internet connection.":"Wenn sich nichts \xE4ndert, pr\xFCfen Sie Ihre Internetverbindung.","in 7 days":"in 7 Tagen","In favourites":"Gemerkt","In progress":"In Arbeit","in progress now":"gerade in Arbeit","In stock":"Vorr\xE4tig","In the hall":"Im Lokal","Industrial Estate":"Gewerbegebiet","Ingredients, weight, what is included":"Zutaten, Gewicht, was enthalten ist",Install:"Installieren","Install the app":"App installieren","Invalid item":"Ung\xFCltiger Eintrag","Invalid photo":"Ung\xFCltiges Foto","Invalid request":"Ung\xFCltige Anfrage","Invalid subscription":"Ung\xFCltiges Abonnement","Invite the first courier: send them the link":"Laden Sie den ersten Kurier ein: Link schicken","Issue a new PIN":"Neue PIN ausgeben","It is visible only on the device it was placed from.":"Sie ist nur auf dem Ger\xE4t sichtbar, auf dem bestellt wurde.","It will appear here by itself, with a sound.":"Sie erscheint hier von selbst, mit einem Ton.","Keep it":"Behalten","Kick scooter":"E-Scooter",km:"km",l:"l",Language:"Sprache","Last settlement":"Letzte Abrechnung","Leave a review":"Bewertung schreiben","Leave as is":"So lassen","Left before the first order":"Noch vor der ersten Bestellung",Leisure:"Freizeit","Leisure and entertainment":"Freizeit und Unterhaltung",Less:"Weniger","Let's go":"Los geht\u2019s","licence, registration, insurance and the car itself":"F\xFChrerschein, Fahrzeugschein, Versicherung und das Auto selbst","Link copied":"Link kopiert","Links to share":"Links zum Teilen","Listen to the fire":"Feuer anh\xF6ren","Listen to the water":"Wasser anh\xF6ren","Loading the map\u2026":"Karte wird geladen\u2026","Location access is blocked. Allow it in settings or search for the address.":"Standortzugriff ist blockiert. Erlauben Sie ihn in den Einstellungen oder suchen Sie die Adresse.","Looking for a courier":"Kurier wird gesucht","Looking for a driver":"Fahrer wird gesucht","Looking for orders nearby":"Auftr\xE4ge in der N\xE4he werden gesucht","Main screen":"Startseite","Main screen title":"Titel der Startseite","Main Street":"Hauptstra\xDFe","Make and model":"Marke und Modell","Mark your places with a heart and only they will stay here.":"Markieren Sie Lieblingsorte mit dem Herz, dann bleiben nur diese hier.","Mark yourself on the map so the courier finds the way":"Markieren Sie sich auf der Karte, damit der Kurier Sie findet","Market Square":"Marktplatz",Menu:"Speisekarte","Menu section":"Bereich der Karte","Menu, stop list, tables and money in one place.":"Karte, Ausverkauft-Liste, Tische und Geld an einem Ort.",Method:"Art",min:"Min","Minimum order, \u20AC":"Mindestbestellwert, \u20AC",Minivan:"Gro\xDFraum","Missing to reach the minimum order":"Bis zum Mindestbestellwert fehlen",Money:"Geld",More:"Mehr",Move:"Verschieben","Move the map under the pin":"Verschieben Sie die Karte unter der Nadel",Multi:"MULTI",MULTI:"MULTI","MULTI Admin":"MULTI Admin","MULTI Courier":"MULTI Kurier","MULTI Driver":"MULTI Fahrer","MULTI on your home screen":"MULTI auf dem Startbildschirm","MULTI Partner":"MULTI Partner","MULTI Restaurant":"MULTI Restaurant","MULTI Taxi":"MULTI Taxi","My address":"Meine Adresse","My location":"Mein Standort","My orders":"Meine Bestellungen",Name:"Name",name:"Name","Name or phone":"Name oder Telefon",Navigate:"Navigieren",New:"Neu","New application":"Neue Bewerbung","New applications":"Neue Bewerbungen","New customer, call first":"Neuer Kunde, bitte erst anrufen","New delivery":"Neue Lieferung","New item":"Neuer Eintrag","New order":"Neue Bestellung","New PIN, 6 digits":"Neue PIN, 6 Ziffern","New ride":"Neue Fahrt",No:"Nein","No comment":"Kein Kommentar","No connection. Check the internet and try again.":"Keine Verbindung. Pr\xFCfen Sie das Internet und versuchen Sie es erneut.","No debts. Commission appears after the first completed orders.":"Nichts offen. Die Provision erscheint nach den ersten abgeschlossenen Bestellungen.","No drivers yet":"Noch keine Fahrer","No internet":"Kein Internet","No new applications":"Keine neuen Bewerbungen","No orders here":"Keine Bestellungen","No orders yet":"Noch keine Bestellungen","No phone number":"Keine Telefonnummer","no phone number":"keine Telefonnummer","No pre-order":"Ohne Vorbestellung","No ratings yet":"Noch keine Bewertungen","No reservations":"Keine Reservierungen","No settlements yet.":"Noch keine Abrechnungen.","No signal? Still open":"Kein Netz? Trotzdem da","No such request":"Unbekannte Anfrage","No taxi companies available right now.":"Derzeit ist kein Taxiunternehmen verf\xFCgbar.","Nobody found.":"Niemand gefunden.","Not allowed":"Nicht erlaubt","Not found. Refine the address or move the map.":"Nicht gefunden. Adresse genauer angeben oder Karte verschieben.","Not paid":"Nicht bezahlt","Not set":"Nicht gesetzt","Nothing found. Try another word.":"Nichts gefunden. Versuchen Sie ein anderes Wort.","Nothing here yet":"Noch nichts da",Notifications:"Benachrichtigungen","Notifications are blocked. Allow them in the browser settings.":"Benachrichtigungen sind blockiert. Erlauben Sie sie in den Browser-Einstellungen.","Notifications are on":"Benachrichtigungen sind an","Notify me about the order":"Zur Bestellung benachrichtigen",Offline:"Offline","Offline menu":"Offline-Karte","Old Park":"Stadtpark","On a computer: click the install icon in the address bar of Chrome or Edge. On a phone, open the same link.":"Am Computer: Installationssymbol in der Adresszeile von Chrome oder Edge anklicken. Am Handy denselben Link \xF6ffnen.","On Android: open the browser menu with three dots and choose Add to Home screen.":"Android: Browsermen\xFC mit den drei Punkten \xF6ffnen und \u201EZum Startbildschirm\u201C w\xE4hlen.","On foot":"Zu Fu\xDF","On iPhone, add the app to the Home Screen first and open it from the icon.":"Auf dem iPhone die App zuerst zum Home-Bildschirm hinzuf\xFCgen und dort \xF6ffnen.","On iPhone: tap Share, then Add to Home Screen, then Add.":"iPhone: auf Teilen tippen, dann \u201EZum Home-Bildschirm\u201C, dann \u201EHinzuf\xFCgen\u201C.","On my way":"Ich fahre los","On the map":"Auf der Karte","on the map, updated at":"auf der Karte, aktualisiert um","On the road":"Unterwegs","On the way":"Auf dem Weg","One dish per line":"Ein Gericht pro Zeile","One order comes from one place. Clear the cart and start again?":"Eine Bestellung kommt von einem Betrieb. Warenkorb leeren und neu beginnen?","One-time code":"Einmalcode",Online:"Online","Only the administrator will see this data.":"Diese Daten sieht nur die Administration.",Open:"\xD6ffnen","Open access":"Zugang \xF6ffnen","Open for orders":"Offen f\xFCr Bestellungen","Open now":"Ge\xF6ffnet","Open this link in Safari or Chrome: an icon cannot be added from a messenger.":"\xD6ffnen Sie den Link in Safari oder Chrome: Aus einem Messenger l\xE4sst sich kein Symbol anlegen.","Open up and customers can order.":"\xD6ffnen Sie, dann k\xF6nnen Kunden bestellen.","Opening hours":"\xD6ffnungszeiten",Order:"Bestellung",order:"Bestellung","Order again":"Erneut bestellen","Order cancelled":"Bestellung storniert","Order for":"Bestellen f\xFCr","Order not found":"Bestellung nicht gefunden","Order sent. Waiting for confirmation.":"Bestellung gesendet. Warten auf Best\xE4tigung.",Orders:"Bestellungen","Orders arrive once you go online.":"Auftr\xE4ge kommen, sobald Sie online sind.","orders in 60 days":"Bestellungen in 60 Tagen","Orders in progress stay until they are finished.":"Laufende Bestellungen bleiben, bis sie abgeschlossen sind.","Orders straight to the kitchen":"Bestellungen direkt in die K\xFCche","orders today":"Bestellungen heute","Organiser workspace":"Veranstalter-Bereich","Others will see it. The administrator will notice frequent refusals.":"Andere sehen den Auftrag dann. H\xE4ufiges Ablehnen f\xE4llt der Administration auf.","Own commission, %":"Eigene Provision, %",Paid:"Bezahlt","Partner not found":"Partner nicht gefunden","Partner's phone":"Telefon des Partners",Payment:"Zahlung","Payment received":"Zahlung erhalten",People:"Personen","People are waiting for your decision":"Personen warten auf Ihre Entscheidung","Per kilometre, \u20AC":"Pro Kilometer, \u20AC","person, piece, hour":"Person, St\xFCck, Stunde",Phone:"Telefon",phone:"Telefon","Phone for sign-in and customers":"Telefon f\xFCr Anmeldung und Kunden","Phone number coming soon":"Telefonnummer folgt","Phone numbers and a simple menu are saved on your phone. Call and they will take your order.":"Telefonnummern und eine kleine Karte sind auf Ihrem Handy gespeichert. Rufen Sie an und bestellen Sie.","phone numbers and simple food":"Nummern und kleine Karte",Photo:"Foto","Photo saved":"Foto gespeichert","Pick up the customer":"Fahrgast abholen","Picked up, going to the customer":"Abgeholt, unterwegs zum Kunden",Pickup:"Abholung","PIN changed":"PIN ge\xE4ndert","PIN, 6 digits":"PIN, 6 Ziffern","Pizza, taxi, plumber\u2026":"Pizza, Taxi, Klempner\u2026","Plate number":"Kennzeichen","Plumber, electrician, handyman, cleaning":"Klempner, Elektriker, Handwerker, Reinigung","Point on the map":"Punkt auf der Karte","Price and route are known in advance. Go online and orders come to you.":"Preis und Strecke stehen vorher fest. Gehen Sie online, dann kommen die Auftr\xE4ge zu Ihnen.","price before you ride":"Preis vor der Fahrt","Price comparison":"Preisvergleich","Price comparison group":"Gruppe f\xFCr den Preisvergleich","Price per":"Preis pro","Price, \u20AC":"Preis, \u20AC","Primary School":"Grundschule",Print:"Drucken",Profile:"Profil","Promote to the top as an ad":"Als Anzeige nach oben","Put the icon on your screen":"Symbol auf den Bildschirm legen",Quantity:"Menge",Rates:"Tarife",Ready:"Fertig","Ready and on the way":"Fertig und unterwegs","ready at":"fertig um","Ready in about":"Fertig in etwa","ready now":"jetzt fertig",Real:"Echt","Reason, the person will see it":"Grund, die Person sieht ihn",Receipt:"Beleg",Received:"Erhalten","Refresh the page":"Seite neu laden","Refresh the page or go back to the main screen.":"Laden Sie die Seite neu oder gehen Sie zur Startseite.","registration and vehicle insurance":"Zulassung und Kfz-Versicherung","Remove from ads":"Anzeige beenden","Removed from favourites":"Aus Favoriten entfernt","Removes your name, phone and address from this phone and from finished orders on the server.":"Entfernt Name, Telefon und Adresse von diesem Handy und aus abgeschlossenen Bestellungen auf dem Server.","repairs and help":"Reparatur und Hilfe","Requests with address, time and price.":"Anfragen mit Adresse, Uhrzeit und Preis.","Reservation, no payment":"Reservierung, keine Zahlung",Restaurant:"Restaurant","Restaurant or cafe":"Restaurant oder Caf\xE9","Restaurant phone numbers are saved here":"Hier sind Telefonnummern der Restaurants gespeichert","Restaurant workspace":"Restaurant-Bereich",Restaurants:"Restaurants","Restaurants and shops":"Restaurants und L\xE4den",Review:"Bewertung","Review published":"Bewertung ver\xF6ffentlicht",Reviews:"Bewertungen",Ride:"Fahrt",Rides:"Fahrten",rides:"Fahrten","Rides without a dispatcher":"Fahrten ohne Zentrale","Ring road":"Ringstra\xDFe",Riverside:"Flussufer",Save:"Speichern","Save access":"Zugang speichern",Saved:"Gespeichert","Saved for offline use":"Offline gespeichert","Saved offline":"Offline gespeichert","Saved on this phone and filled into your orders. No registration needed.":"Auf diesem Handy gespeichert und in Bestellungen eingetragen. Ohne Registrierung.","Saved, customers can already see it":"Gespeichert, Kunden sehen es schon","School No. 2":"Grundschule",Scooter:"Roller",Search:"Suche",Sections:"Bereiche","See the restaurant, the route and your pay before you take an order.":"Sie sehen Restaurant, Strecke und Verdienst, bevor Sie annehmen.","Send again":"Erneut senden","Send me orders even when the screen is off":"Auftr\xE4ge auch bei ausgeschaltetem Bildschirm senden","Send people the links and applications will appear here.":"Verschicken Sie die Links, dann erscheinen die Bewerbungen hier.","Send request":"Anfrage senden","Server error, please try again":"Serverfehler, bitte erneut versuchen","Service commission":"Provision",Services:"Services","Services and beauty":"Services und Beauty","Services and prices":"Leistungen und Preise","Services workspace":"Service-Bereich","Services, handymen and leisure":"Services, Handwerker und Freizeit","Services, handymen, leisure":"Services, Handwerker, Freizeit","Set location":"Standort setzen",Shop:"Laden","Shop workspace":"Laden-Bereich",Shops:"L\xE4den","Show all":"Alle zeigen","Show links":"Links zeigen","Showing your favourite places.":"Es werden Ihre Favoriten gezeigt.",Shown:"Sichtbar","Shown to the customer after ordering":"Wird nach der Bestellung angezeigt","Sign in":"Anmelden","Sign in again":"Bitte erneut anmelden","Sign out":"Abmelden","Sign-in required":"Anmeldung erforderlich","Some photos are examples; the dish may look different.":"Einige Fotos sind Beispiele, das Gericht kann anders aussehen.","Someone has just changed this order. Take another look.":"Diese Bestellung wurde gerade ge\xE4ndert. Bitte noch einmal ansehen.","Someone has just taken this table, choose another":"Dieser Tisch wurde gerade vergeben, bitte anderen w\xE4hlen","Something went wrong, please try again":"Etwas ist schiefgelaufen, bitte erneut versuchen","Soup - 6.50":"Suppe - 6.50","Soup, Margherita":"Suppe, Margherita","Soups, Pizza":"Suppen, Pizza","Start a new order":"Neue Bestellung beginnen","Start with this":"Hier beginnen","Start work":"Arbeit beginnen","Street and building":"Stra\xDFe und Hausnummer","Street, building, entrance, flat":"Stra\xDFe, Hausnummer, Aufgang, Wohnung",Swap:"Tauschen",Table:"Tisch",table:"Tisch",Tables:"Tische","Tables in the hall, up to 8":"Tische im Lokal, bis zu 8","Take it":"\xDCbernehmen","Tap the heart on a card and the place will appear in favourites.":"Tippen Sie auf das Herz einer Karte, dann erscheint der Ort in den Favoriten.","Tap the heart on a card to save the place and its phone number.":"Tippen Sie auf das Herz, um Ort und Telefonnummer zu speichern.","Tap to change":"Zum \xC4ndern tippen","Tasty right now":"Jetzt lecker",Taxi:"Taxi","Taxi companies":"Taxiunternehmen","Taxi company":"Taxiunternehmen","Taxi company workspace":"Taxi-Bereich","Taxi drivers":"Taxifahrer","Tell me when I am approved":"Bei Freigabe benachrichtigen","Tell us your name":"Wie d\xFCrfen wir Sie nennen?",Terms:"Bedingungen","Test order: this business is only an example.":"Testbestellung: Dieser Betrieb ist nur ein Beispiel.","Thank you for your review":"Danke f\xFCr Ihre Bewertung","The administrator changes the phone number: you sign in with it":"Die Telefonnummer \xE4ndert die Administration, denn damit melden Sie sich an","The administrator has already been created":"Die Administration ist bereits eingerichtet","The administrator has closed your access":"Die Administration hat Ihren Zugang gesperrt","The administrator will check your details and open access. This screen updates by itself.":"Die Administration pr\xFCft Ihre Angaben und \xF6ffnet den Zugang. Diese Seite aktualisiert sich von selbst.","The application has already been processed":"Die Bewerbung wurde bereits bearbeitet","The car has arrived":"Das Taxi ist da","The code did not match":"Der Code stimmt nicht","The comparison appears when two restaurants add the same dish.":"Der Vergleich erscheint, wenn zwei Restaurants dasselbe Gericht anbieten.","The customer transfers":"Kunde \xFCberweist","The customer will see it immediately. It is better to call first and offer a replacement.":"Der Kunde sieht es sofort. Rufen Sie besser vorher an und bieten Sie Ersatz an.","The database is not connected yet":"Die Datenbank ist noch nicht verbunden","The food is being prepared":"Das Essen wird zubereitet","The map did not load. Check your internet connection.":"Die Karte wurde nicht geladen. Pr\xFCfen Sie die Internetverbindung.","The order is already in progress. Call to cancel it.":"Die Bestellung ist schon in Arbeit. Zum Stornieren bitte anrufen.","The order is yours":"Der Auftrag geh\xF6rt Ihnen","The partner is still filling in the list.":"Der Partner f\xFCllt die Liste noch aus.","The partner will share transfer details after confirming.":"Die Bankverbindung erhalten Sie nach der Best\xE4tigung.","The phone number or PIN did not match":"Telefonnummer oder PIN stimmt nicht","The photo did not upload":"Das Foto wurde nicht hochgeladen","The photo is too large":"Das Foto ist zu gro\xDF","The PIN has 6 digits":"Die PIN hat 6 Ziffern","The points are too close to each other":"Start und Ziel liegen zu nah beieinander","The request is too large":"Die Anfrage ist zu gro\xDF","The same dishes in different restaurants. The lowest price is on top.":"Gleiche Gerichte in verschiedenen Restaurants. Der niedrigste Preis steht oben.","The screen did not open":"Die Ansicht wurde nicht ge\xF6ffnet","The server did not respond, please try again":"Der Server hat nicht geantwortet, bitte erneut versuchen","There is an answer to your application":"Zu Ihrer Bewerbung gibt es eine Antwort","There is news about your order":"Es gibt Neuigkeiten zu Ihrer Bestellung","They appear as soon as they are placed.":"Sie erscheinen, sobald sie eingehen.","They arrive even when the app is closed.":"Sie kommen auch bei geschlossener App an.","They help to demonstrate the app. Turn them off before the public launch.":"Sie zeigen, wie die App funktioniert. Vor dem \xF6ffentlichen Start ausschalten.","They may no longer work with the app.":"Der Betrieb arbeitet vielleicht nicht mehr mit der App.","This browser cannot detect location":"Dieser Browser kann den Standort nicht bestimmen","This browser cannot send notifications.":"Dieser Browser kann keine Benachrichtigungen senden.","This browser is not supported yet":"Dieser Browser wird noch nicht unterst\xFCtzt","This field cannot be changed":"Dieses Feld l\xE4sst sich nicht \xE4ndern","This is an example business. You can try placing an order, but nobody will fulfil it.":"Dies ist ein Beispielbetrieb. Sie k\xF6nnen eine Bestellung ausprobieren, sie wird aber nicht ausgef\xFChrt.","This item is unavailable":"Dieser Artikel ist nicht verf\xFCgbar","This method is not available":"Diese Art ist nicht verf\xFCgbar","This number belongs to another workspace":"Diese Nummer geh\xF6rt zu einem anderen Bereich","This number is already connected. Sign in with your PIN.":"Diese Nummer ist schon angebunden. Melden Sie sich mit Ihrer PIN an.","This order is no longer available":"Dieser Auftrag ist nicht mehr verf\xFCgbar","This partner is not available now":"Dieser Partner ist gerade nicht verf\xFCgbar","This PIN is too easy to guess, choose another":"Diese PIN ist zu leicht zu erraten, w\xE4hlen Sie eine andere","This ride is no longer available":"Diese Fahrt ist nicht mehr verf\xFCgbar","This step is not available now":"Dieser Schritt ist gerade nicht m\xF6glich","This time has already passed, choose another":"Diese Uhrzeit ist schon vorbei, w\xE4hlen Sie eine andere",Time:"Uhrzeit",To:"Nach","To hand to restaurants from today's cash":"Aus dem heutigen Bargeld an Restaurants zu \xFCbergeben","to you":"zu Ihnen",Today:"Heute",today:"heute","Too far for a taxi":"Zu weit f\xFCr ein Taxi","Too many attempts. Wait 15 minutes.":"Zu viele Versuche. Warten Sie 15 Minuten.",Total:"Summe","Transfer details":"Bankverbindung","Transfer details:":"Bankverbindung:",trip:"Fahrt","Turn on":"Einschalten","Turn on notifications about applications and orders":"Benachrichtigungen zu Bewerbungen und Bestellungen einschalten","Turn sound off":"Ton aus","turnover in 7 days":"Umsatz in 7 Tagen","turnover today":"Umsatz heute","Uploading the photo\u2026":"Foto wird hochgeladen\u2026","Wait for the customer":"Auf den Fahrgast warten","Waiting for the first order":"Warten auf die erste Bestellung","Waiting more than 5 minutes":"Wartet l\xE4nger als 5 Minuten","We deliver ourselves":"Wir liefern selbst","We will tell you when there is an answer.":"Wir melden uns, sobald es eine Antwort gibt.","What do you need today?":"Was brauchen Sie heute?","What the customer sees":"Was der Kunde sieht","What you do":"Was Sie machen","What you do and what makes you different":"Was Sie anbieten und was Sie besonders macht","What you get":"Das bekommen Sie","What you liked, what to improve":"Was hat gefallen, was geht besser?",When:"Wann","When you can work":"Wann Sie arbeiten k\xF6nnen","Where am I":"Wo bin ich","Where are you located":"Wo sind Sie?","Where from":"Von wo","Where is it cheaper":"Wo ist es g\xFCnstiger?","Where should we come":"Wohin sollen wir kommen?","Where to":"Wohin","Where to go":"Wohin am Wochenende?",Who:"Wer","Who owes commission":"Wer schuldet Provision","will be cleared and a new count starts now.":"wird zur\xFCckgesetzt, die Z\xE4hlung beginnt neu.","Without a point the courier and the customer will not know where to go.":"Ohne Punkt wissen Kurier und Kunde nicht, wohin.","Without location the customer will not see you on the map. Allow it in settings.":"Ohne Standort sieht der Kunde Sie nicht auf der Karte. Erlauben Sie ihn in den Einstellungen.",Work:"Arbeit","Work with us":"Mit uns arbeiten","Write a dish and a price, for example: Soup - 6.50":"Schreiben Sie Gericht und Preis, zum Beispiel: Suppe - 6.50",Yes:"Ja","Yes, delete":"Ja, l\xF6schen","Yes, received":"Ja, erhalten","You are approved!":"Sie sind freigegeben!","You are approved! Sign in and start work.":"Sie sind freigegeben! Melden Sie sich an und legen Sie los.","You are closed":"Sie haben geschlossen","You are not allowed to do this":"Dazu haben Sie keine Berechtigung","You are offline":"Sie sind offline","You can leave a review after a completed order.":"Bewerten k\xF6nnen Sie nach einer abgeschlossenen Bestellung.","You can order food now and it will be served when you arrive.":"Sie k\xF6nnen jetzt schon bestellen, serviert wird bei Ihrer Ankunft.","You can take more":"Sie k\xF6nnen mehr annehmen","You earn":"Ihr Verdienst","You will see where your courier is and when your taxi arrives.":"Sie sehen, wo Ihr Kurier ist und wann Ihr Taxi kommt.","You will sign in with your phone number and PIN.":"Sie melden sich mit Telefonnummer und PIN an.","Your address":"Ihre Adresse","Your application is being checked":"Ihre Bewerbung wird gepr\xFCft","Your cart has items from another place":"Im Warenkorb liegen Artikel eines anderen Betriebs","Your cart is empty":"Ihr Warenkorb ist leer","Your city":"Ihre Stadt","Your company in the app":"Ihr Unternehmen in der App","Your data":"Ihre Daten","Your data is deleted":"Ihre Daten sind gel\xF6scht","Your name":"Ihr Name","Your order":"Ihre Bestellung","Your own rates, your own drivers, every ride in view.":"Eigene Tarife, eigene Fahrer, jede Fahrt im Blick.","Your PIN, 6 digits":"Ihre PIN, 6 Ziffern"};var en={"1 l, 3.8%":"1 l, 3,8 %","1.5 hours":"1,5 Stunden","1.5 l":"1,5 l","10 pieces":"10 St\xFCck","20 minutes":"20 Minuten","30 minutes":"30 Minuten","45 minutes":"45 Minuten","500 g loaf":"Laib, 500 g","A low base fare for short rides.":"Niedriger Grundpreis f\xFCr kurze Fahrten.","Across town":"Quer durch den Ort","All levels":"F\xFCr alle Niveaus","Any seat":"Freie Platzwahl","Baked this morning":"Heute Morgen gebacken","Battery replacement":"Batteriewechsel","BBQ burger":"BBQ-Burger","Beef 150 g, bacon, caramelised onion":"Rind 150 g, Bacon, karamellisierte Zwiebel","Beef 150 g, cheddar, tomato, lettuce":"Rind 150 g, Cheddar, Tomate, Salat","Beef over an open flame, buns baked next door.":"Rindfleisch vom offenen Feuer, Br\xF6tchen aus der B\xE4ckerei nebenan.","Beef, sour cream, dill. 400 ml":"Rindfleisch, Schmand, Dill. 400 ml","Beetroot soup":"Rote-Bete-Suppe","Best value for short trips":"G\xFCnstig auf kurzen Strecken","Best value on longer rides, child seats available.":"G\xFCnstig auf langen Strecken, Kindersitze vorhanden.","Bike rental":"Fahrradverleih","Both sides":"Beide Seiten","Bouquets are tied after you order.":"Str\xE4u\xDFe binden wir nach der Bestellung.","Burgers and grill":"Burger und Grill","Butter croissant":"Buttercroissant","Calm handling, one dog at a time.":"Ruhiger Umgang, immer nur ein Hund.","Car wash":"Autow\xE4sche","Card included":"Mit Karte","Certified, with a written report.":"Zertifiziert, mit schriftlichem Protokoll.",Cheesecake:"K\xE4sekuchen","Cherry and apple. 300 ml":"Kirsche und Apfel. 300 ml","Cherry drink":"Kirschschorle","Chicken Caesar":"Caesar Salat mit H\xE4hnchen","Chicken fillet, herb butter. 350 g":"H\xE4hnchenfilet, Kr\xE4uterbutter. 350 g","Chicken Kyiv with mash":"Kiewer Kotelett mit P\xFCree","Child seats":"Mit Kindersitz","Children\u2019s haircut":"Kinderhaarschnitt",Cinema:"Kino","City bike, one day":"Stadtrad, ein Tag","City bikes, e-bikes and children\u2019s seats.":"Stadtr\xE4der, E-Bikes und Kindersitze.","Classic burger":"Classic Burger","Clay and firing included":"Ton und Brennen inklusive",Cleaning:"Reinigung","Cocoa with marshmallows":"Kakao mit Marshmallows","Coffee and cakes":"Kaffee und Kuchen","Comes to you when the car will not start.":"Kommt zu Ihnen, wenn das Auto nicht anspringt.","Crab, avocado, tobiko. 8 pieces, 240 g":"Krabbe, Avocado, Tobiko. 8 St\xFCck, 240 g",Documents:"Dokumente","Double espresso, 250 ml":"Doppelter Espresso, 250 ml","E-bike, one day":"E-Bike, ein Tag","Eel, avocado, unagi sauce. 8 pieces, 280 g":"Aal, Avocado, Unagi-So\xDFe. 8 St\xFCck, 280 g",Electrician:"Elektriker","Eleven roses":"Elf Rosen","Escape room":"Escape Room","Evening ticket":"Abendkarte","Exterior wash":"Au\xDFenw\xE4sche","Family recipes, vegetables from the Saturday market.":"Familienrezepte, Gem\xFCse vom Samstagsmarkt.","Fastest pickup in the centre.":"Am schnellsten in der Innenstadt.","First hour":"Erste Stunde","Fitting and balancing":"Montage und Wuchten","Fix a leak":"Leck abdichten","Flowers with delivery":"Blumen mit Lieferung","For people who have just moved in.":"F\xFCr alle, die neu im Ort sind.","Forty seats and a very old piano.":"Vierzig Pl\xE4tze und ein sehr altes Klavier.","Four cheeses":"Vier K\xE4se","Four tents at the edge of the forest.":"Vier Zelte am Waldrand.","Free-range eggs":"Freilandeier","French fries":"Pommes frites","Fresh milk":"Frische Milch","Fried onion and sour cream. 12 pieces":"R\xF6stzwiebeln und Schmand. 12 St\xFCck","Front brake pads":"Bremsbel\xE4ge vorne","Full grooming":"Komplettpflege","Full-service garage":"Meisterwerkstatt","Furniture assembly":"M\xF6belmontage","Grill skewers":"Grillspie\xDFe","Grilled chicken, parmesan. 260 g":"Gegrilltes H\xE4hnchen, Parmesan. 260 g",Groceries:"Lebensmittel","Guided walks":"Stadtf\xFChrungen",Haircut:"Haarschnitt","Haircuts for adults and children.":"Haarschnitte f\xFCr Erwachsene und Kinder.",Hairdresser:"Friseur","Hand wash with filtered water.":"Handw\xE4sche mit gefiltertem Wasser.",Handyman:"Handwerker","Handyman by the hour":"Handwerker auf Stunde","Hang a lamp":"Lampe aufh\xE4ngen","Helmet and lock":"Helm und Schloss","Home cooking":"Hausmannskost","Homemade lemonade":"Hausgemachte Limonade","Honey cake":"Honigkuchen","Horse riding":"Reiten",hour:"Std.","Inside and out":"Innen und au\xDFen","Jump start":"Starthilfe","Labour only, 30 minutes":"Nur Arbeit, 30 Minuten","Labour per axle, 1 hour":"Arbeit pro Achse, 1 Stunde","Labour; battery sold separately":"Arbeit; Batterie wird extra berechnet","Lane for an hour":"Bahn pro Stunde","Largest fleet":"Gr\xF6\xDFte Flotte","Lemon and mint. 400 ml":"Zitrone und Minze. 400 ml","Lift, inspection, list of work. 40 minutes":"Hebeb\xFChne, Pr\xFCfung, Arbeitsliste. 40 Minuten","Live music":"Livemusik","Mats are provided.":"Matten sind vorhanden.","Miso soup":"Misosuppe","Mobile car electrician":"Mobiler Kfz-Elektriker","Mozzarella, gorgonzola, parmesan, cheddar. 30 cm":"Mozzarella, Gorgonzola, Parmesan, Cheddar. 30 cm","Oil and filter change":"\xD6l- und Filterwechsel","One class":"Eine Stunde","One night":"Eine Nacht","One room":"Ein Zimmer","One room, 60 minutes":"Ein Raum, 60 Minuten","One screen, original versions on Tuesdays.":"Ein Saal, dienstags Originalfassungen.","One-hour ride":"Ausritt, 1 Stunde","Open from April to October.":"Ge\xF6ffnet von April bis Oktober.","Own tools":"Eigenes Werkzeug","Paddleboard, 1 hour":"SUP-Board, 1 Stunde","Paddleboards and boats":"SUP und Boote","Parcel up to 10 kg":"Paket bis 10 kg","Parcels and documents":"Pakete und Dokumente","Per 1 kg":"Pro 1 kg","Per item":"Pro M\xF6belst\xFCck","Per kilometre":"Pro Kilometer","Per point":"Pro Stelle","Per team":"Pro Team",person:"Person","Pet grooming":"Hundesalon","Picked up within the hour.":"Abholung innerhalb einer Stunde.","Pizza salami":"Pizza Salami",Plumber:"Klempner","Pork neck, pickled onion, flatbread. 250 g":"Schweinenacken, Zwiebel, Fladenbrot. 250 g","Potato dumplings":"Kartoffeltaschen","Potato pancakes":"Kartoffelpuffer",Potatoes:"Kartoffeln","Pottery workshop":"T\xF6pferwerkstatt","Puncture repair":"Reifen flicken","Punctures are fixed right away, without booking.":"Platte Reifen reparieren wir sofort, ohne Termin.","Quiet horses for beginners.":"Ruhige Pferde f\xFCr Anf\xE4nger.","Range about 80 km":"Reichweite etwa 80 km","Replace a tap":"Armatur tauschen","Rolled after you order, fresh rice every two hours.":"Gerollt nach der Bestellung, alle zwei Stunden frischer Reis.","Romaine, chicken, parmesan, croutons. 280 g":"R\xF6mersalat, H\xE4hnchen, Parmesan, Cro\xFBtons. 280 g","Rowing boat, 1 hour":"Ruderboot, 1 Stunde","Rye bread":"Roggenbrot","Salmon, cream cheese, cucumber. 8 pieces, 260 g":"Lachs, Frischk\xE4se, Gurke. 8 St\xFCck, 260 g","Seasonal bouquet":"Saisonstrau\xDF","Seat at a table":"Platz am Tisch","Set for two":"Set f\xFCr zwei","Shelves, doors, furniture: one visit, one list.":"Regale, T\xFCren, M\xF6bel: ein Besuch, eine Liste.","Six lanes and a small kitchen.":"Sechs Bahnen und eine kleine K\xFCche.","Small group":"Kleine Gruppe","Socket or switch":"Steckdose oder Schalter",Soup:"Suppe","Spicy salami, mozzarella. 30 cm":"Pikante Salami, Mozzarella. 30 cm","Still water":"Stilles Wasser","Sushi and rolls":"Sushi und Rolls","Suspension check":"Fahrwerk pr\xFCfen","The dough rests for 24 hours, the oven burns beech wood.":"Der Teig ruht 24 Stunden, der Ofen brennt mit Buchenholz.","The price is agreed before work starts.":"Der Preis steht vor Arbeitsbeginn fest.","The same person every time, if you like.":"Auf Wunsch kommt immer dieselbe Person.","Three hours, towel included":"Drei Stunden, Handtuch inklusive","Three rolls and nigiri, 24 pieces, 760 g":"Drei Rolls und Nigiri, 24 St\xFCck, 760 g","Thursday to Saturday":"Donnerstag bis Samstag",Ticket:"Eintritt","Tofu, seaweed, spring onion. 300 ml":"Tofu, Algen, Fr\xFChlingszwiebel. 300 ml","Tomatoes, mozzarella, basil. 30 cm":"Tomaten, Mozzarella, Basilikum. 30 cm","Tow outside town":"Abschleppen au\xDFerorts","Tow truck":"Abschleppdienst","Tow within town":"Abschleppen im Ort","Twelve thin layers":"Zw\xF6lf d\xFCnne Schichten","Two people, breakfast":"Zwei Personen, Fr\xFChst\xFCck","Two rooms for 2 to 6 people.":"Zwei R\xE4ume f\xFCr 2 bis 6 Personen.","Two-hour class":"Kurs, 2 Stunden","Two-hour walk":"Rundgang, 2 Stunden","Tyre change, 4 wheels":"Reifenwechsel, 4 R\xE4der","Tyre service":"Reifenservice","Up to 10 km":"Bis 10 km","Up to 25 m\xB2":"Bis 25 m\xB2","Up to 3 m":"Bis 3 m H\xF6he","Up to 3 people":"Bis 3 Personen","Up to 6 people":"Bis 6 Personen","Usually there within half an hour.":"Meist innerhalb einer halben Stunde da.","Vest and dry bag":"Weste und Packsack","Wash, cut, claws":"Waschen, Schneiden, Krallen","We bring our own booster":"Mit eigenem Starthilfeger\xE4t","We pick your groceries by hand and give them to the courier.":"Wir packen Ihren Einkauf von Hand und geben ihn dem Kurier.","We roast on Tuesdays and bake every morning from five.":"Wir r\xF6sten dienstags und backen jeden Morgen ab f\xFCnf.","We show you the worn part and agree the price first.":"Wir zeigen das verschlissene Teil und kl\xE4ren vorher den Preis.","While you wait":"Direkt zum Mitnehmen",Window:"Fenster","With a guide":"Mit Begleitung","With a sauce of your choice. 150 g":"Mit So\xDFe nach Wahl. 150 g","With berries":"Mit Beeren","With sour cream. 5 pieces":"Mit Schmand. 5 St\xFCck","Wood-fired, with a river plunge.":"Holzofen, mit Sprung in den Fluss.","Your cup is fired and ready in a week.":"Ihre Tasse ist in einer Woche gebrannt.","Your tap or ours":"Ihre Armatur oder unsere"};var J={de:"DE",en:"EN"},je={de:"de-DE",en:"en-IE"},tn={de:{...en,...Xt}},ua={de:{"Online now: ":"Jetzt online: ","Finished today (":"Heute abgeschlossen (","New order No. ":"Neue Bestellung Nr. ","New ride No. ":"Neue Fahrt Nr. ","New application: ":"Neue Bewerbung: ","Courier needed: ":"Kurier gesucht: ","Found: ":"Gefunden: ","Invalid field: ":"Ung\xFCltiges Feld: ","Check the number: ":"Pr\xFCfen Sie die Zahl: ","Table ":"Tisch ","Rating ":"Bewertung ","Due ":"Offen "}},ha=()=>navigator.languages.some(e=>e.startsWith("de"))?"de":"en",B=s.ls.get("lang","");Object.hasOwn(J,B)||(B=ha());var nn=()=>{let e=Object.keys(J);B=e[(e.indexOf(B)+1)%e.length],s.ls.set("lang",B)},pa=Object.fromEntries(Object.entries(je).map(([e,t])=>[e,new Intl.NumberFormat(t,{style:"currency",currency:"EUR"})])),Ge=e=>pa[B].format(+e||0),Ue=e=>(+e||0).toLocaleString(je[B]),K=e=>{let t=tn[B];if(!t||!e)return e;let n=String(e).trim(),a=c=>Object.hasOwn(t,c);if(a(n))return String(e).replace(n,()=>t[n]);for(let[c,h]of Object.entries(ua[B]))if(n.startsWith(c))return h+K(n.slice(c.length));let i=n.match(/^No\. (\d+)(: )?(.*)$/);if(i)return`Nr. ${i[1]}${i[2]||""}${K(i[3])}`;let l=n.match(/^([\s\S]*?)([.,:]+)$/);return l&&a(l[1])?String(e).replace(n,()=>t[l[1]]+l[2]):e},an=e=>{if(!tn[B])return;let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),n;for(;n=t.nextNode();){let a=K(n.data).replace(/(\d) min\b/g,"$1 Min");a!==n.data&&(n.data=a)}for(let a of e.querySelectorAll("[placeholder],[aria-label]"))for(let i of["placeholder","aria-label"]){let l=a.getAttribute(i),c=l&&K(l);c&&c!==l&&a.setAttribute(i,c)}};var _e={after:null},r=e=>String(e??"").replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),ma={map:"M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14",cash:"M3 7h18v10H3zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 10v4M18 10v4",gear:"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100",bell:"M6 17h12l-1.500-2.500V10a4.500 4.500 0 0 0-9 0v4.500zM10 20h4",nav:"M20 4L4 11l7 2 2 7z",people:"M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19c.5-3.500 3-5 6-5s5.500 1.500 6 5M16 5.500a3 3 0 0 1 0 5.500M18 14.500c2 .6 3 2 3.300 4.500",star:"M12 4l2.500 5.200 5.500.8-4 4 1 5.700-5-2.700-5 2.700 1-5.700-4-4 5.500-.8z",home:"M4 11l8-7 8 7v9h-5v-6H9v6H4z",bag:"M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0",list:"M7 4h10v16l-2.5-2-2.5 2-2.5-2L7 20zM10 9h4M10 13h4",user:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1-4 4-6 8-6s7 2 8 6",back:"M15 5l-7 7 7 7",heart:"M12 20C5 15 3 12 3 8.500a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1C21 12 19 15 12 20z",phone:"M6 3h4l1.500 5L9 10c1 2.500 2.500 4 5 5l2-2.500 5 1.500v4c0 2-1 3-3 3C10 21 3 14 3 6c0-2 1-3 3-3z",find:"M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5",bolt:"M13 3L5 14h6l-1 7 8-11h-6z",x:"M6 6l12 12M18 6L6 18",check:"M5 12l5 5 9-10",snd:"M4 10v4h4l5 4V6L8 10zM16 9q3 3 0 6",swap:"M8 4v15M4 15l4 4 4-4M16 20V5M12 9l4-4 4 4",plus:"M12 5v14M5 12h14",pin:"M12 21c5-6 7-9 7-12a7 7 0 0 0-14 0c0 3 2 6 7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",table:"M3 9h18M6 9v10M18 9v10M9 5h6"},N=e=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ma[e]}"/></svg>`,A=e=>`<span class="num">${Ge(e)}</span>`,oe=e=>String(e).padStart(2,"0"),qe=(e=new Date)=>`${e.getFullYear()}-${oe(e.getMonth()+1)}-${oe(e.getDate())}`,fe=e=>{let t=new Date(e);return`${oe(t.getHours())}:${oe(t.getMinutes())}`},de=e=>{let t=new Date(e);return`${oe(t.getDate())}.${oe(t.getMonth()+1)}, ${fe(e)}`},rn=new Date(Date.now()+36e5*2),w={os:Pe,inapp:Ut,standalone:Ce,sheet:null,q:"",group:"",tab:"",offline:!navigator.onLine},o={date:qe(rn),time:oe(rn.getHours())+":00",guests:2,cls:"eco",pay:"cash",mode:"delivery",...s.ls.get("me",{})},ee={},O={},Ze=(e,t="pic")=>d`
    <div class="${t}">
      ${s.photo(e.photo)?`<img src="${r(s.photo(e.photo))}" alt="" loading="lazy">`:U(e.scene)}
    </div>
  `,mt=e=>d`
    <div class="art">
      ${s.photo(e.photo)?`<img src="${r(s.photo(e.photo))}" alt="" loading="lazy">`:Jt(e)}
    </div>
  `,v=(e,t,n={})=>d`
    <label class="f">
      <span>${t}</span>
      <input id="f-${e}" data-f="${e}" value="${r(o[e])}" type="${n.type||"text"}" ${n.attr||""} placeholder="${r(n.ph||"")}">
    </label>
  `,Q=(e,t,n="")=>d`
    <label class="f">
      <span>${t}</span>
      <textarea id="f-${e}" data-f="${e}" placeholder="${r(n)}">${r(o[e])}</textarea>
    </label>
  `,Ie=(e,t,n)=>d`
    <label class="f">
      <span>${t}</span>
      <select id="f-${e}" data-f="${e}">
        ${n.map(([a,i])=>`<option value="${r(a)}" ${String(o[e])===String(a)?"selected":""}>${r(i)}</option>`).join("")}
      </select>
    </label>
  `,ga=(e,t)=>d`
    <div class="seg">
      ${t.map(([n,a])=>d`
        <button type="button" class="${o[e]===n?"on":""}" aria-pressed="${o[e]===n}" data-a="set" data-v="${e}:${n}">${a}</button>
      `).join("")}
    </div>
  `,le=e=>e?`<a class="phone" href="tel:${r(String(e).replace(/[^+\d]/g,""))}">${r(e)}</a>`:"",fa=e=>e.phone?le(e.phone):'<span class="mute">Phone number coming soon</span>',j=(e,t,n,a="")=>d`
    <div class="empty">
      <div class="pic">${U(e)}</div>
      <h2>${t}</h2>
      <p class="mute">${n}</p>${a}
    </div>
  `;function un(e,t){let n=[...e.childNodes],a=[...t.childNodes];a.forEach((i,l)=>{let c=n[l];if(!c)return e.append(i);if(c.nodeType!==i.nodeType||c.nodeName!==i.nodeName||c.nodeType===1&&c.dataset?.k!==i.dataset?.k)return c.replaceWith(i);if(c.nodeType!==1){c.data!==i.data&&(c.data=i.data);return}if(c.isEqualNode(i))return sn(c);if(c.classList.contains("lmap")){i.dataset.m!==void 0&&(c.dataset.m=i.dataset.m);return}if(c.classList.contains("scene")){let h=c.classList.contains("off");c.classList.remove("off"),c.isEqualNode(i)?h&&c.classList.add("off"):c.replaceWith(i);return}for(let h of[...c.attributes])i.hasAttribute(h.name)||c.removeAttribute(h.name);for(let h of i.attributes)c.getAttribute(h.name)!==h.value&&c.setAttribute(h.name,h.value);un(c,i),sn(c)}),n.slice(a.length).forEach(i=>i.remove())}var sn=e=>{let t=e.dataset?.f;t&&e!==document.activeElement&&e.value!==String(o[t]??"")&&(e.value=o[t]??"")},ba=new IntersectionObserver(e=>e.forEach(t=>t.target.classList.toggle("off",!t.isIntersecting))),va=s.ROLE==="admin"?"admin":"work",gt=()=>{let e="";try{e=decodeURIComponent(location.hash.slice(1))}catch{}return s.ROLE?va:e||"client"},on="";function Ye(){let e=gt(),t=ee[e]||e.startsWith("p-")&&ee.partner||e.startsWith("o-")&&ee.order||ee.client,n=document.createElement("template"),a;try{a=t(e)}catch(l){console.error(l),a=j("plumb","The screen did not open","Refresh the page or go back to the main screen.",'<button class="btn" data-a="go" data-v="client">Main screen</button>')}n.innerHTML=a+(w.sheet?d`
        <div class="ovl" data-a="shut" data-k="ovl">
          <div class="sheet" tabindex="-1" role="dialog" aria-modal="true" data-k="sheet">${w.sheet()}</div>
        </div>
      `:""),an(n.content);let i=document.getElementById("app");un(i,n.content),i.querySelectorAll(".scene").forEach(l=>ba.observe(l)),on!==e&&(on=e,scrollTo(0,0)),_e.after?.(),document.documentElement.lang=B}var dn,I=()=>{cancelAnimationFrame(dn),dn=requestAnimationFrame(Ye)},hn=e=>{if(s.ROLE){location.href=e==="client"?"./":"./#"+e;return}w.sheet=null,ut(),w.snd=!1,gt()===e?I():location.hash=e};addEventListener("hashchange",()=>{w.sheet=null,w.q="",w.group="",w.tab="",ut(),w.snd=!1,I()});var _=e=>{w.sheet=e,I(),setTimeout(()=>document.querySelector(".sheet")?.focus({preventScroll:!0}),60)},ln,S=(e,t)=>{document.querySelector(".toast")?.remove();let n=document.createElement("div");n.className="toast"+(t?" err":""),n.setAttribute("role","status"),n.textContent=K(e),document.body.append(n),clearTimeout(ln),ln=setTimeout(()=>n.remove(),t?6e3:3800)},C=(e,t,n)=>{if(e)return;let a=Error(t);throw a.user=1,a.field=n,a},pt=!1;document.addEventListener("click",async e=>{let t=e.target.closest("[data-a]");if(!t||t.dataset.a==="shut"&&t.classList.contains("ovl")&&e.target!==t)return;Qt();let n=O[t.dataset.a];if(n&&(t.tagName!=="A"&&e.preventDefault(),!pt)){pt=!0;try{await n(t.dataset.v,t)}catch(a){a.user||console.error(a),S(a.user?a.message:"Something went wrong, please try again",!0),a.field&&document.getElementById("f-"+a.field)?.focus()}pt=!1,I()}});var cn=["name","phone","addr"];document.addEventListener("input",e=>{let t=e.target.dataset?.f;t&&(o[t]=e.target.value,cn.includes(t)&&s.ls.set("me",Object.fromEntries(cn.map(n=>[n,o[n]]))),(e.target.dataset.live!==void 0||e.target.tagName==="SELECT"||/date|time|number/.test(e.target.type))&&I())});document.addEventListener("change",async e=>{let t=e.target.dataset?.file;if(!(!t||!e.target.files[0])){try{S("Uploading the photo\u2026"),await O["file-"+t](await s.upload(e.target.files[0]),e.target),S("Photo saved")}catch(n){S(n.user?n.message:"The photo did not upload",!0)}I()}});document.addEventListener("keydown",e=>{e.key==="Escape"&&w.sheet&&(w.sheet=null,I()),(e.key==="Enter"||e.key===" ")&&e.target.matches?.("g[data-a]")&&(e.preventDefault(),e.target.dispatchEvent(new MouseEvent("click",{bubbles:!0})))});addEventListener("online",()=>{w.offline=!1,I()});addEventListener("offline",()=>{w.offline=!0,I()});Object.assign(O,{go:hn,shut:()=>{w.sheet=null},set:e=>{let t=e.indexOf(":");o[e.slice(0,t)]=e.slice(t+1)},tab:e=>{w.tab=e,scrollTo(0,0)},group:e=>{w.group=w.group===e?"":e}});var Ve=e=>`<span class="tag ${r(e.status)}">${ot[e.status]||r(e.status)}</span>`,wa=e=>{let t=x(e)&&e.status!=="done"?["new",e.status]:st[e.mode]||[],n=t.indexOf(e.status);return d`
    <ol class="steps">
      ${t.map((a,i)=>d`
        <li class="${i<n||e.status==="done"?"did":i===n?"now":""}">
          <span>${ot[a]}</span>
          <span class="num sm">
            ${(l=>l?fe(l.t):"")((e.log||[]).find(l=>l.s===a))}
          </span>
        </li>
      `).join("")}
    </ol>
  `},be=e=>e.mode==="ride"?d`
      <p>
        <b>${r(e.ride.from.text)||"Point on the map"}</b> → <b>${r(e.ride.to.text)||"Point on the map"}</b>, ${Ue(e.km)} km, <span>${(Ae[e.ride.cls]||[""])[0]}</span>
      </p>
    `:(e.items||[]).length?`<ul>${e.items.map(t=>`<li><span>${r(t.name)}</span> \xD7 ${+t.n}</li>`).join("")}</ul>`:"",Je=e=>d`
    <div class="ticket">
      <h4>MULTI</h4>
      <p style="text-align:center">${r(e.pname)}</p>
      <hr>
      <div>
        <span>Order</span>
        <b>No. ${r(e.num)}</b>
      </div>
      <div>
        <span>Time</span>
        <span>${de(e.ts)}</span>
      </div>
      <div>
        <span>Method</span>
        <span>${me[e.mode]}</span>
      </div>
      ${e.table?`<div><span>Table</span><b>${r(e.table)}, ${r(e.time)}</b></div>`:""}
      <hr>
      ${e.mode==="ride"?be(e):(e.items||[]).map(t=>`<div><span>${r(t.name)} \xD7 ${+t.n}</span><span>${Ge(t.price*t.n)}</span></div>`).join("")}${e.mode==="delivery"?`<div><span>Delivery</span><span>${Ge(e.total-e.items.reduce((t,n)=>t+n.price*n.n,0))}</span></div>`:""}
      <hr>
      <div style="font-weight:700;font-size:18px">
        <span>Total</span>
        <span>${A(e.total)}</span>
      </div>
      ${e.total?`<div><span>Payment</span><span>${ge[e.pay]}</span></div>`:""}
      <span class="stamp" style="color:${e.paid||!e.total?"#0b7a4b":"#c4271b"}">
        ${e.total?e.paid?"Paid":"Not paid":"Reservation, no payment"}
      </span>
    </div>
  `,ft=e=>`<div class="prn"></div><div class="paper">${Je(e)}</div>`;var ya={lat:51.1634,lng:10.4477},vt=()=>s.conf().center||ya,pn,fn=()=>pn||=new Promise((e,t)=>{let n=document.createElement("link");n.rel="stylesheet",n.href="vendor/leaflet.css",document.head.append(n);let a=document.createElement("script");a.src="vendor/leaflet.js",a.onload=e,a.onerror=()=>{pn=null,t()},document.head.append(a)}),mn={a:'<b class="mk a"></b>',b:'<b class="mk b"></b>',me:'<b class="mk me"></b>',car:`<svg class="mk car" viewBox="-70 -72 150 88">${qt("#ffcf1a",1)}</svg>`,bike:`<svg class="mk car" viewBox="-46 -78 100 92">${Zt()}</svg>`,home:'<b class="mk shop"></b>'},ce=(e,t,n={})=>d`
    <div class="lmap ${n.cls||""}" data-k="map-${r(e)}" data-m="${r(JSON.stringify({pts:t.filter(a=>a&&a.lat),route:!!n.route}))}">
      <p>Loading the map…</p>
    </div>
  `,Qe={};async function ka(e,t){let n=[e.lat,e.lng,t.lat,t.lng].map(a=>(+a).toFixed(4)).join();return Qe[n]||(Qe[n]=fetch(`https://router.project-osrm.org/route/v1/driving/${e.lng},${e.lat};${t.lng},${t.lat}?overview=full&geometries=geojson`).then(a=>a.json()).then(a=>a.routes[0].geometry.coordinates.map(i=>[i[1],i[0]])).catch(()=>(setTimeout(()=>delete Qe[n],6e4),null))),Qe[n]}var wt=new Set,bn=(e,t)=>{e.innerHTML="";let n=L.map(e,{zoomControl:!1,attributionControl:!0,zoomAnimation:!1,inertia:!1,...t});return n.attributionControl.setPrefix(!1),L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'\xA9 <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(n),wt.add(e),e._m=n,new ResizeObserver(()=>e.isConnected&&n._mapPane&&n.invalidateSize()).observe(e),n};async function $a(){for(let t of wt)t.isConnected||(t._m.stop().off().remove(),wt.delete(t));let e=[...document.querySelectorAll(".lmap[data-m]")];if(e.length){try{await fn()}catch{e.forEach(t=>t.innerHTML="<p>The map did not load. Check your internet connection.</p>");return}for(let t of e){if(!t.isConnected||t._was===t.dataset.m)continue;let n=!t._m,a=JSON.parse(t.dataset.m),i=t._m||bn(t,{dragging:!L.Browser.mobile,scrollWheelZoom:!1}),l=t._pts||{},c={};t._was=t.dataset.m,a.pts.forEach((y,z)=>{let g=y.i+(y.id||z);c[g]=l[g]||L.marker([y.lat,y.lng],{icon:L.divIcon({className:"",html:mn[y.i]||mn.b,iconSize:[40,40],iconAnchor:y.i==="b"||y.i==="a"?[20,36]:[20,20]}),interactive:!!y.t}).addTo(i),c[g].setLatLng([y.lat,y.lng]),y.t&&c[g].bindTooltip(String(y.t).replace(/[<>&]/g,""))});for(let y in l)c[y]||l[y].remove();t._pts=c;let h=a.pts.filter(y=>!["car","bike","me"].includes(y.i)).map(y=>y.lat+","+y.lng).join(";"),$=y=>i.fitBounds(L.latLngBounds(y).pad(.22),{maxZoom:16,animate:!1});if(n||t._sig!==h){t._sig=h,a.pts.length>1?$(a.pts.map(g=>[g.lat,g.lng])):i.setView(a.pts[0]?[a.pts[0].lat,a.pts[0].lng]:[vt().lat,vt().lng],a.pts[0]?15:s.conf().center?13:6),t._line?.remove();let y=a.pts.find(g=>g.i==="a"||g.i==="home"),z=a.pts.find(g=>g.i==="b");a.route&&y&&z&&(t._line=L.polyline([[y.lat,y.lng],[z.lat,z.lng]],{color:"#ff4a3d",weight:5,opacity:.8,dashArray:"2 10",lineCap:"round"}).addTo(i),ka(y,z).then(g=>{g&&t.isConnected&&t._sig===h&&(t._line.setStyle({dashArray:null}).setLatLngs(g),$(g))}))}}}}var kt=()=>new Promise((e,t)=>navigator.geolocation?navigator.geolocation.getCurrentPosition(n=>e({lat:n.coords.latitude,lng:n.coords.longitude}),n=>t(Object.assign(Error(n.code===1?"Location access is blocked. Allow it in settings or search for the address.":"Could not find your location. Search for the address."),{user:1})),{enableHighAccuracy:!0,timeout:12e3,maximumAge:3e4}):t(Object.assign(Error("This browser cannot detect location"),{user:1}))),vn=()=>B==="de"?"de,en":"en,de",wn=e=>[e.road||e.pedestrian||e.footway||e.neighbourhood||e.suburb,e.house_number].filter(Boolean).join(", "),yt=async e=>{try{let t=await(await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${e.lat}&lon=${e.lng}&accept-language=${vn()}`)).json();return wn(t.address||{})||(t.display_name||"").split(",").slice(0,2).join(",")}catch{return""}},Sa=async(e,t)=>{let n=s.conf().center,a=n&&!t?`&viewbox=${n.lng-.4},${n.lat+.3},${n.lng+.4},${n.lat-.3}&bounded=1`:"&countrycodes=de,at,ch,lu,li";return(await(await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=6&accept-language=${vn()}${a}&q=${encodeURIComponent(e)}`)).json()).map(l=>({lat:+l.lat,lng:+l.lon,text:t?l.display_name.split(",").slice(0,3).join(","):wn(l.address||{})||l.display_name.split(",").slice(0,2).join(","),sub:l.display_name}))},P;function Xe(e,t,n,a){P={title:e,done:n,city:a,at:t?.lat?{...t}:null,res:[]},o.pq="",_(()=>d`
        <h2>${e}</h2>
        <form class="row pf">
          <input id="f-pq" data-f="pq" value="${r(o.pq)}" placeholder="${a?"City name":"Street and building"}" aria-label="Address" autocomplete="off" enterkeyhint="search">
          <button class="btn small" type="submit" data-a="pfind">Find</button>
        </form>
        ${P.res.length?d`
          <div class="cmp">
            ${P.res.map((i,l)=>`<button data-a="pset" data-v="${l}"><b>${r(i.text)}</b><small>${r(i.sub)}</small></button>`).join("")}
          </div>
        `:P.none?'<p class="mute">Not found. Refine the address or move the map.</p>':""}
        <div class="lmap pick" data-k="pick"></div>
        <p class="ptxt">
          <b>
            ${P.at?.text?r(P.at.text):"Move the map under the pin"}
          </b>
        </p>
        <div class="row">
          ${a?"":`<button class="btn lite" data-a="pme">${N("pin")}<span>Where am I</span></button>`}
          <button class="btn hot grow" data-a="pok">Ready</button>
        </div>
      `),setTimeout(Ta,120)}var gn;async function Ta(){let e=document.querySelector(".lmap.pick");if(!e||e._m)return;try{await fn()}catch{return}if(!e.isConnected||e._m)return;let t=P.at||vt(),n=bn(e,{});e.insertAdjacentHTML("beforeend",'<i class="aim"></i>'),n.setView([t.lat,t.lng],P.at?16:P.city||!s.conf().center?6:13),n.on("dragend zoomend",()=>{if(n._quiet){n._quiet=0;return}let a=n.getCenter(),i=P.at={lat:+a.lat.toFixed(6),lng:+a.lng.toFixed(6),text:""};clearTimeout(gn),P.city||(gn=setTimeout(async()=>{let l=await yt(i);P.at===i&&(i.text=l||"Point on the map",I())},700))})}var bt=e=>{P.at=e,P.res=[];let t=document.querySelector(".lmap.pick")?._m;t&&(t._quiet=1,t.setView([e.lat,e.lng],P.city?12:17,{animate:!1}),setTimeout(()=>t._quiet=0,300))};Object.assign(O,{pfind:async()=>{C(o.pq?.trim(),"Enter an address","pq"),document.activeElement?.blur();try{P.res=await Sa(o.pq.trim(),P.city)}catch{C(0,"Address search is not responding. Move the map.")}P.none=!P.res.length,P.res.length===1&&bt(P.res[0])},pset:e=>bt(P.res[e]),pme:async()=>{let e=await kt();e.text=await yt(e)||"My location",bt(e)},pok:async()=>{C(P.at,"Choose a place on the map");let e=P.at;!e.text&&!P.city&&(e.text=await yt(e)||"Point on the map"),w.sheet=null,await P.done({lat:e.lat,lng:e.lng,text:String(e.text||o.pq||"").slice(0,110)})}});var yn=(e,t)=>"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(e?.lat?`${e.lat},${e.lng}`:[s.conf().city,t].filter(Boolean).join(", "));_e.after=$a;var ve=null;addEventListener("beforeinstallprompt",e=>{e.preventDefault(),ve=e,I()});var kn=()=>!!ve;O.inst=async()=>{ve&&(ve.prompt(),await ve.userChoice,ve=null)};var k=s.ROLE,ze=Rt,we=Wt[k]||[],Ee=e=>s.orders().find(t=>t.id===e),et=()=>s.ses&&s.partner(s.ses.id),R={courier:["MULTI Courier","scooter","parcel"],driver:["MULTI Driver","car","taxi"],restaurant:["MULTI Restaurant","pot","pizza"],taxi:["MULTI Taxi","car","taxi"],partner:["MULTI Partner","tool","lift"],admin:["MULTI Admin","gear","quest"]}[k],Le=e=>String(e||"").replace(/[^+\d]/g,""),q=()=>new Date().setHours(0,0,0,0),ue=(e,t)=>d`
    <div class="pin">
      ${v(e,t,{type:"password",attr:'inputmode="numeric" maxlength="6" autocomplete="off"'})}
    </div>
  `,W=(e,t,n,a="")=>{t.length||(a=`<button class="btn lite small" data-a="lang" aria-label="Change language">${J[B]}</button>`);let i=w.tab||t[0]?.[0];return d`
    <div class="wk ${t.length?"":"solo"}">
      <header class="top">
        <div class="wrap">
          <h3 class="grow">${e}</h3>${a}
        </div>
      </header>
      <main class="wrap">${n}</main>
      ${t.length?d`
        <nav class="wtabs" aria-label="Sections">
          ${t.map(([l,c,h,$])=>d`
            <button class="${i===l?"on":""}" ${i===l?'aria-current="page"':""} data-a="tab" data-v="${l}">${N(c)}
              <span>${h}</span>${$?`<b class="dot">${$}</b>`:""}
            </button>
          `).join("")}
        </nav>
      `:""}
    </div>
  `},he=e=>`<div class="kpi">${e.map(([t,n])=>`<div><b>${t}</b><span>${n}</span></div>`).join("")}</div>`,ae=()=>w.standalone?"":d`
      <div class="box">
        <h3>Put the icon on your screen</h3>
        ${kn()?'<button class="btn lite" data-a="inst">Install the app</button>':d`
          <p class="mute">
            ${w.inapp?"Open this link in Safari or Chrome: an icon cannot be added from a messenger.":w.os==="ios"?"On iPhone: tap Share, then Add to Home Screen, then Add.":w.os==="android"?"On Android: open the browser menu with three dots and choose Add to Home screen.":"On a computer: click the install icon in the address bar of Chrome or Edge. On a phone, open the same link."}
          </p>
        `}
      </div>
    `,ye=()=>d`
    <div class="box">
      <h3>Change PIN</h3>${ue("npin","New PIN, 6 digits")}
      <button class="btn lite" data-a="mypin">Change</button>
    </div>
  `,ke=()=>s.pushIs()?"":d`
      <div class="box">
        <h3>Notifications</h3>
        <p class="mute">They arrive even when the app is closed.</p>
        <button class="btn lite" data-a="push">${N("bell")}
          <span>Turn on</span>
        </button>
      </div>
    `,$t=["name","phone","addr","hours","about","fee","freeFrom","min","eta","pay","base","km","wait","tag","car","color","plate","move","rate","tables"],$n=["fee","freeFrom","min","base","km","wait","tables"],pe=e=>{o._p!==e.id&&($t.forEach(t=>o["p_"+t]=e[t]??""),o.p_light=(e.light||[]).map(t=>t.join(" - ")).join(`
`),o._p=e.id)};var ie,Sn=0,H=null,Tn,An=async()=>{ie==null&&(H=await kt().catch(()=>null),H?s.api("pos",H).catch(()=>{}):S("Without location the customer will not see you on the map. Allow it in settings.",!0),St())},St=()=>{ie!=null||!navigator.geolocation||(ie=navigator.geolocation.watchPosition(e=>{H={lat:e.coords.latitude,lng:e.coords.longitude},Date.now()-Sn>12e3&&(Sn=Date.now(),s.api("pos",H).catch(()=>{}),I())},()=>{},{enableHighAccuracy:!0,maximumAge:1e4}),navigator.wakeLock?.request("screen").then(e=>Tn=e,()=>{}))},Tt=()=>{ie!=null&&navigator.geolocation.clearWatch(ie),ie=null,Tn?.release?.()};var tt=e=>{let t=s.orders().filter(g=>g.status==="done"&&(k==="courier"||k==="driver"?g.courier===e.id:g.pid===e.id)),n=g=>g.log?.at(-1)?.t||g.ts,a=g=>k==="courier"||k==="driver"?$e(g):te(g),i=g=>A(t.filter(g).reduce((D,m)=>D+a(m),0)),l=864e5,c=+(e.rate===""||e.rate==null?s.conf().fee:e.rate),h=k==="courier"?0:t.filter(g=>Ke(g)===e.id&&n(g)>(e.settled||0)).reduce((g,D)=>g+te(D),0)*c/100,$=k==="courier"?t.filter(g=>g.pay==="cash"&&n(g)>q()).reduce((g,D)=>g+D.total-$e(D),0):0,y=Array.from({length:7},(g,D)=>{let m=q()-(6-D)*l;return[new Date(m+4e7).toLocaleDateString(je[B],{weekday:"short"}),t.filter(M=>n(M)>=m&&n(M)<m+l).reduce((M,b)=>M+a(b),0)]}),z=Math.max(1,...y.map(g=>g[1]));return d`${he([[i(g=>n(g)>q()),"today"],[i(g=>n(g)>q()-6*l),"in 7 days"],[t.length,"orders in 60 days"]])}
    <div class="days">
      ${y.map(([g,D])=>`<div><i style="height:${Math.max(2,D/z*100)}%"></i><span>${g}</span></div>`).join("")}
    </div>
    ${k==="courier"?d`
      <div class="box">
        <div class="line">
          <span>To hand to restaurants from today's cash</span>
          <b class="price">${A($)}</b>
        </div>
      </div>
    `:k==="taxi"?"":d`
      <div class="box">
        <div class="line">
          <span>
            <span>Service commission</span> ${c}%</span>
          <b class="price">${A(h)}</b>
        </div>
        <p class="sm mute">
          ${e.settled?`<span>Last settlement</span> ${de(e.settled)}`:"No settlements yet."}
        </p>
      </div>
    `}
    <h2 class="sh">History</h2>
    <div class="list">
      ${t.slice(0,50).map(g=>d`
        <div class="line box">
          <span>
            <b>No. ${r(g.num)}</b>, ${de(n(g))}
            <br>
            <span class="mute sm">
              ${g.mode==="ride"?r(g.ride.to.text):r(k==="courier"?g.pname:g.name)}
            </span>
          </span>
          <b>${A(a(g))}</b>
        </div>
      `).join("")||'<p class="mute">Completed orders will appear here.</p>'}
    </div>
  `};var at=e=>s.orders().filter(t=>t.courier===e.id&&!x(t)),$e=e=>e.mode==="ride"?e.total:e.cfee||0,nt=(e,t)=>e?.lat&&t?.lat?jt(e,t):0,At=e=>e?`${Ue(e)} km`:"",Aa=e=>e.paid?'<b class="ok">Paid</b>':e.pay==="cash"?`<span>Collect in cash</span> <b>${A(e.total)}</b>`:`<span>The customer transfers</span> <b>${A(e.total)}</b>`,Pa=e=>e.mode==="ride"?{accepted:["Pick up the customer",e.ride.from,"I have arrived","arrived"],arrived:["Wait for the customer",e.ride.from,"Let's go","riding"],riding:["Drive the customer",e.ride.to,"Finish","done"]}[e.status]:{cooking:["Go to the restaurant",e.from,"The food is being prepared",""],ready:["Collect the order",e.from,"Picked up, going to the customer","onway"],onway:["Deliver to the customer",e.to,"Finish","done"]}[e.status],Ca=e=>{let[t,n,a,i]=Pa(e),l=s.partner(e.pid)||{},c=e.mode==="ride",h=!c&&e.status!=="onway",$=c?n.text:h?l.addr:e.addr,y=i==="done"&&!e.paid&&e.total;return d`
    <section class="job" data-k="job-${r(e.id)}">
      ${ce("job"+e.id,[c?{...e.ride.from,i:"a"}:e.from&&{...e.from,i:"home"},(c?e.ride.to:e.to)&&{...c?e.ride.to:e.to,i:"b"},H&&{...H,i:c?"car":"bike"}],{route:1,cls:"big"})}
      <div class="jcard">
        <div class="row sp">
          <h2>${t}</h2>
          <span class="tag">No. ${r(e.num)}</span>
        </div>
        <p class="big">${r(h?l.name:"")||""}${h&&$?", ":""}${r($)||(h?"":"Ask for the address by phone")}</p>
        ${!h&&!c&&e.to?.text&&!e.addr.includes(e.to.text)?`<p class="mute">${r(e.to.text)}</p>`:""}${e.note?`<p class="note">${r(e.note)}</p>`:""}
        <div class="two">
          <a class="btn lite" href="${r(yn(n,$))}" target="_blank" rel="noopener">${N("nav")}
            <span>Navigate</span>
          </a>
          ${(h?l.phone:e.phone)?d`
            <a class="btn lite" href="tel:${r(Le(h?l.phone:e.phone))}">${N("phone")}
              <span>${h?"Restaurant":r(e.name)}</span>
            </a>
          `:'<span class="btn lite mute">No phone number</span>'}
        </div>${h&&!c?be(e):""}
        <div class="line">
          <span>${Aa(e)}</span>
          <span class="mute">
            <span>You earn</span> ${A($e(e))}
          </span>
        </div>
        ${i?d`
          <button class="btn go" data-a="${y?"paydone":"next"}" data-v="${r(e.id)}">
            ${y?`<span><span>Received</span> ${A(e.total)}, <span>finish</span></span>`:a}
          </button>
        `:`<p class="wait">${a}${e.eta?`, <span>ready at</span> ${fe(e.eta)}`:""}</p>`}${["accepted","cooking","ready"].includes(e.status)?`<button class="link" data-a="drop" data-v="${r(e.id)}">Give up this order</button>`:""}
      </div>
    </section>
  `},Ma=e=>{let t=e.mode==="ride"?e.ride.from:e.from,n=e.mode==="ride"?e.ride.to:e.to,a=nt(H,t);return d`
    <article class="ord fresh" data-k="${r(e.id)}">
      <div class="row sp">
        <b class="sum">${A($e(e))}</b>
        <span class="mute">${a?`<span>to you</span> ${At(a)}`:""}</span>
      </div>
      ${e.mode==="ride"?d`
        <p class="way2">
          <b class="mk a"></b>${r(t.text)||"Point on the map"}
        </p>
        <p class="way2">
          <b class="mk b"></b>${r(n.text)||"Point on the map"}
        </p>
        <p class="mute">${At(e.km)}, <span>${Ae[e.ride.cls][0]}</span>, <span>${ge[e.pay]}</span></p>
      `:d`
        <h3>${r(e.pname)}</h3>
        <p class="mute">${r(s.partner(e.pid)?.addr)}</p>
        <p>${t&&n?`<span>trip</span> ${At(nt(t,n))}, `:""}
          <span>
            ${e.status==="ready"?"ready now":e.eta?`${K("ready at")} ${fe(e.eta)}`:"being prepared"}
          </span>
        </p>
      `}${e.demo?'<span class="tag">Example</span>':""}
      <button class="btn go" data-a="take" data-v="${r(e.id)}">Take it</button>
    </article>
  `},Ba=e=>{let t=at(e).sort((h,$)=>($.status==="onway")-(h.status==="onway")||h.ts-$.ts),n=s.orders().filter(h=>h.free).sort((h,$)=>H?nt(H,h.mode==="ride"?h.ride.from:h.from)-nt(H,$.mode==="ride"?$.ride.from:$.from):h.ts-$.ts),a=s.orders().filter(h=>h.courier===e.id&&h.status==="done"&&h.ts>q());e.online&&ie==null&&navigator.geolocation&&St();let i=t.find(h=>h.id===o.cur)||t[0],l=k==="driver"?!t.length:t.length<3,c=t.length>1?d`
        <div class="chips">
          ${t.map(h=>d`
            <button class="chip ${h===i?"on":""}" data-a="set" data-v="cur:${r(h.id)}">No. ${r(h.num)}</button>
          `).join("")}
        </div>
      `:"";return`${i?c+Ca(i):""}${!e.online&&!i?d`
    <div class="offl2">
      <div class="pic">${U("night")}</div>
      <h1>You are offline</h1>
      <p class="mute">Orders arrive once you go online.</p>
      <button class="btn go" data-a="onoff">Go online</button>
    </div>
  `:""}${e.online&&l?n.length?d`
    <h2 class="sh">${i?"You can take more":"Available orders"}</h2>
    <div class="cards wide">${n.map(Ma).join("")}</div>
  `:i?"":d`${ce("idle",[H&&{...H,i:k==="driver"?"car":"bike"}],{cls:"big"})}
    <div class="idle">
      <i></i>
      <div>
        <b>Looking for orders nearby</b>
        <p class="mute sm">A new order comes with a sound.</p>
      </div>
    </div>
    ${s.pushIs()?"":d`
      <button class="btn lite wide" data-a="push">${N("bell")}
        <span>Send me orders even when the screen is off</span>
      </button>
    `}
  `:""}${i?"":he([[A(a.reduce((h,$)=>h+$e($),0)),"today"],[a.length,k==="driver"?"rides":"deliveries"]])}`},Na=e=>{pe(e);let t=s.reviews(e.id);return d`
    <div class="cols">
      <div class="box">
        <div class="row">
          <span class="ava">${r(e.name[0])}</span>
          <div>
            <h2>${r(e.name)}</h2>
            <p class="mute">
              ${t.length?`\u2605 ${(t.reduce((n,a)=>n+a.stars,0)/t.length).toFixed(1)} (${t.length})`:"No ratings yet"}
            </p>
          </div>
        </div>
        <div class="line">
          <span>Phone</span>
          <b>${r(e.phone)}</b>
        </div>
        ${k==="driver"?d`${v("p_car","Make and model")}
          <div class="two">${v("p_color","Colour")}${v("p_plate","Plate number")}</div>
        `:v("p_move","How you deliver")}
        <button class="btn" data-a="save-p" data-v="${r(e.id)}">Save</button>
      </div>
      <div class="stack-v">${ae()}${ke()}${ye()}
        <button class="btn lite" data-a="lang">
          <span>Language</span>: ${J[B]}
        </button>
        <button class="btn lite" data-a="out">Sign out</button>
      </div>
    </div>
  `},Pn=e=>{let t=w.tab||"work",n=d`
      <button class="sw ${e.online?"on":""}" role="switch" aria-checked="${!!e.online}" data-a="onoff">
        <i></i>
        <span>${e.online?"Online":"Offline"}</span>
      </button>
    `;return W(R[0],[["work","nav","Work",at(e).length],["money","cash","Earnings"],["me","user","Profile"]],t==="money"?tt(e):t==="me"?Na(e):Ba(e),n)};var Cn={courier:["Deliver when it suits you","See the restaurant, the route and your pay before you take an order."],driver:["Rides without a dispatcher","Price and route are known in advance. Go online and orders come to you."],restaurant:["Orders straight to the kitchen","Menu, stop list, tables and money in one place."],taxi:["Your company in the app","Your own rates, your own drivers, every ride in view."],partner:["Customers find you themselves","Requests with address, time and price."]},Ia=()=>s.apps().filter(e=>we.includes(e.kind))[0],Mn=()=>{if(!s.D.ver)return W(R[0],[],j(R[2],"Connecting\u2026","If the screen does not change, check your internet connection."));let e=Ia();return o.scr==="join"?xa():e?.status==="pending"&&o.scr!=="login"?W(R[0],[],d`
        <div class="login">
          <div class="pic">${U(R[2])}</div>
          <h1>Your application is being checked</h1>
          <p>The administrator will check your details and open access. This screen updates by itself.</p>
          <div class="box">
            <div class="line">
              <span>Who</span>
              <b>${r(e.name)}</b>
            </div>
            <div class="line">
              <span>Phone</span>
              <b>${r(e.phone)}</b>
            </div>
          </div>
          ${s.pushIs()?'<p class="ok">We will tell you when there is an answer.</p>':`<button class="btn" data-a="push">${N("bell")}<span>Tell me when I am approved</span></button>`}
          <button class="btn lite" data-a="scr" data-v="login">I already have access</button>
        </div>
      `):!o.scr&&!e?W(R[0],[],d`
        <div class="login">
          <div class="pic">${U(R[2])}</div>
          <h1>${Cn[k][0]}</h1>
          <p>${Cn[k][1]}</p>
          <button class="btn hot wide" data-a="scr" data-v="join">I want to work</button>
          <button class="btn lite wide" data-a="scr" data-v="login">Sign in</button>${ae()}
        </div>
      `):(e&&!o.lphone&&(o.lphone=e.phone),W(R[0],[],d`
      <div class="login">
        <div class="pic">${U(R[2])}</div>
        ${e?.status==="approved"?"<h1>You are approved!</h1><p>Enter the PIN you chose in the application.</p>":e?.status==="rejected"?d`
          <h1>Application declined</h1>
          <p>${r(e.why)||"Ask the administrator for the reason."}</p>
          <button class="btn hot wide" data-a="scr" data-v="join">Send again</button>
        `:"<h1>Sign in</h1>"}
        <form class="stack-v">
          ${v("lphone","Phone",{type:"tel",ph:"+49",attr:'inputmode="tel" autocomplete="tel"'})}${ue("pin","PIN, 6 digits")}
          <button class="btn ${e?.status==="rejected"?"":"hot"} wide" type="submit" data-a="login">Sign in</button>
        </form>
        ${e?"":'<button class="btn lite" data-a="scr" data-v="join">Apply</button>'}
      </div>
    `))},xa=()=>{let e=we.includes(o.akind)?o.akind:o.akind=we[0],t=!["courier","driver"].includes(e),n=s.partners().filter(a=>a.kind==="taxi"&&!a.demo);return W("Application",[],d`
      <form class="login">
        <button type="button" class="back" data-a="scr" data-v="">${N("back")}
          <span>Back</span>
        </button>
        <h1>
          ${{courier:"Become a courier",driver:"Become a driver",taxi:"Connect a taxi company",restaurant:"Connect a business"}[k]||"Become a partner"}
        </h1>
        ${we.length>1?Ie("akind","What you do",we.map(a=>[a,{food:"Restaurant or cafe",shop:"Shop",auto:"Car service",home:"Handyman, repairs, cleaning",care:"Services and beauty",fun:"Leisure and entertainment"}[a]])):""}${v("aname",t?"Name":"Full name",{attr:t?"":'autocomplete="name"'})}${v("aphone","Phone",{type:"tel",ph:"+49",attr:'inputmode="tel" autocomplete="tel"'})}
        ${e==="driver"?d`${v("acar","Make and model",{ph:"Skoda Octavia"})}
          <div class="two">${v("acolor","Colour")}${v("aplate","Plate number",{attr:'autocapitalize="characters"'})}
          </div>
          ${n.length?Ie("aco","Taxi company",[["","I work on my own"],...n.map(a=>[a.id,a.name])]):""}
        `:e==="courier"?Ie("amove","How you deliver",["Bicycle","Scooter","Kick scooter","Car","On foot"].map(a=>[a,K(a)])):v("aaddr","Address")}
        ${Q("aabout",t?"Briefly about you":"When you can work",t?"What you do and what makes you different":"For example, weekdays after 17:00")}${ue("apin","Choose a PIN, 6 digits")}
        <p class="sm mute">You will sign in with your phone number and PIN. ${e==="driver"?"Before you start, the administrator will ask to see your licence, registration and insurance.":"Only the administrator will see this data."}</p>
        <a class="more" href="privacy/">How we store data</a>
        <button class="btn hot wide" type="submit" data-a="send-app">Send request</button>
      </form>
    `)};Object.assign(O,{scr:e=>{o.scr=e,scrollTo(0,0)},push:async()=>{await s.pushOn(),S("Notifications are on")},login:async()=>{C(String(o.lphone||"").replace(/\D/g,"").length>=9,"Check the phone number","lphone"),C(/^\d{6}$/.test(o.pin||""),"Enter 6 digits","pin"),await s.login({route:k,phone:o.lphone,pin:o.pin}),o.pin="",o.scr="",w.tab="",document.activeElement?.blur()},"send-app":async()=>{C(o.aname?.trim(),"Enter a name","aname"),C(String(o.aphone||"").replace(/\D/g,"").length>=9,"Check the phone number","aphone"),o.akind==="driver"&&(C(o.acar?.trim(),"Enter the car","acar"),C(o.aplate?.trim(),"Enter the plate number","aplate")),C(/^\d{6}$/.test(o.apin||""),"The PIN has 6 digits","apin"),await s.post("apply",{kind:o.akind,name:o.aname,phone:o.aphone,about:o.aabout,addr:o.aaddr,car:o.acar,color:o.acolor,plate:o.aplate,move:o.akind==="courier"?o.amove||"Bicycle":"",co:o.aco,pin:o.apin}),o.lphone=o.aphone,o.apin="",o.scr="",S("Application sent"),scrollTo(0,0)},out:async()=>{Tt(),await s.logout(),w.tab="",o.scr="login",o._p=""},mypin:async()=>{await s.post("pin",{pin:o.npin||""}),o.npin="",S("PIN changed")},onoff:async()=>{let e=et();e.online?(C(!at(e).length,"Finish the orders you have taken first"),Tt()):(await An(),Ne()),await s.write("partners",e.id,{online:!e.online})}});document.addEventListener("submit",e=>{e.preventDefault(),e.target.querySelector("[type=submit]")?.click()});var za=e=>{let t=Math.floor((Date.now()-e.log.at(-1).t)/6e4);return`<span class="tm ${t>=(e.status==="new"?5:40)?"late":""}">${t} <span>min</span></span>`},Ea=e=>d`${e.date?d`
      <p>
        <b>${r(e.date.split("-").reverse().slice(0,2).join("."))}, ${r(e.time)}</b>
        ${e.table?`, <span>table</span> ${+e.table}, <span>guests</span> ${+e.guests}`:""}
      </p>
    `:""}${e.addr?`<p>${r(e.addr)}</p>`:""}${e.note?`<p class="note">${r(e.note)}</p>`:""}
    <p>${r(e.name)}, <a href="tel:${r(Le(e.phone))}">${r(e.phone)}</a></p>
  `,Se=(e,t)=>{let n=x(e)?null:Fe(e),a=r(e.id),i=["delivery","pickup"].includes(e.mode),l=e.courier&&s.partner(e.courier),c=n&&(t||n.by==="partner"),h=n?.next==="done"&&!e.paid&&e.total,$=e.status==="new"&&i?d`
        <div>
          <b class="sm">Accept, ready in</b>
          <div class="etas">
            ${[20,30,45,60].map(y=>`<button class="btn hot" data-a="accept" data-v="${a}/${y}">${y} <span>min</span></button>`).join("")}
          </div>
        </div>
      `:c?d`
          <button class="btn go" data-a="${h?"paydone":"next"}" data-v="${a}">
            ${h?`<span><span>Received</span> ${A(e.total)}, <span>finish</span></span>`:n.next==="done"&&e.mode==="pickup"?"Hand over":Ht[n.next]}
          </button>
        `:n&&e.mode==="delivery"?d`
            <p class="wait">
              ${l?`${r(l.name)} <a href="tel:${r(Le(l.phone))}">${r(l.phone)}</a>`:"Looking for a courier"}
            </p>
            ${!l&&!t?`<button class="link" data-a="self" data-v="${a}">We deliver ourselves</button>`:""}
          `:n?`<p class="wait">${e.mode==="ride"?l?r(l.name):"Looking for a driver":""}</p>`:"";return d`
    <article class="ord ${e.status==="new"?"fresh":""}" data-k="${a}">
      <div class="row sp">
        <h3>No. ${r(e.num)} <span class="tag">${me[e.mode]}</span>${e.demo?' <span class="tag">Example</span>':""}
        </h3>${x(e)?Ve(e):za(e)}
      </div>${t?`<b>${r(e.pname)}</b> ${Ve(e)}`:""}${e.fresh&&e.status==="new"?'<p class="note">New customer, call first</p>':""}
        ${be(e)}${Ea(e)}
      <div class="row sp">
        <span class="${e.paid?"ok":"bad"}">
          <b>
            ${e.total?e.paid?"Paid":"Not paid":"No pre-order"}
          </b>
        </span>
        <b class="price">${A(e.total)}</b>
      </div>${$}
      <div class="row">
        ${x(e)?"":d`
          <button class="btn lite small" data-a="deny" data-v="${a}">${e.status==="new"?"Decline":"Cancel"}</button>
        `}${e.paid||!e.total||x(e)||h?"":`<button class="btn lite small" data-a="paid" data-v="${a}">Payment received</button>`}${e.mode==="ride"?"":`<button class="btn lite small" data-a="chek" data-v="${a}">Receipt</button>`}
      </div>
    </article>
  `},La=e=>{let t=s.orders().filter(i=>i.pid===e.id&&i.mode!=="table"&&!x(i)).sort((i,l)=>i.ts-l.ts),n=[["New",i=>i.status==="new"],["Cooking",i=>i.status==="cooking"],["Ready and on the way",i=>["ready","onway"].includes(i.status)]],a=s.orders().filter(i=>i.pid===e.id&&x(i)&&i.ts>q());return`${Bn(e)}${t.length?d`
        <div class="board">
          ${n.map(([i,l])=>{let c=t.filter(l);return`<section><h2>${i} <span class="mute">${c.length}</span></h2>${c.map(h=>Se(h)).join("")}</section>`}).join("")}
        </div>
      `:j(e.scene,e.closed?"You are closed":"Waiting for the first order",e.closed?"Open up and customers can order.":"It will appear here by itself, with a sound.",e.closed?`<button class="btn hot" data-a="shop" data-v="${r(e.id)}">Open</button>`:"")}${a.length?d`
    <details>
      <summary>Finished today (${a.length})</summary>
      <div class="cards wide">${a.map(i=>Se(i)).join("")}</div>
    </details>
  `:""}`},Bn=e=>{let t=[[(e.items||[]).length||e.kind==="taxi","Add a menu or services","items"],[e.loc||["call"].includes(e.mode)||e.kind==="taxi","Mark yourself on the map so the courier finds the way","me"],[e.hours||e.kind==="taxi","Enter opening hours","me"],[!e.closed,"Open for orders","me"]].filter(n=>!n[0]);return t.length?d`
      <div class="todo">
        <b>Left before the first order</b>
        ${t.map(([,n,a])=>`<button data-a="tab" data-v="${a}">${N("check")}<span>${n}</span></button>`).join("")}
      </div>
    `:""},Da=e=>{let t=s.orders().filter(a=>a.pid===e.id&&a.mode==="table"&&!x(a)).sort((a,i)=>(a.date+a.time).localeCompare(i.date+i.time)),n=[...new Set(t.map(a=>a.date))];return t.length?n.map(a=>d`
              <h2 class="sh">
                ${a===qe()?"Today":r(a.split("-").reverse().join("."))}
              </h2>
              <div class="cards wide">
                ${t.filter(i=>i.date===a).map(i=>Se(i)).join("")}
              </div>
            `).join(""):j("borsch","No reservations","Guests choose a table in the app and the reservation appears here.")},Oa=e=>{let t=s.orders().filter(n=>n.pid===e.id).sort((n,a)=>x(n)-x(a)||(n.status==="new"?0:1)-(a.status==="new"?0:1)||a.ts-n.ts);return Bn(e)+(t.length?d`
        <div class="cards wide">
          ${t.slice(0,60).map(n=>Se(n)).join("")}
        </div>
      `:j(e.scene,"No orders yet","A new order will appear here by itself, with a sound."))},Nn={food:"Menu",shop:"Goods"},Pt=e=>{let t=(o.iq||"").trim().toLowerCase(),n=(e.items||[]).filter(i=>!t||(i.name+i.cat).toLowerCase().includes(t)),a=[...new Set(n.map(i=>i.cat||""))];return d`
    <div class="row sp" style="margin:14px 0">
      <h2>${Nn[e.kind]||"Services"}</h2>
      <button class="btn hot" data-a="edit" data-v="${r(e.id)}/">${N("plus")}
        <span>Add</span>
      </button>
    </div>
    ${(e.items||[]).length>8?d`
      <div class="find" style="margin:0 0 14px;box-shadow:none;border:1.5px solid var(--line)">${N("find")}
        <input id="f-iq" data-f="iq" data-live value="${r(o.iq)}" placeholder="Find a dish" aria-label="Search" type="search">
      </div>
    `:""}${a.map(i=>d`${i?`<h3 class="cath">${r(i)}</h3>`:""}
      <div class="menu">
        ${n.filter(l=>(l.cat||"")===i).map(l=>d`
          <div class="it ${l.hidden?"off":""}" data-k="${r(l.id)}">
            ${l.art||l.photo?mt(l):`<div class="art">${Ze(e,"pic0")}</div>`}
            <div>
              <button class="nm" data-a="edit" data-v="${r(e.id)}/${r(l.id)}">
                <b>${r(l.name)}</b>
              </button>
              <div class="row sp">
                <span class="price">${A(l.price)}</span>
                <button class="sw small ${l.hidden?"":"on"}" role="switch" aria-checked="${!l.hidden}" data-a="hide" data-v="${r(e.id)}/${r(l.id)}">
                  <i></i>
                  <span>${l.hidden?"No":"In stock"}</span>
                </button>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    `).join("")||'<p class="mute">Add your first item: name, price and photo. Customers will see it right away.</p>'}
  `},Ct=(e,t)=>{pe(e);let n=["food","shop"].includes(e.kind),a=r(e.id);return d`
    <div class="cols">
      <div class="box">
        <h2>Details</h2>
        <div class="cov">${Ze(e,"pic0")}</div>
        <label class="f">
          <span>Cover photo</span>
          <input type="file" accept="image/*" data-file="cover" data-id="${a}" id="f-cover">
        </label>${v("p_name","Name")}${t?v("p_phone","Phone for sign-in and customers",{type:"tel"}):`<div class="line"><span>Phone</span><b>${r(e.phone)}</b></div>`}${e.kind==="taxi"?"":v("p_tag","What you do")+v("p_addr","Address")+v("p_hours","Opening hours",{ph:"10:00\u201322:00"})}${Q("p_about","About you")}${n?d`
          <div class="two">${v("p_fee","Delivery, \u20AC",{type:"number"})}${v("p_min","Minimum order, \u20AC",{type:"number"})}</div>
          <div class="two">
            ${v("p_freeFrom","Free delivery from, \u20AC",{type:"number"})}${v("p_eta","Delivery time")}
          </div>
        `:""}${e.kind==="food"?v("p_tables","Tables in the hall, up to 8",{type:"number",attr:'min="0" max="8"'}):""}${v("p_pay","Transfer details",{ph:"Shown to the customer after ordering"})}
        <button class="btn hot" data-a="save-p" data-v="${a}">Save</button>
      </div>
      <div class="stack-v">
        <div class="box">
          <h3>Accepting orders</h3>
          <button class="sw ${e.closed?"":"on"}" role="switch" aria-checked="${!e.closed}" data-a="shop" data-v="${a}">
            <i></i>
            <span>${e.closed?"Closed":"Open now"}</span>
          </button>
        </div>
        ${e.kind==="taxi"?"":d`
          <div class="box">
            <h3>On the map</h3>
            ${e.loc?ce("loc"+e.id,[{...e.loc,i:"home"}]):'<p class="mute">Without a point the courier and the customer will not know where to go.</p>'}
            <button class="btn lite" data-a="loc" data-v="${a}">${N("pin")}
              <span>${e.loc?"Move":"Set location"}</span>
            </button>
          </div>
        `}${e.kind==="food"?d`
          <div class="box">
            <h3>Offline menu</h3>${Q("p_light","One dish per line","Soup - 6.50")}
            <button class="btn lite" data-a="light-save" data-v="${a}">Save</button>
          </div>
        `:""}${t?"":ae()+ke()+ye()+d`
          <button class="btn lite" data-a="lang">
            <span>Language</span>: ${J[B]}
          </button>
          <button class="btn lite" data-a="out">Sign out</button>
        `}
      </div>
    </div>
  `},Mt=e=>(pe(e),d`
    <div class="cols">
      <div class="box">
        <h2>Rates</h2>
        <div class="two">${v("p_base","Base fare, \u20AC",{type:"number"})}${v("p_km","Per kilometre, \u20AC",{type:"number",attr:'step="0.5"'})}
        </div>${v("p_wait","Arrival, minutes",{type:"number"})}
        <button class="btn hot" data-a="save-p" data-v="${r(e.id)}">Save</button>
      </div>
      <div class="box">
        <h3>What the customer sees</h3>
        ${[2,5,10].map(t=>`<div class="line"><span>${t} km</span><b>${A(Gt(e,t,"eco"))}</b></div>`).join("")}
      </div>
    </div>
  `),Fa=e=>{let t=s.partners().filter(n=>n.kind==="driver"&&n.co===e.id);return t.length?d`
      <div class="cards wide" style="margin-top:14px">
        ${t.map(n=>d`
          <div class="box">
            <div class="row sp">
              <b>${r(n.name)}</b>
              <span class="tag ${n.online?"done":""}">${n.online?"Online":"Offline"}</span>
            </div>
            <p>${r(n.color)} ${r(n.car)} <b class="plate">${r(n.plate)}</b></p>${le(n.phone)}
          </div>
        `).join("")}
      </div>
    `:j("taxi","No drivers yet","A driver picks your company in the application and appears here once approved.")},In=e=>{let t=s.orders().filter(c=>c.pid===e.id),n=c=>t.filter(h=>h.status==="new"&&c(h)).length,a=k==="restaurant",i=a?[["orders","list","Orders",n(c=>c.mode!=="table")],["items","bag",Nn[e.kind]],...e.kind==="food"?[["tables","table","Tables",n(c=>c.mode==="table")]]:[],["money","cash","Money"],["me","user","Profile"]]:k==="taxi"?[["orders","list","Rides",n(()=>1)],["team","people","Drivers"],["tariff","cash","Rates"],["me","user","Profile"]]:[["orders","list","Applications",n(()=>1)],["items","bag","Services"],["money","cash","Money"],["me","user","Profile"]],l=w.tab||"orders";return W(r(e.name),i,{orders:a?La:Oa,items:Pt,tables:Da,money:tt,me:Ct,team:Fa,tariff:Mt}[l](e),d`
      <button class="sw ${e.closed?"":"on"}" role="switch" aria-checked="${!e.closed}" data-a="shop" data-v="${r(e.id)}">
        <i></i>
        <span>${e.closed?"Closed":"Open now"}</span>
      </button>
    `)};ee.work=()=>{let e=et();return e?["courier","driver"].includes(e.kind)?Pn(e):In(e):Mn()};var Bt=(e,t)=>s.write("partners",e.id,{items:t});Object.assign(O,{next:async e=>{let t=Ee(e);await s.write("orders",e,{status:Fe(t).next})},accept:async e=>{let[t,n]=e.split("/");await s.write("orders",t,{eta:+n,status:"cooking"})},paydone:async e=>{await s.write("orders",e,{paid:!0,status:"done"}),S("Done, the order is complete")},paid:e=>s.write("orders",e,{paid:!0}),self:e=>s.write("orders",e,{self:!0}),deny:e=>_(()=>d`
          <h2>
            ${Ee(e)?.status==="new"?"Decline the order?":"Cancel the order?"}
          </h2>
          <p>The customer will see it immediately. It is better to call first and offer a replacement.</p>
          <button class="btn hot" data-a="deny2" data-v="${r(e)}">Yes</button>
          <button class="btn lite" data-a="shut">No</button>
        `),deny2:async e=>{w.sheet=null,await s.write("orders",e,{status:"rejected"})},take:async e=>{await s.write("orders",e,{courier:s.ses.id}),o.cur=e,scrollTo(0,0),S("The order is yours")},drop:e=>_(()=>d`
          <h2>Give up this order?</h2>
          <p>Others will see it. The administrator will notice frequent refusals.</p>
          <button class="btn hot" data-a="drop2" data-v="${r(e)}">Give up</button>
          <button class="btn lite" data-a="shut">Keep it</button>
        `),drop2:async e=>{w.sheet=null,await s.write("orders",e,{courier:""})},chek:e=>_(()=>d`${ft(Ee(e))}
          <button class="btn" data-a="print" data-v="${r(e)}">Print</button>
          <button class="btn lite" data-a="shut">Close</button>
        `),print:e=>{let t=document.createElement("div");t.innerHTML=Je(Ee(e));let n=t.firstChild;document.body.append(n),print(),n.remove()},hide:async e=>{let[t,n]=e.split("/"),a=s.partner(t);await Bt(a,a.items.map(i=>i.id===n?{...i,hidden:!i.hidden}:i))},edit:e=>{let[t,n]=e.split("/"),a=s.partner(t),i=(a.items||[]).find(l=>l.id===n)||{};Object.assign(o,{iname:i.name||"",iprice:i.price||"",idesc:i.desc||"",igroup:i.group||"",icat:i.cat||"",iunit:i.unit||"",iphoto:i.photo||""}),_(()=>d`
          <h2>${n?"Edit":"New item"}</h2>
          ${o.iphoto?d`
            <div class="pic">
              <img src="${r(s.photo(o.iphoto))}" alt="" style="width:100%;height:100%;object-fit:cover">
            </div>
          `:""}
          <label class="f">
            <span>Photo</span>
            <input type="file" accept="image/*" data-file="item" id="f-file">
          </label>${v("iname","Name")}
          <div class="two">
            ${v("iprice","Price, \u20AC",{type:"number",attr:'min="0" step="0.01" inputmode="decimal"'})}${a.kind==="food"?v("icat","Menu section",{ph:"Soups, Pizza"}):v("iunit","Price per",{ph:"person, piece, hour"})}
          </div>${Q("idesc","Description","Ingredients, weight, what is included")}${a.kind==="food"?v("igroup","Price comparison group",{ph:"Soup, Margherita"}):""}
          <button class="btn hot wide" data-a="save-item" data-v="${r(e)}">Save</button>
          ${n?`<button class="btn lite" data-a="del-item" data-v="${r(e)}">Delete</button>`:""}
          <button class="btn lite" data-a="shut">Close</button>
        `)},"file-item":e=>{o.iphoto=e},"file-cover":(e,t)=>s.write("partners",t.dataset.id,{photo:e}),"save-item":async e=>{let[t,n]=e.split("/"),a=s.partner(t),i=a.items||[];C(o.iname.trim(),"Enter a name","iname"),C(+o.iprice>0&&+o.iprice<1e6,"Enter the price as a number","iprice");let l={...i.find(c=>c.id===n)||{id:"i"+Date.now().toString(36),art:["food","shop"].includes(a.kind)?"plate":""},name:o.iname.trim().slice(0,80),price:dt(+o.iprice),desc:(o.idesc||"").slice(0,300),group:(o.igroup||"").trim(),cat:(o.icat||"").trim().slice(0,40),unit:(o.iunit||"").trim().slice(0,8),photo:o.iphoto||""};await Bt(a,n?i.map(c=>c.id===n?l:c):[...i,l]),w.sheet=null,S("Saved, customers can already see it")},"del-item":async e=>{let[t,n]=e.split("/"),a=s.partner(t);await Bt(a,a.items.filter(i=>i.id!==n)),w.sheet=null,S("Deleted")},"save-p":async e=>{let t=s.partner(e),n={};C(String(o.p_name).trim(),"Enter a name","p_name"),$t.forEach(a=>{if(a==="rate"||a==="phone"&&k!=="admin")return;let i=o["p_"+a];String(i??"")!==String(t[a]??"")&&(n[a]=$n.includes(a)?Math.max(0,+i||0):String(i).trim().slice(0,300))}),Object.keys(n).length&&await s.write("partners",e,n),S("Saved")},shop:e=>s.write("partners",e,{closed:!s.partner(e).closed}),loc:e=>Xe("Where are you located",s.partner(e).loc,async t=>{await s.write("partners",e,{loc:t,...s.partner(e).addr?{}:{addr:t.text}}),o._p=""}),"light-save":async e=>{let t=String(o.p_light||"").split(`
`).map(n=>n.match(/^(.+?)[\s:–-]+(\d+(?:[.,]\d{1,2})?)\D*$/)).filter(Boolean).map(n=>[n[1].trim(),+n[2].replace(",",".")]);C(t.length,"Write a dish and a price, for example: Soup - 6.50","p_light"),await s.write("partners",e,{light:t}),S("Saved for offline use")},lang:nn});var xn={driver:"licence, registration, insurance and the car itself",courier:"ID and phone number",food:"address, menu and food safety documents",shop:"address and range of goods",taxi:"registration and vehicle insurance"},Nt=e=>`${ze[e.kind].one}${e.car?`, ${r(e.color)} ${r(e.car)}, ${r(e.plate)}`:e.move?`, ${r(e.move)}`:""}`;ee.admin=()=>{if(!s.D.ver)return W(R[0],[],j("quest","Connecting\u2026","If the screen does not change, check your internet connection."));if(!s.ses)return W(R[0],[],s.D.setup?d`
          <form class="login">
            <div class="pic">${U("office")}</div>
            <h1>First sign-in</h1>
            <p>Enter the one-time code and choose your PIN. The code works only once.</p>
            ${v("code","One-time code",{attr:'autocomplete="off" autocapitalize="characters"'})}${ue("pin","Your PIN, 6 digits")}
            <button class="btn hot wide" type="submit" data-a="setup">Create the administrator</button>
          </form>
        `:d`
          <form class="login">
            <div class="pic">${U("office")}</div>
            <h1>Sign in</h1>${ue("pin","PIN, 6 digits")}
            <button class="btn hot wide" type="submit" data-a="alogin">Sign in</button>
          </form>
        `);let e=s.conf(),t=s.partners(),n=s.apps(),a=n.filter(m=>m.status==="pending"),i=s.orders(),l=i.filter(m=>!x(m)),c=i.filter(m=>m.status==="new"&&Date.now()-m.ts>3e5),h=t.filter(m=>m.online),$=w.tab||"day",y=864e5,z=m=>!m.demo,g=(m,M=i)=>{let b=+(m.rate===""||m.rate==null?e.fee:m.rate);return M.filter(u=>u.status==="done"&&z(u)&&Ke(u)===m.id&&(u.log?.at(-1)?.t||u.ts)>(m.settled||0)).reduce((u,E)=>u+te(E),0)*b/100},D={day:()=>{let m=i.filter(u=>u.ts>q()),M=m.filter(u=>u.status==="done"&&z(u)),b=[[e.center,"Choose the city so the map and address search work","city"],[t.some(u=>["food","shop"].includes(u.kind)&&!u.demo&&u.phone),"Connect the first restaurant: send them the link","links"],[t.some(u=>u.kind==="courier"),"Invite the first courier: send them the link","links"],[s.pushIs(),"Turn on notifications about applications and orders","push"]].filter(u=>!u[0]);return d`${b.length?d`
          <div class="todo">
            <b>Start with this</b>
            ${b.map(([,u,E])=>`<button data-a="${E==="push"?"push":"todo"}" data-v="${E}">${N("check")}<span>${u}</span></button>`).join("")}
          </div>
        `:""}${a.length?d`
          <button class="live" data-a="tab" data-v="apps">${N("people")}
            <span class="grow">
              <b>
                <span>New applications:</span> ${a.length}
              </b>
              <br>
              <span class="sm">People are waiting for your decision</span>
            </span>
          </button>
        `:""}${c.length?d`
          <div class="box alarm">
            <h3>Waiting more than 5 minutes</h3>
            ${c.slice(0,6).map(u=>d`
              <div class="line">
                <span>No. ${r(u.num)}, ${r(u.pname)}</span>
                ${le(s.partner(u.pid)?.phone)||'<span class="mute">no phone number</span>'}
              </div>
            `).join("")}
          </div>
        `:""}${he([[m.length,"orders today"],[l.length,"in progress now"],[A(M.reduce((u,E)=>u+te(E),0)),"turnover today"],[A(t.reduce((u,E)=>u+g(E),0)),"commission due"]])}
        <h2 class="sh">Online now: ${h.length}</h2>
        ${ce("team",h.map(u=>s.D.pos[u.id]&&{lat:s.D.pos[u.id].lat,lng:s.D.pos[u.id].lng,i:u.kind==="driver"?"car":"bike",id:u.id,t:u.name}).filter(Boolean),{cls:"big"})}
      `},apps:()=>(a.length?"":j("quest","No new applications","Send people the links and applications will appear here.",'<button class="btn" data-a="todo" data-v="links">Show links</button>'))+d`
        <div class="cards wide" style="margin-top:14px">
          ${[...a,...n.filter(m=>m.status!=="pending").slice(0,30)].map(m=>d`
            <article class="ord ${m.status==="pending"?"fresh":""}" data-k="${r(m.id)}">
              <div class="row sp">
                <h3>${r(m.name)}</h3>
                <span class="tag ${{pending:"new",approved:"done"}[m.status]||"rejected"}">
                  ${{pending:"Awaiting decision",approved:"Approved",rejected:"Declined"}[m.status]}
                </span>
              </div>
              <p>${Nt(m)}</p>
              ${m.co?`<p><span>Company:</span> ${r(s.partner(m.co)?.name)}</p>`:""}${m.addr?`<p>${r(m.addr)}</p>`:""}${m.about?`<p class="mute">${r(m.about)}</p>`:""}
              <div class="row sp">${le(m.phone)}
                <span class="mute sm">${de(m.ts)}</span>
              </div>
              ${m.status==="pending"?d`${xn[m.kind]?`<p class="note"><span>Check</span> <span>${xn[m.kind]}</span></p>`:""}
                <div class="two">
                  <button class="btn go" data-a="yes" data-v="${r(m.id)}">Approve</button>
                  <button class="btn lite" data-a="no" data-v="${r(m.id)}">Decline</button>
                </div>
              `:m.why?`<p class="mute">${r(m.why)}</p>`:""}
            </article>
          `).join("")}
        </div>
      `,who:()=>{if(o.aid&&s.partner(o.aid))return Ka(s.partner(o.aid));let m=o.ak||"real",M=(o.wq||"").toLowerCase(),b=t.filter(u=>(m==="real"?!u.demo:m==="demo"?u.demo:u.kind===m)&&(!M||(u.name+u.phone).toLowerCase().includes(M)));return d`
        <div class="find" style="margin:14px 0 0;box-shadow:none;border:1.5px solid var(--line)">${N("find")}
          <input id="f-wq" data-f="wq" data-live value="${r(o.wq)}" placeholder="Name or phone" aria-label="Search" type="search">
        </div>
        <div class="chips" style="margin-top:8px">
          ${[["real","Real"],...Object.keys(ze).map(u=>[u,ze[u].many]),["demo","Examples"]].map(([u,E])=>`<button class="chip ${m===u?"on":""}" data-a="set" data-v="ak:${u}">${E}</button>`).join("")}
        </div>
        ${b.length?d`
          <div class="cmp">
            ${b.map(u=>d`
              <button data-a="aopen" data-v="${r(u.id)}">
                <b>${r(u.name)}${u.demo?' <span class="tag">Example</span>':""}</b>
                <small>${Nt(u)}${u.phone&&!u.demo?", "+r(u.phone):""}</small>
                <span class="tag ${u.blocked?"rejected":u.online?"done":""}">
                  ${u.blocked?"Access closed":u.online?"Online":u.closed?"Closed":"Active"}
                </span>
              </button>
            `).join("")}
          </div>
        `:'<p class="mute">Nobody found.</p>'}
      `},all:()=>{let m=o.af||"live",M=m==="live"?l:m==="done"?i.filter(x):i.filter(b=>b.kind===m||b.mode===m);return d`
        <div class="chips" style="margin-top:14px">
          ${[["live","In progress"],["delivery","Delivery"],["table","Tables"],["taxi","Taxi"],["done","Completed"]].map(([b,u])=>`<button class="chip ${m===b?"on":""}" data-a="set" data-v="af:${b}">${u}</button>`).join("")}
        </div>
        ${M.length?d`
          <div class="cards wide">
            ${M.slice(0,80).map(b=>Se(b,1)).join("")}
          </div>
        `:j("shop","No orders here","They appear as soon as they are placed.")}
      `},money:()=>{let m=t.map(b=>[b,g(b)]).filter(b=>b[1]>0).sort((b,u)=>u[1]-b[1]),M=i.filter(b=>b.status==="done"&&z(b));return d`${he([[A(m.reduce((b,u)=>b+u[1],0)),"due"],[A(M.filter(b=>b.ts>q()-6*y).reduce((b,u)=>b+te(u),0)),"turnover in 7 days"],[A(M.length?M.reduce((b,u)=>b+u.total,0)/M.length:0),"average order"],[`${(()=>{let b={};M.forEach(E=>b[E.phone]=(b[E.phone]||0)+1);let u=Object.values(b);return u.length?Math.round(u.filter(E=>E>1).length/u.length*100):0})()}%`,"customers returned"]])}
        <h2 class="sh">Who owes commission</h2>
        ${m.length?d`
          <div class="list">
            ${m.map(([b,u])=>d`
              <div class="line box">
                <span>
                  <b>${r(b.name)}</b>
                  <br>
                  <span class="mute sm">${ze[b.kind].one}, ${+(b.rate===""||b.rate==null?e.fee:b.rate)}%</span>
                </span>
                <b class="price">${A(u)}</b>
                <button class="btn small" data-a="settle" data-v="${r(b.id)}">Received</button>
              </div>
            `).join("")}
          </div>
        `:'<p class="mute">No debts. Commission appears after the first completed orders.</p>'}
        <button class="btn lite" data-a="csv" style="margin-top:20px">Download orders for accounting</button>
      `},set:()=>(o._c||(o._c=1,o.ctitle=e.title,o.cfee=e.fee),d`
        <div class="cols">
          <div class="stack-v">
            <div class="box" id="links">
              <h2>Links to share</h2>
              ${[["","Customers"],["courier/","Couriers"],["driver/","Drivers"],["restaurant/","Restaurants and shops"],["taxi/","Taxi companies"],["partner/","Services, handymen, leisure"]].map(([m,M])=>d`
                <div class="line">
                  <span>${M}
                    <br>
                    <span class="sm mute">${r(location.host)}/${m}</span>
                  </span>
                  <button class="btn lite small" data-a="copy" data-v="${m}">Copy</button>
                </div>
              `).join("")}
            </div>
            <div class="box">
              <h2>City</h2>
              <p>${e.center?`<b>${r(e.city)}</b>`:"Not set"}</p>
              <button class="btn ${e.center?"lite":"hot"}" data-a="city">${e.center?"Edit":"Choose the city"}</button>
            </div>
          </div>
          <div class="stack-v">
            <div class="box">
              <h2>Terms</h2>${v("ctitle","Main screen title")}${v("cfee","Default commission, %",{type:"number",attr:'min="0" max="50"'})}
              <button class="btn hot" data-a="conf">Save</button>
            </div>
            <div class="box">
              <h3>Example businesses</h3>
              <p class="mute">They help to demonstrate the app. Turn them off before the public launch.</p>
              <button class="sw ${e.demo?"on":""}" role="switch" aria-checked="${!!e.demo}" data-a="demo">
                <i></i>
                <span>${e.demo?"Shown":"Hidden"}</span>
              </button>
            </div>${ae()}${ke()}${ye()}
            <button class="btn lite" data-a="lang">
              <span>Language</span>: ${J[B]}
            </button>
            <button class="btn lite" data-a="out">Sign out</button>
          </div>
        </div>
      `)};return W(e.city?r(e.city):R[0],[["day","home","Today",c.length],["apps","bell","Applications",a.length],["who","people","People"],["all","list","Orders"],["money","cash","Money"],["set","gear","More"]],(D[$]||D.day)())};var Ka=e=>{pe(e);let t=r(e.id),n=["courier","driver"].includes(e.kind);return d`
    <button class="back" data-a="aopen" data-v="">${N("back")}
      <span>Everyone</span>
    </button>
    <div class="box">
      <div class="row sp">
        <h2>${r(e.name)}</h2>
        <span class="tag ${e.blocked?"rejected":"done"}">${e.blocked?"Access closed":"Access open"}</span>
      </div>
      <p>${Nt(e)}</p>
      <div class="row">
        <button class="btn small" data-a="access" data-v="${t}">Issue a new PIN</button>
        <button class="btn lite small" data-a="block" data-v="${t}">${e.blocked?"Open access":"Close access"}</button>
        ${n?"":d`
          <button class="btn lite small" data-a="top" data-v="${t}">${e.top?"Remove from ads":"Promote to the top as an ad"}</button>
        `}
      </div>
      <div class="row" style="align-items:end">
        <div class="grow">
          ${v("p_rate","Own commission, %",{type:"number",ph:String(s.conf().fee)})}
        </div>
        <button class="btn lite" data-a="rate" data-v="${t}">Save</button>
      </div>
    </div>
    ${n?d`
      <div class="box" style="margin-top:14px">${v("p_name","Name")}${v("p_phone","Phone",{type:"tel"})}${e.kind==="driver"?`${v("p_car","Car")}<div class="two">${v("p_color","Colour")}${v("p_plate","Plate number")}</div>`:v("p_move","How they deliver")}
        <button class="btn hot" data-a="save-p" data-v="${t}">Save</button>
      </div>
    `:(e.kind==="taxi"?Mt(e):"")+Ct(e,1)+(e.kind==="taxi"?"":Pt(e))}
  `},Ra=e=>`"${String(e??"").replace(/^[=+\-@]/,"'$&").replaceAll('"','""')}"`;O.csv=()=>{let e=s.orders().filter(i=>i.status==="done"&&!i.demo).map(i=>[new Date(i.ts).toISOString().slice(0,16).replace("T"," "),i.num,i.pname,K(me[i.mode]),K(ge[i.pay]),i.total,te(i)]),n="\uFEFF"+[["date","order","business","type","payment","total","commission base"],...e].map(i=>i.map(Ra).join(";")).join(`\r
`),a=document.createElement("a");a.href=URL.createObjectURL(new Blob([n],{type:"text/csv"})),a.download="orders.csv",a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),1e3)};Object.assign(O,{setup:async()=>{C(o.code?.trim(),"Enter the code","code"),C(/^\d{6}$/.test(o.pin||""),"The PIN has 6 digits","pin"),await s.setup({code:o.code,pin:o.pin}),o.pin=o.code="",S("Done. Now choose the city.")},alogin:async()=>{C(/^\d{6}$/.test(o.pin||""),"Enter 6 digits","pin"),await s.login({route:"admin",pin:o.pin}),o.pin=""},todo:e=>{if(e==="city")return O.city();w.tab="set",setTimeout(()=>document.getElementById("links")?.scrollIntoView(),80)},city:()=>Xe("Your city",s.conf().center,e=>s.write("conf","main",{city:e.text.split(",")[0],center:e}),!0),yes:async e=>{await s.post("decide",{id:e,ok:!0}),S("Access is open, the person can sign in now")},no:e=>{o.why="",_(()=>d`
          <h2>Decline the application</h2>
          ${Q("why","Reason, the person will see it","For example, car documents are needed")}
          <button class="btn hot" data-a="no2" data-v="${r(e)}">Decline</button>
          <button class="btn lite" data-a="shut">Close</button>
        `)},no2:async e=>{w.sheet=null,await s.post("decide",{id:e,ok:!1,why:o.why})},aopen:e=>{o.aid=e,o._p="",scrollTo(0,0)},access:e=>{let t=s.partner(e);o.xphone=t.demo?"":t.phone||"",o.xpin=s.newPin(),_(()=>d`
          <h2>
            <span>Access for</span> ${r(t.name)}
          </h2>
          ${v("xphone","Partner's phone",{type:"tel",ph:"+49"})}
          <p class="pinbig">${r(o.xpin)}</p>
          <p class="mute">Give the PIN in person or by phone. They can change it in their profile. The old PIN will stop working.</p>
          <button class="btn hot" data-a="access2" data-v="${r(e)}">Save access</button>
          <button class="btn lite" data-a="shut">Close</button>
        `)},access2:async e=>{C(String(o.xphone).replace(/\D/g,"").length>=9,"Check the phone number","xphone"),await s.post("pin",{id:e,pin:o.xpin,phone:o.xphone}),w.sheet=null,o._p="",S("Access saved")},block:e=>s.write("partners",e,{blocked:!s.partner(e).blocked}),top:e=>s.write("partners",e,{top:!s.partner(e).top}),rate:async e=>{await s.write("partners",e,{rate:o.p_rate}),S("Saved")},settle:e=>_(()=>d`
          <h2>Commission received?</h2>
          <p>Due ${r(s.partner(e).name)} will be cleared and a new count starts now.</p>
          <button class="btn hot" data-a="settle2" data-v="${r(e)}">Yes, received</button>
          <button class="btn lite" data-a="shut">No</button>
        `),settle2:async e=>{w.sheet=null,await s.write("partners",e,{settled:!0})},copy:async e=>{try{await navigator.clipboard.writeText(document.baseURI+e),S("Link copied")}catch{S(document.baseURI+e)}},conf:async()=>{let e=+o.cfee;C(e>=0&&e<=50,"Commission from 0 to 50%","cfee"),await s.write("conf","main",{title:o.ctitle,fee:e}),S("Saved")},demo:()=>s.write("conf","main",{demo:!s.conf().demo})});var it=new Set,It=!0;s.on(()=>{let e=s.ses,t=s.orders(),n=[];t.forEach(a=>{let i=a.id+(a.free?"f":"");it.has(i)||(it.add(i),!(It||!e)&&(a.free?n.push(k==="driver"?"New ride":"New delivery"):(a.pid===e.id||e.id==="admin")&&a.status==="new"&&n.push(`No. ${a.num}: ${K("New order")}`)))}),k==="admin"&&s.apps().forEach(a=>{it.has(a.id)||(it.add(a.id),!It&&a.status==="pending"&&n.push("New application"))}),s.D.ver&&(It=!1),n.length&&(Ne(),setTimeout(Ne,700),navigator.vibrate?.([200,100,200]),S(n[0])),I()});setInterval(()=>{!document.hidden&&s.ses&&I()},3e4);var zn=()=>{s.ready.then(I),Ye(),"serviceWorker"in navigator&&navigator.serviceWorker.register("sw.js"),["localhost","127.0.0.1"].includes(location.hostname)&&Object.assign(globalThis,{Store:s,UI:V})};zn();})();
