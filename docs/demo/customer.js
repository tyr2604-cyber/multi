(()=>{var Rn=Object.defineProperty;var Kn=(e,t)=>{for(var n in t)Rn(e,n,{get:t[n],enumerable:!0})};var At=new WeakMap,d=(e,...t)=>{let n=At.get(e);return n||At.set(e,n=e.map(a=>a.replace(/\s*\n\s*/g,""))),n.reduce((a,r,o)=>a+t[o-1]+r)};var Wn=[{id:"r1",kind:"food",name:"Bistro Lindenhof",tag:"Burgers and grill",scene:"burger",phone:"+49 30 23125 101",at:7,about:"Beef over an open flame, buns baked next door.",addr:"Lindenplatz 4",hours:"11:00\u201323:00",fee:2.9,min:12,eta:"30\u201345 min",tables:8,light:[["Classic burger",9.8],["BBQ burger",11.4],["Grill skewers",13.5]],items:[{id:"clas",name:"Classic burger",price:9.8,desc:"Beef 150 g, cheddar, tomato, lettuce",art:"burger",photo:"img/d-classic.webp",group:"Burger",hit:1},{id:"bbq",name:"BBQ burger",price:11.4,desc:"Beef 150 g, bacon, caramelised onion",art:"burger",photo:"img/d-bbq.webp",hit:1},{id:"skew",name:"Grill skewers",price:13.5,desc:"Pork neck, pickled onion, flatbread. 250 g",art:"skewer",photo:"img/d-shashlik.webp"},{id:"frie",name:"French fries",price:3.9,desc:"With a sauce of your choice. 150 g",art:"fries",photo:"img/d-fries.webp"},{id:"caeg",name:"Chicken Caesar",price:10.9,desc:"Grilled chicken, parmesan. 260 g",art:"salad",photo:"img/d-caesar.webp",group:"Caesar"}]},{id:"r2",kind:"food",name:"Forno Vecchio",tag:"Pizza",scene:"pizza",phone:"+49 30 23125 102",at:0,about:"The dough rests for 24 hours, the oven burns beech wood.",addr:"Marktplatz 3",hours:"11:30\u201322:30",fee:2.5,min:10,eta:"30\u201345 min",tables:8,light:[["Margherita",8.9],["Pizza salami",10.5],["Four cheeses",11.9]],items:[{id:"marg",name:"Margherita",price:8.9,desc:"Tomatoes, mozzarella, basil. 30 cm",art:"pizza",photo:"img/d-marg.webp",group:"Margherita",hit:1},{id:"sala",name:"Pizza salami",price:10.5,desc:"Spicy salami, mozzarella. 30 cm",art:"pizza",photo:"img/d-pepp.webp",hit:1},{id:"four",name:"Four cheeses",price:11.9,desc:"Mozzarella, gorgonzola, parmesan, cheddar. 30 cm",art:"pizza",photo:"img/d-four.webp"},{id:"caes",name:"Chicken Caesar",price:9.6,desc:"Romaine, chicken, parmesan, croutons. 280 g",art:"salad",photo:"img/d-caesar.webp",group:"Caesar"},{id:"lemo",name:"Homemade lemonade",price:3.8,desc:"Lemon and mint. 400 ml",art:"cup",photo:"img/d-lemon.webp"}]},{id:"r3",kind:"food",name:"Kaito Sushi",tag:"Sushi and rolls",scene:"sushi",phone:"+49 30 23125 103",at:2,about:"Rolled after you order, fresh rice every two hours.",addr:"Uferweg 12",hours:"12:00\u201322:00",fee:3.2,min:15,eta:"35\u201350 min",tables:8,light:[["Philadelphia",11.9],["California",10.9],["Green Dragon",13.5]],items:[{id:"phil",name:"Philadelphia",price:11.9,desc:"Salmon, cream cheese, cucumber. 8 pieces, 260 g",art:"roll",photo:"img/d-phil.webp",hit:1},{id:"cali",name:"California",price:10.9,desc:"Crab, avocado, tobiko. 8 pieces, 240 g",art:"roll",photo:"img/d-cali.webp"},{id:"drag",name:"Green Dragon",price:13.5,desc:"Eel, avocado, unagi sauce. 8 pieces, 280 g",art:"roll",photo:"img/d-dragon.webp"},{id:"set1",name:"Set for two",price:29.9,desc:"Three rolls and nigiri, 24 pieces, 760 g",art:"set",photo:"img/d-set.webp",hit:1},{id:"miso",name:"Miso soup",price:4.5,desc:"Tofu, seaweed, spring onion. 300 ml",art:"bowl",photo:"img/d-miso.webp",group:"Soup"}]},{id:"r4",kind:"food",name:"Omas K\xFCche",tag:"Home cooking",scene:"kitchen",phone:"+49 30 23125 104",at:5,about:"Family recipes, vegetables from the Saturday market.",addr:"Gartenweg 7",hours:"08:00\u201321:00",fee:2.5,min:10,eta:"25\u201340 min",tables:8,light:[["Chicken Kyiv with mash",12.9],["Potato pancakes",7.9],["Potato dumplings",8.9]],items:[{id:"kiew",name:"Chicken Kyiv with mash",price:12.9,desc:"Chicken fillet, herb butter. 350 g",art:"plate",photo:"img/d-kyiv.webp",hit:1},{id:"reib",name:"Potato pancakes",price:7.9,desc:"With sour cream. 5 pieces",art:"plate",photo:"img/d-deruny.webp"},{id:"mlsp",name:"Potato dumplings",price:8.9,desc:"Fried onion and sour cream. 12 pieces",art:"vare",photo:"img/d-vareniki.webp"},{id:"rote",name:"Beetroot soup",price:6.5,desc:"Beef, sour cream, dill. 400 ml",art:"bowl",photo:"img/d-borsch.webp",group:"Soup"},{id:"cher",name:"Cherry drink",price:2.9,desc:"Cherry and apple. 300 ml",art:"cup",photo:"img/d-kompot.webp"}]},{id:"r5",kind:"food",name:"Caf\xE9 Morgenrot",tag:"Coffee and cakes",scene:"cafe",phone:"+49 30 23125 105",at:1,about:"We roast on Tuesdays and bake every morning from five.",addr:"Schlossstra\xDFe 9",hours:"07:30\u201319:00",fee:2.2,min:8,eta:"20\u201335 min",tables:8,light:[["Cappuccino",3.4],["Cocoa with marshmallows",3.9],["Butter croissant",2.6]],items:[{id:"capp",name:"Cappuccino",price:3.4,desc:"Double espresso, 250 ml",art:"cup",photo:"img/d-cappuccino.webp",hit:1},{id:"coco",name:"Cocoa with marshmallows",price:3.9,desc:"300 ml",art:"cup",photo:"img/d-cocoa.webp"},{id:"croi",name:"Butter croissant",price:2.6,desc:"Baked this morning",art:"bread",photo:"img/d-croissant.webp",hit:1},{id:"chee",name:"Cheesecake",price:4.8,desc:"With berries",art:"plate",photo:"img/d-cheesecake.webp"},{id:"honi",name:"Honey cake",price:4.6,desc:"Twelve thin layers",art:"plate",photo:"img/d-medovik.webp"}]},{id:"s1",kind:"shop",name:"Marktkorb",tag:"Groceries",scene:"shop",phone:"+49 30 23125 151",at:4,about:"We pick your groceries by hand and give them to the courier.",addr:"Hauptstra\xDFe 18",hours:"07:00\u201321:00",fee:2.9,min:15,eta:"40\u201360 min",light:[["Rye bread",3.6],["Fresh milk",1.6],["Free-range eggs",3.4]],items:[{id:"brot",name:"Rye bread",price:3.6,desc:"500 g loaf",art:"bread",photo:"img/d-bread.webp"},{id:"milk",name:"Fresh milk",price:1.6,desc:"1 l, 3.8%",art:"milk",photo:"img/d-milk.webp"},{id:"eggs",name:"Free-range eggs",price:3.4,desc:"10 pieces",art:"eggs",photo:"img/d-eggs.webp"},{id:"pota",name:"Potatoes",price:1.9,desc:"Per 1 kg",art:"potato",photo:"img/d-potato.webp"},{id:"watr",name:"Still water",price:.9,desc:"1.5 l",art:"water",photo:"img/d-water.webp"}]},{id:"t1",kind:"taxi",name:"Taxi Altstadt",tag:"Largest fleet",scene:"taxi",phone:"+49 30 23125 201",color:"#f3e9c9",base:4.5,km:2.4,wait:4,about:"Fastest pickup in the centre."},{id:"t2",kind:"taxi",name:"Flussfunk",tag:"Best value for short trips",scene:"taxi",phone:"+49 30 23125 202",color:"#6fc4f2",base:3.6,km:2.7,wait:7,about:"A low base fare for short rides."},{id:"t3",kind:"taxi",name:"Komet Mobil",tag:"Child seats",scene:"taxi",phone:"+49 30 23125 203",color:"#ff7a59",base:5.2,km:2.1,wait:6,about:"Best value on longer rides, child seats available."},{id:"a1",kind:"auto",name:"Werkstatt Brandt",tag:"Full-service garage",scene:"lift",phone:"+49 30 23125 301",at:9,mode:"visit",about:"We show you the worn part and agree the price first.",addr:"Industrieweg 5",hours:"08:00\u201318:00",items:[{id:"diag",name:"Suspension check",price:45,desc:"Lift, inspection, list of work. 40 minutes"},{id:"oil",name:"Oil and filter change",price:59,desc:"Labour only, 30 minutes"},{id:"brak",name:"Front brake pads",price:95,desc:"Labour per axle, 1 hour"}]},{id:"a2",kind:"auto",name:"Reifen 24",tag:"Tyre service",scene:"tire",phone:"+49 30 23125 302",at:11,mode:"visit",about:"Punctures are fixed right away, without booking.",addr:"Ringstra\xDFe 2",hours:"07:00\u201320:00",items:[{id:"swap",name:"Tyre change, 4 wheels",price:49,desc:"Fitting and balancing"},{id:"punc",name:"Puncture repair",price:18,desc:"While you wait"}]},{id:"a3",kind:"auto",name:"Startklar",tag:"Mobile car electrician",scene:"battery",phone:"+49 30 23125 303",at:6,mode:"call",about:"Comes to you when the car will not start.",hours:"07:00\u201322:00",items:[{id:"jump",name:"Jump start",price:39,desc:"We bring our own booster"},{id:"batt",name:"Battery replacement",price:35,desc:"Labour; battery sold separately"}]},{id:"a4",kind:"auto",name:"Abschleppdienst Nord",tag:"Tow truck",scene:"tow",phone:"+49 30 23125 304",at:11,mode:"call",about:"Usually there within half an hour.",hours:"00:00\u201300:00",items:[{id:"town",name:"Tow within town",price:119,desc:"Up to 10 km"},{id:"land",name:"Tow outside town",price:2.9,desc:"Per kilometre",unit:"km"}]},{id:"a5",kind:"auto",name:"Glanzwerk",tag:"Car wash",scene:"wash",phone:"+49 30 23125 305",at:10,mode:"visit",about:"Hand wash with filtered water.",addr:"Uferweg 40",hours:"08:00\u201319:00",items:[{id:"body",name:"Exterior wash",price:19,desc:"20 minutes"},{id:"full",name:"Inside and out",price:49,desc:"1.5 hours"}]},{id:"u1",kind:"care",name:"Blumen Pfingstrose",tag:"Flowers with delivery",scene:"flowers",phone:"+49 30 23125 401",at:0,mode:"call",about:"Bouquets are tied after you order.",addr:"Marktplatz 11",hours:"08:00\u201319:00",items:[{id:"seas",name:"Seasonal bouquet",price:24,desc:"Card included"},{id:"rose",name:"Eleven roses",price:39,desc:"60 cm"}]},{id:"u2",kind:"care",name:"Botengang",tag:"Parcels and documents",scene:"parcel",phone:"+49 30 23125 402",at:7,mode:"call",about:"Picked up within the hour.",hours:"08:00\u201320:00",items:[{id:"docu",name:"Documents",price:7.5,desc:"Across town"},{id:"parc",name:"Parcel up to 10 kg",price:12,desc:"Across town"}]},{id:"u3",kind:"care",name:"Salon Locke",tag:"Hairdresser",scene:"barber",phone:"+49 30 23125 403",at:5,mode:"visit",about:"Haircuts for adults and children.",addr:"Gartenweg 2",hours:"09:00\u201319:00",items:[{id:"hair",name:"Haircut",price:29,desc:"45 minutes"},{id:"kids",name:"Children\u2019s haircut",price:18,desc:"30 minutes"}]},{id:"u4",kind:"care",name:"Pfote",tag:"Pet grooming",scene:"pet",phone:"+49 30 23125 404",at:4,mode:"visit",about:"Calm handling, one dog at a time.",addr:"Hauptstra\xDFe 31",hours:"09:00\u201318:00",items:[{id:"groo",name:"Full grooming",price:45,desc:"Wash, cut, claws"}]},{id:"h1",kind:"home",name:"Rohr & Ventil",tag:"Plumber",scene:"plumb",phone:"+49 30 23125 501",at:3,mode:"call",about:"The price is agreed before work starts.",hours:"07:00\u201321:00",items:[{id:"leak",name:"Fix a leak",price:69,desc:"First hour"},{id:"tap",name:"Replace a tap",price:59,desc:"Your tap or ours"}]},{id:"h2",kind:"home",name:"Elektro Volt",tag:"Electrician",scene:"volt",phone:"+49 30 23125 502",at:6,mode:"call",about:"Certified, with a written report.",hours:"08:00\u201320:00",items:[{id:"sock",name:"Socket or switch",price:35,desc:"Per point"},{id:"lamp",name:"Hang a lamp",price:45,desc:"Up to 3 m"}]},{id:"h3",kind:"home",name:"Meister Paul",tag:"Handyman by the hour",scene:"drill",phone:"+49 30 23125 503",at:1,mode:"call",about:"Shelves, doors, furniture: one visit, one list.",hours:"08:00\u201320:00",items:[{id:"hour",name:"Handyman",price:42,desc:"Own tools",unit:"hour"},{id:"shel",name:"Furniture assembly",price:55,desc:"Per item"}]},{id:"h4",kind:"home",name:"Klarblick",tag:"Cleaning",scene:"clean",phone:"+49 30 23125 504",at:4,mode:"call",about:"The same person every time, if you like.",hours:"08:00\u201318:00",items:[{id:"room",name:"One room",price:39,desc:"Up to 25 m\xB2"},{id:"wind",name:"Window",price:9,desc:"Both sides"}]},{id:"f1",kind:"fun",name:"Boule & Bowling",tag:"Bowling",scene:"bowling",phone:"+49 30 23125 601",at:7,mode:"visit",about:"Six lanes and a small kitchen.",addr:"Hauptstra\xDFe 44",hours:"14:00\u201323:00",items:[{id:"lane",name:"Lane for an hour",price:24,desc:"Up to 6 people"}]},{id:"f2",kind:"fun",name:"Lichtspielhaus",tag:"Cinema",scene:"cinema",phone:"+49 30 23125 602",at:0,mode:"visit",about:"One screen, original versions on Tuesdays.",addr:"Marktplatz 8",hours:"15:00\u201323:00",items:[{id:"tick",name:"Ticket",price:9.5,desc:"Any seat"}]},{id:"f3",kind:"fun",name:"Reiterhof Hufeisen",tag:"Horse riding",scene:"horse",phone:"+49 30 23125 603",at:11,mode:"visit",about:"Quiet horses for beginners.",addr:"Ringstra\xDFe 90",hours:"09:00\u201318:00",items:[{id:"ride",name:"One-hour ride",price:38,desc:"With a guide",unit:"person"}]},{id:"f4",kind:"fun",name:"Tonwerk",tag:"Pottery workshop",scene:"pottery",phone:"+49 30 23125 604",at:5,mode:"visit",about:"Your cup is fired and ready in a week.",addr:"Gartenweg 15",hours:"10:00\u201320:00",items:[{id:"clas",name:"Two-hour class",price:45,desc:"Clay and firing included",unit:"person"}]},{id:"f5",kind:"fun",name:"Stille Bucht",tag:"Paddleboards and boats",scene:"sup",phone:"+49 30 23125 605",at:10,mode:"visit",about:"Open from April to October.",addr:"Uferweg 1",hours:"09:00\u201320:00",items:[{id:"sup",name:"Paddleboard, 1 hour",price:15,desc:"Vest and dry bag"},{id:"boat",name:"Rowing boat, 1 hour",price:18,desc:"Up to 3 people"}]},{id:"f6",kind:"fun",name:"Radhaus",tag:"Bike rental",scene:"bikes",phone:"+49 30 23125 606",at:3,mode:"visit",about:"City bikes, e-bikes and children\u2019s seats.",addr:"Lindenplatz 1",hours:"08:00\u201320:00",items:[{id:"city",name:"City bike, one day",price:14,desc:"Helmet and lock"},{id:"ebik",name:"E-bike, one day",price:32,desc:"Range about 80 km"}]},{id:"f7",kind:"fun",name:"Aufguss",tag:"Sauna",scene:"sauna",phone:"+49 30 23125 607",at:2,mode:"visit",about:"Wood-fired, with a river plunge.",addr:"Uferweg 22",hours:"12:00\u201323:00",items:[{id:"even",name:"Evening ticket",price:22,desc:"Three hours, towel included",unit:"person"}]},{id:"f8",kind:"fun",name:"Sternenlager",tag:"Glamping",scene:"glamping",phone:"+49 30 23125 608",at:11,mode:"visit",about:"Four tents at the edge of the forest.",addr:"Ringstra\xDFe 120",hours:"10:00\u201320:00",items:[{id:"nigh",name:"One night",price:89,desc:"Two people, breakfast"}]},{id:"f9",kind:"fun",name:"Raum 13",tag:"Escape room",scene:"quest",phone:"+49 30 23125 609",at:5,mode:"visit",about:"Two rooms for 2 to 6 people.",addr:"Schlossstra\xDFe 13",hours:"12:00\u201322:00",items:[{id:"team",name:"One room, 60 minutes",price:79,desc:"Per team"}]},{id:"f10",kind:"fun",name:"Stadtgefl\xFCster",tag:"Guided walks",scene:"tour",phone:"+49 30 23125 610",at:0,mode:"visit",about:"For people who have just moved in.",addr:"Marktplatz 1",hours:"10:00\u201318:00",items:[{id:"walk",name:"Two-hour walk",price:12,desc:"Small group",unit:"person"}]},{id:"f11",kind:"fun",name:"Yoga im Park",tag:"Yoga",scene:"yoga",phone:"+49 30 23125 611",at:3,mode:"visit",about:"Mats are provided.",addr:"Lindenplatz 7",hours:"08:00\u201320:00",items:[{id:"less",name:"One class",price:11,desc:"All levels",unit:"person"}]},{id:"f12",kind:"fun",name:"Kleinkunstkeller",tag:"Live music",scene:"concert",phone:"+49 30 23125 612",at:3,mode:"visit",about:"Forty seats and a very old piano.",addr:"Schlossstra\xDFe 3",hours:"18:00\u201323:00",items:[{id:"seat",name:"Seat at a table",price:14,desc:"Thursday to Saturday",unit:"person"}]}],Bt=Wn.map(e=>({...e,demo:1}));var Pt={delivery:["new","cooking","ready","onway","done"],pickup:["new","cooking","ready","done"],table:["new","accepted","done"],ride:["new","accepted","arrived","riding","done"],visit:["new","accepted","working","done"],call:["new","accepted","onway","working","done"]},U={new:"Awaiting confirmation",accepted:"Confirmed",cooking:"Being prepared",ready:"Ready",onway:"On the way",arrived:"The car has arrived",riding:"On the road",working:"In progress",done:"Completed",rejected:"Declined",cancelled:"Cancelled"};var Mt={delivery:"Delivery",pickup:"Pickup",table:"Table",ride:"Ride",visit:"Booking",call:"Home visit"},xe={cash:"Cash",transfer:"Bank transfer"},ga=[["Market Square",200,120],["Old Park",90,60],["Riverside",330,60],["Hospital",90,180],["Main Street",200,200],["Garden Lane",140,120],["Primary School",260,160],["Castle Street",260,120],["Bus station",330,200],["Industrial Estate",60,240],["Boat Rental",370,120],["Ring road",370,260]].map(([e,t,n])=>({name:e,x:t,y:n})),le={eco:["Economy",1],comf:["Comfort",1.3],van:["Minivan",1.6]},Hn=(e,t)=>{let n=Math.PI/180,a=Math.sin((t.lat-e.lat)*n/2)**2+Math.cos(e.lat*n)*Math.cos(t.lat*n)*Math.sin((t.lng-e.lng)*n/2)**2;return 12742*Math.asin(Math.sqrt(a))},Ct=(e,t)=>Math.max(1,Math.round(Hn(e,t)*13)/10),xt=(e,t,n)=>Math.round((+e.base+e.km*t)*le[n][1]*10)/10;var zt=(e,t)=>+e.freeFrom>0&&t>=+e.freeFrom?0:+e.fee||0;var Nt=(e,t)=>{let n=String(e||"").match(/(\d{1,2}):(\d\d)\s*[-–—]\s*(\d{1,2}):(\d\d)/);if(!n)return!0;let a=n[1]*60+ +n[2],r=n[3]*60+ +n[4];return a===r?!0:a<r?t>=a&&t<r:t>=a||t<r},Gn=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Berlin",hour:"2-digit",minute:"2-digit"}),It=(e=new Date)=>{let[t,n]=Gn.format(e).split(":");return t%24*60+ +n},E=e=>["done","rejected","cancelled"].includes(e.status);var ze=navigator.userAgent,ce=/iPhone|iPad|iPod/.test(ze)||/Macintosh/.test(ze)&&navigator.maxTouchPoints>1?"ios":/Android/.test(ze)?"android":"desktop",Et=/Instagram|FBAN|FBAV|Telegram|Viber|Line\//.test(ze),ue=matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0;Object.assign(document.documentElement.dataset,{os:ce,app:ue?"1":"0"});var c=(()=>{let e={partners:{},apps:{},orders:{},conf:{},pos:{},busy:[],reviews:[],hide:[],ver:"",setup:!1},t=[],n={get(u,m){try{return JSON.parse(localStorage.getItem("tk-"+u))??m}catch{return m}},remove(u){try{localStorage.removeItem("tk-"+u)}catch{}},set(u,m){try{localStorage.setItem("tk-"+u,JSON.stringify(m))}catch{}}},a=u=>Array.from(crypto.getRandomValues(new Uint8Array(u)),m=>"abcdefghjkmnpqrstuvwxyz23456789"[m%31]).join(""),r=n.get("cid");r||n.set("cid",r=a(26));let o=document.querySelector('meta[name="tk-role"]')?.content||"",l="ses-"+o,h=o?n.get(l,null):null,S,p=()=>{clearTimeout(S),S=setTimeout(()=>t.forEach(u=>u()),30)},I=(u,m)=>Object.assign(Error(u),{user:!0,code:m}),B,ft,Ve=()=>{if(B&&ft===e.partners)return B;let u={};Bt.forEach(k=>u[k.id]=k);for(let k in e.partners)u[k]={...u[k],...e.partners[k],id:k};ft=e.partners;let m=new Set(e.hide);return B=Object.values(u).filter(k=>!m.has(k.id))},bn=u=>Ve().find(m=>m.id===u),bt=u=>Object.entries(u).map(([m,k])=>({...k,id:m})).sort((m,k)=>k.ts-m.ts),_e=()=>bt(e.orders),vt=()=>bt(e.apps),vn=()=>({title:"What do you need today?",city:"",center:null,fee:10,demo:!0,...e.conf}),wn=u=>e.reviews.filter(m=>m.pid===u||m.by===u),kn=(u,m,k)=>{let[z,K]=String(k).split(":"),Ce=Math.floor((z*60+ +K)/30),Tt=new Set;return e.busy.forEach(En=>{let[Ln,Fn,On,Dn]=En.split("|");Ln===u&&Fn===m&&Math.abs(Dn-Ce)<4&&Tt.add(+On)}),[...Tt]};async function F(u,m,k={}){let z={"x-client":r};h?.token&&(z.authorization="Bearer "+h.token);let K;try{K=await fetch("api/"+u,m instanceof Blob?{method:"POST",headers:{...z,"content-type":m.type},body:m}:m?{method:"POST",headers:{...z,"content-type":"application/json"},body:JSON.stringify(m)}:{headers:z,signal:k.signal})}catch{throw I("No connection. Check the internet and try again.",0)}let Ce=await K.json().catch(()=>({}));if(K.status===401&&h?.token&&(h=null,n.set(l,null),p()),!K.ok)throw I(Ce.error||"The server did not respond, please try again",K.status);return Ce}let Me,j=()=>Me||=(async()=>{try{Object.assign(e,await F("state")),n.set("cache",{partners:Object.fromEntries(Object.entries(e.partners).map(([u,m])=>[u,{...m,pay:void 0}])),conf:e.conf,hide:e.hide}),p()}finally{Me=null}})(),de=async()=>{for(;Me;)await Me.catch(()=>{});await j(),yt()},wt=()=>h||_e().some(u=>u.mine&&!E(u))||vt().some(u=>u.status==="pending"),Je,kt=u=>new Promise(m=>{Je=m,setTimeout(m,u)}),yt=()=>{wt()&&Je?.()},yn=()=>o==="admin"?Ve().some(u=>u.online):!o&&_e().some(u=>u.mine&&u.courier&&!E(u)),$t;async function $n(){let u=0;for(;;){document.hidden&&!h&&(await new Promise(m=>document.addEventListener("visibilitychange",m,{once:!0})),await j().catch(()=>{}));try{if(wt()){$t=new AbortController;let{ver:m}=await F("wait?v="+encodeURIComponent(e.ver),null,{signal:$t.signal});(m!==e.ver||yn())&&await j()}else await kt(6e4),document.hidden||await j();u=0}catch{await kt(Math.min(3e4,2e3*2**u++)),e.ver||await j().catch(()=>{})}}}let Sn=(async()=>{let u=n.get("cache",null);u&&Object.assign(e,u),p(),await j().catch(()=>{}),$n()})();document.addEventListener("visibilitychange",()=>{document.hidden||j().then(yt,()=>{})}),addEventListener("online",()=>j().then(()=>Je?.(),()=>{}));let Tn=async(u,m,k)=>{try{await F("write",{col:u,id:m,patch:k})}finally{await de().catch(()=>{})}},An=async u=>{let m=await F("order",u);return await de().catch(()=>{}),m.id},St=async u=>{h={id:u.id||"admin",token:u.token},n.set(l,h),await de()},Bn=async u=>St(await F("login",u)),Pn=async u=>St(await F("setup",u)),Mn=async()=>{await F("logout",{}).catch(()=>{}),h=null,n.set(l,null),e.orders={},await de().catch(()=>{})},Cn=async(u,m)=>{let k=await F(u,m);return await de().catch(()=>{}),k},xn=()=>{for(;;){let u=String(1e5+crypto.getRandomValues(new Uint32Array(1))[0]%9e5);if(!/(\d)\1\1/.test(u))return u}};async function zn(u){let m=await createImageBitmap(u).catch(()=>{throw I("Could not open the photo. JPEG, PNG and WebP will work.")}),k=Math.min(1,1e3/Math.max(m.width,m.height)),z=document.createElement("canvas");return z.width=Math.round(m.width*k),z.height=Math.round(m.height*k),z.getContext("2d").drawImage(m,0,0,z.width,z.height),(await F("photo",await new Promise(K=>z.toBlob(K,"image/jpeg",.8)))).url}let Nn=u=>/^(\/photos\/[\w.-]+|img\/[\w-]+\.webp)$/.test(u||"")?u:"";async function In(){if(!("serviceWorker"in navigator)||!("PushManager"in globalThis))throw I(ce==="ios"&&!ue?"On iPhone, add the app to the Home Screen first and open it from the icon.":"This browser cannot send notifications.");if(await Notification.requestPermission()!=="granted")throw I("Notifications are blocked. Allow them in the browser settings.");let u=await navigator.serviceWorker.ready,{key:m}=await F("vapid"),k=Uint8Array.from(atob(m.replace(/-/g,"+").replace(/_/g,"/")),K=>K.charCodeAt(0)),z=await u.pushManager.getSubscription()||await u.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:k});await F("sub",{endpoint:z.endpoint}),n.set("push-"+o,1)}return{ROLE:o,ready:Sn,ls:n,partners:Ve,partner:bn,apps:vt,orders:_e,conf:vn,reviews:wn,busy:kn,write:Tn,create:An,login:Bn,setup:Pn,logout:Mn,post:Cn,newPin:xn,upload:zn,photo:Nn,pushOn:In,pushIs:()=>!!n.get("push-"+o,0)&&globalThis.Notification?.permission==="granted",api:F,pull:j,D:e,mine:u=>!!u.mine,on:u=>t.push(u),get ses(){return h}}})();var ee=(e,t,n,a,r,o=0,l="",h="")=>`<rect x="${e}" y="${t}" width="${n}" height="${a}" rx="${o}" fill="${r}"${l&&` class="${l}"`}${h&&` style="${h}"`}/>`,Qe=(e,t,n,a,r="",o="")=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${a}"${r&&` class="${r}"`}${o&&` style="${o}"`}/>`,he=(e,t,n="",a="")=>`<path d="${e}" fill="${t}"${n&&` class="${n}"`} ${a}/>`,X=(e,t,n,a="",r="")=>`<path d="${e}" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"${a&&` class="${a}"`} ${r}/>`,jn=(e,t,n,a=1)=>`<g transform="translate(${e} ${t}) scale(${a})">${n}</g>`,Lt=(e,t)=>Array.from({length:e},(n,a)=>t(a)).join(""),pe="#1d1330",Ne=(e,t=0,n=12)=>jn(e,t,`<g class="spin">${Qe(0,0,n,"#241b33")}${Qe(0,0,n*.55,"#d9dbe6")}${X(`M${-n*.45} 0H${n*.45}M0 ${-n*.45}V${n*.45}`,"#8a8da3",2)}</g>`),Un=e=>he("M-62-10c-2-14 4-20 16-22l12-2c10-16 20-22 34-22h14c14 0 24 8 32 21l12 3c8 2 10 8 9 22z",e)+he("M-62-10h129v3a4 4 0 0 1-4 4H-58a4 4 0 0 1-4-4z","#0002")+he("M-25-34c7-11 14-15 25-15h2v15z","#cfeefd")+he("M8-49h7c10 0 16 5 23 15H8z","#cfeefd")+ee(62,-26,6,7,"#fff3b0",2)+ee(-63,-26,5,7,"#ff5a4d",2)+X("M5-32V-12","#0002",2),Ie=(e,t)=>Un(e)+(t?ee(-10,-66,26,11,"#fff",3)+Lt(4,n=>ee(-8+n*6,-63,3,5,pe))+Lt(9,n=>ee(-52+n*12,-20,6,5,pe)):"")+Ne(-34,-3)+Ne(38,-3),Ft=()=>X("M-20-4L-6-22H14L26-4","#ff4a3d",7)+X("M22-6L14-42H22",pe,4)+ee(-34,-50,28,26,"#ffcf1a",4)+ee(-34,-40,28,4,pe)+X("M0-24L2-44","#2f6bff",13)+X("M3-42L16-36","#2f6bff",6)+X("M0-24L12-20V-8",pe,7)+Qe(4,-58,9,"#f2b98d")+he("M-6-59a10 10 0 0 1 20 0z","#ff4a3d")+Ne(-22,-3,10)+Ne(27,-3,10);var q={};Kn(q,{F:()=>s,S:()=>g,acts:()=>f,area:()=>ne,art:()=>Ke,draw:()=>M,empty:()=>H,esc:()=>i,go:()=>_,hooks:()=>De,ico:()=>v,inp:()=>D,items:()=>an,money:()=>b,need:()=>N,open:()=>G,phoneOr:()=>be,pic:()=>W,receipt:()=>rt,render:()=>He,route:()=>ve,seg:()=>fe,sel:()=>ge,steps:()=>at,tag:()=>nt,tel:()=>We,ticket:()=>rn,time:()=>me,toast:()=>x,today:()=>ie,views:()=>$,when:()=>Re});var Dt={city:"town",night:"night",taxi:"taxi-evening",lift:"garage",tire:"tires",battery:"jump",tow:"tow",wash:"wash",fuel:"fuel",burger:"burger",sushi:"sushi",pizza:"pizza",borsch:"borsch",shop:"shop",flowers:"flowers",parcel:"courier-flowers",barber:"barber",pet:"groom",plumb:"handyman",volt:"socket",drill:"drill",clean:"windows",laser:"laser",boat:"boat",grill:"grill",fish:"fishing",kids:"kids",kart:"kart",quest:"quest",bowling:"bowling",cinema:"cinema",horse:"horse",pottery:"pottery",billiards:"billiards",bikes:"bikes",sup:"sup",sauna:"sauna",glamping:"glamping",boardgames:"boardgames",tour:"tour",yoga:"yoga",cooking:"cooking",concert:"concert",cafe:"cafe",market:"market",kitchen:"kitchen",office:"office",driver:"driver",owner:"owner",backpack:"backpack",town:"town"},Rt=(e,t="")=>`<img class="scene" src="img/${e}.webp" alt="${t}" loading="lazy">`,Z=e=>Rt(Dt[e]||Dt.city),Zn={roll:"d-phil",set:"d-set",bowl:"kitchen",plate:"kitchen",salad:"d-caesar",pizza:"d-marg",burger:"d-classic",skewer:"d-shashlik",fries:"d-fries",potato:"d-fries",vare:"d-vareniki",bread:"d-bread",milk:"d-milk",eggs:"d-eggs",water:"d-water",cup:"d-lemon"},qn=/latte|espresso|americano|cappuc|flat white|kaffee|coffee/i,Yn=e=>{let t=String(e.art||"plate").split(":")[0];return t==="cup"&&qn.test(e.name)?"d-cappuccino":t==="cup"&&/cocoa|kakao/i.test(e.name)?"d-cocoa":Zn[t]||"kitchen"},Ee=e=>Rt(Yn(e)),Kt=e=>`<div class="show">${e.map(Z).join("")}</div>`;var T,O,Wt=e=>{if(O)return O.stop(),O=null,!1;T=T||new(globalThis.AudioContext||globalThis.webkitAudioContext),T.resume();let t=T.sampleRate*4,n=T.createBuffer(1,t,T.sampleRate),a=n.getChannelData(0),r=0;for(let h=0;h<t;h++)r=(r+.02*(Math.random()*2-1))/1.02,a[h]=e==="fire"?r*1.6+(Math.random()>.9994?.7*(Math.random()-.5):0):r*3.2;O=T.createBufferSource(),O.buffer=n,O.loop=!0;let o=T.createBiquadFilter();o.type=e==="fire"?"highpass":"lowpass",o.frequency.value=e==="fire"?300:700;let l=T.createGain();if(l.gain.value=.35,e!=="fire"){let h=T.createOscillator(),S=T.createGain();h.frequency.value=.25,S.gain.value=.18,h.connect(S).connect(l.gain),h.start(),O.onended=()=>h.stop()}return O.connect(o).connect(l).connect(T.destination),O.start(),!0},Xe=()=>{O&&(O.stop(),O=null)},Ht=()=>{T&&[660,880].forEach((e,t)=>{let n=T.createOscillator(),a=T.createGain();n.frequency.value=e,a.gain.setValueAtTime(.12,T.currentTime+t*.14),a.gain.exponentialRampToValueAtTime(.001,T.currentTime+t*.14+.3),n.connect(a).connect(T.destination),n.start(T.currentTime+t*.14),n.stop(T.currentTime+t*.14+.32)})},Gt=()=>{try{T=T||new(globalThis.AudioContext||globalThis.webkitAudioContext),T.resume()}catch{}};var jt={"20\u201335 min":"20\u201335 Min","25\u201340 min":"25\u201340 Min","30\u201345 min":"30\u201345 Min","35\u201350 min":"35\u201350 Min","40\u201360 min":"40\u201360 Min","A driver picks your company in the application and appears here once approved.":"Fahrer w\xE4hlen Ihr Unternehmen in der Bewerbung aus und erscheinen hier nach der Freigabe.","A JPEG file is needed":"Bitte eine JPEG-Datei w\xE4hlen","A new order comes with a sound.":"Neue Bestellungen melden sich mit einem Ton.","A new order will appear here by itself, with a sound.":"Neue Bestellungen erscheinen hier von selbst, mit einem Ton.","About you":"\xDCber Sie",Accept:"Annehmen","Accept, ready in":"Annehmen, fertig in","Accepting orders":"Nimmt Bestellungen an","Access closed":"Zugang gesperrt","Access for":"Zugang f\xFCr","Access is open, the person can sign in now":"Zugang ist offen, die Anmeldung ist jetzt m\xF6glich","Access open":"Zugang offen","Access saved":"Zugang gespeichert",Active:"Aktiv",Ad:"Anzeige",Add:"Hinzuf\xFCgen","Add a menu or services":"Speisekarte oder Leistungen anlegen","Add dishes or groceries and they will appear here.":"F\xFCgen Sie Gerichte oder Lebensmittel hinzu, dann erscheinen sie hier.","Add dishes to the table":"Gerichte zum Tisch bestellen","Add to cart":"In den Warenkorb","Add to favourites":"Merken","Add to home screen":"Zum Startbildschirm","Add your first item: name, price and photo. Customers will see it right away.":"Legen Sie den ersten Eintrag an: Name, Preis und Foto. G\xE4ste sehen ihn sofort.","Added to favourites. The phone number is saved for offline use.":"Gemerkt. Die Telefonnummer ist auch offline verf\xFCgbar.","Added to favourites. The phone number is saved for power cuts.":"Gemerkt. Die Telefonnummer ist auch offline verf\xFCgbar.",Address:"Adresse",address:"Adresse","address and range of goods":"Adresse und Sortiment","Address search is not responding. Move the map.":"Die Adresssuche antwortet nicht. Verschieben Sie die Karte.","address, menu and food safety documents":"Adresse, Karte und Hygienenachweise",Administrator:"Administration","Administrator only":"Nur f\xFCr die Administration","All leisure":"Alle Freizeitangebote","All restaurants":"Alle Restaurants","Always open in the demo":"In der Demo immer ge\xF6ffnet","An application with this number is already being checked":"Eine Bewerbung mit dieser Nummer wird bereits gepr\xFCft","An item has run out, refresh your cart":"Ein Artikel ist ausverkauft, bitte Warenkorb aktualisieren","Another courier has already taken this order":"Diese Lieferung hat schon jemand anderes \xFCbernommen","Another driver has already taken this ride":"Diese Fahrt hat schon jemand anderes \xFCbernommen","Anything we should know":"Was sollten wir wissen?",Application:"Bewerbung","Application declined":"Bewerbung abgelehnt","Application sent":"Bewerbung gesendet",Applications:"Bewerbungen",Apply:"Bewerben",Approve:"Freigeben",Approved:"Freigegeben","Arrival, minutes":"Anfahrt, Minuten","arrives in":"Ankunft in","Ask for the address by phone":"Adresse telefonisch erfragen","Ask the administrator for the reason.":"Den Grund erfahren Sie bei der Administration.","Available orders":"Freie Auftr\xE4ge","average order":"\xD8 Bestellung","Awaiting confirmation":"Wartet auf Best\xE4tigung","Awaiting decision":"Wartet auf Entscheidung",Back:"Zur\xFCck","Bank transfer":"\xDCberweisung","Base fare, \u20AC":"Grundpreis, \u20AC","Become a courier":"Kurier werden","Become a driver":"Fahrer werden","Become a partner":"Partner werden","Before you start, the administrator will ask to see your licence, registration and insurance.":"Vor dem Start pr\xFCft die Administration F\xFChrerschein, Fahrzeugschein und Versicherung.","Being prepared":"Wird zubereitet","being prepared":"in Zubereitung","Below the minimum order":"Mindestbestellwert nicht erreicht",Bicycle:"Fahrrad","Boat Rental":"Bootsverleih","Boat station":"Bootsverleih",Book:"Buchen","Book a table":"Tisch reservieren",Booking:"Termin","Briefly about you":"Kurz \xFCber Sie","Bus station":"Busbahnhof","Call and order":"Anrufen und bestellen","Call out":"Rufen",Cancel:"Abbrechen","Cancel order":"Bestellung stornieren","Cancel the order?":"Bestellung stornieren?",Cancelled:"Storniert",Car:"Auto","Car make and what happened":"Automarke und was passiert ist","Car service":"Autoservice","Car service workspace":"Autoservice-Bereich","Car services":"Autoservices","Cards marked Example show how things will look. Nobody will fulfil orders placed there.":"Karten mit \u201EBeispiel\u201C zeigen, wie es aussehen wird. Bestellungen dort werden nicht ausgef\xFChrt.",Cars:"Autos",Cart:"Warenkorb",Cash:"Bar","Castle Street":"Schlossstra\xDFe",Change:"\xC4ndern","Change language":"Sprache wechseln","Change PIN":"PIN \xE4ndern",Check:"Pr\xFCfen","Check the day and time":"Pr\xFCfen Sie Tag und Uhrzeit","Check the phone number":"Pr\xFCfen Sie die Telefonnummer","Check your cart":"Pr\xFCfen Sie den Warenkorb","Choose a PIN, 6 digits":"PIN w\xE4hlen, 6 Ziffern","Choose a place on the map":"Ort auf der Karte w\xE4hlen","Choose a point on the map":"Punkt auf der Karte w\xE4hlen","Choose a service":"Leistung w\xE4hlen","Choose a table on the floor plan":"Tisch im Raumplan w\xE4hlen","Choose food":"Essen ausw\xE4hlen","Choose on the map":"Auf der Karte w\xE4hlen","Choose the city":"Stadt w\xE4hlen","Choose the city so the map and address search work":"W\xE4hlen Sie die Stadt, damit Karte und Adresssuche funktionieren","Choose what you do":"W\xE4hlen Sie Ihre T\xE4tigkeit","Choose where from and where to":"W\xE4hlen Sie Start und Ziel","Cinema, bowling, water, sauna, classes and more":"Kino, Bowling, Wasser, Sauna, Kurse und mehr",City:"Stadt","City name":"Name der Stadt",Close:"Schlie\xDFen","Close access":"Zugang sperren",Closed:"Geschlossen","Closed at this time, choose another":"Zu dieser Zeit geschlossen, bitte andere w\xE4hlen","Closed now":"Jetzt geschlossen","Closed now. Orders are accepted during opening hours.":"Jetzt geschlossen. Bestellungen sind zu den \xD6ffnungszeiten m\xF6glich.","Closed now. You can view the menu and book a table in advance.":"Jetzt geschlossen. Sie k\xF6nnen die Karte ansehen und vorab einen Tisch reservieren.","Closed now. You can view the menu and order once it opens.":"Jetzt geschlossen. Ansehen geht, bestellen k\xF6nnen Sie nach der \xD6ffnung.","Collect in cash":"Bar kassieren","Collect the order":"Bestellung abholen",Colour:"Farbe",Comfort:"Komfort",Comment:"Kommentar","Comment for the driver":"Hinweis f\xFCr den Fahrer",commission:"Provision","commission due":"offene Provision","Commission from 0 to 50%":"Provision von 0 bis 50 %","Commission received?":"Provision erhalten?",Company:"Unternehmen","Compare all prices":"Alle Preise vergleichen","Compare prices":"Preise vergleichen",Completed:"Abgeschlossen","Completed orders will appear here.":"Abgeschlossene Bestellungen erscheinen hier.",Confirmed:"Best\xE4tigt","Connect a business":"Betrieb anbinden","Connect a taxi company":"Taxiunternehmen anbinden","Connect the first restaurant: send them the link":"Das erste Restaurant anbinden: Link schicken","Connecting\u2026":"Verbindung wird aufgebaut\u2026",Cooking:"In der K\xFCche",Copy:"Kopieren","Could not find your location. Search for the address.":"Standort nicht gefunden. Suchen Sie die Adresse.","Could not open the photo. JPEG, PNG and WebP will work.":"Foto konnte nicht ge\xF6ffnet werden. JPEG, PNG und WebP funktionieren.",Courier:"Kurier","Courier app":"Kurier-App",Couriers:"Kuriere","Cover photo":"Titelbild","Create the administrator":"Administration einrichten",Customers:"Kunden","Customers find you themselves":"Kunden finden Sie von selbst","customers returned":"Stammkunden",Day:"Tag",Decline:"Ablehnen","Decline the application":"Bewerbung ablehnen","Decline the order?":"Bestellung ablehnen?",Declined:"Abgelehnt","Default commission, %":"Standardprovision, %",Delete:"L\xF6schen","Delete my data":"Meine Daten l\xF6schen","Delete my data?":"Meine Daten l\xF6schen?",Deleted:"Gel\xF6scht","Deliver to":"Liefern an","Deliver to the customer":"Zum Kunden bringen","Deliver when it suits you":"Liefern, wann es Ihnen passt",deliveries:"Lieferungen",Delivery:"Lieferung","delivery and tables":"Lieferung und Tische","Delivery time":"Lieferzeit","Delivery, pickup or a table":"Lieferung, Abholung oder Tisch","Delivery, \u20AC":"Lieferung, \u20AC",Description:"Beschreibung",Details:"Details",Dishes:"Gerichte","Done, the order is complete":"Fertig, die Bestellung ist abgeschlossen","Done, we will notify you even when the app is closed":"Fertig, wir benachrichtigen Sie auch bei geschlossener App","Done. Now choose the city.":"Fertig. W\xE4hlen Sie jetzt die Stadt.","Download orders for accounting":"Bestellungen f\xFCr die Buchhaltung laden","Drive the customer":"Fahrgast fahren",Driver:"Fahrer","Driver app":"Fahrer-App",Drivers:"Fahrer",due:"offen",Earnings:"Einnahmen",Economy:"Standard",Edit:"Bearbeiten",Embankment:"Uferpromenade","Enter 6 digits":"6 Ziffern eingeben","Enter a name":"Namen eingeben","Enter an address":"Adresse eingeben","Enter opening hours":"\xD6ffnungszeiten eingeben","Enter the address":"Geben Sie die Adresse ein","Enter the car":"Geben Sie das Auto ein","Enter the car and its plate number":"Geben Sie Auto und Kennzeichen ein","Enter the code":"Code eingeben","Enter the one-time code and choose your PIN. The code works only once.":"Geben Sie den Einmalcode ein und w\xE4hlen Sie Ihre PIN. Der Code gilt nur einmal.","Enter the phone number first":"Geben Sie zuerst die Telefonnummer ein","Enter the PIN you chose in the application.":"Geben Sie die PIN aus Ihrer Bewerbung ein.","Enter the plate number":"Kennzeichen eingeben","Enter the price as a number":"Preis als Zahl eingeben","Enter the street and building":"Stra\xDFe und Hausnummer eingeben",Entertainment:"Unterhaltung","Entrance, child, luggage":"Eingang, Kind, Gep\xE4ck",Everyone:"Alle","everything in town":"alles in der Stadt",Example:"Beispiel","Example businesses":"Beispielbetriebe",Examples:"Beispiele",Factory:"Gewerbegebiet",Favourites:"Favoriten",Find:"Suchen","Find a dish":"Gericht suchen",Finish:"Abschlie\xDFen",finish:"abschlie\xDFen","Finish the orders you have taken first":"Schlie\xDFen Sie zuerst Ihre laufenden Auftr\xE4ge ab","First confirm that the payment was received":"Best\xE4tigen Sie zuerst den Zahlungseingang","First sign-in":"Erste Anmeldung","Floor plan":"Raumplan","flowers, parcels":"Blumen, Pakete","Flowers, parcels, beauty, pets":"Blumen, Pakete, Beauty, Haustiere",Food:"Essen","Food and groceries":"Essen und Lebensmittel","For example, call 5 minutes before":"Zum Beispiel: 5 Minuten vorher anrufen","For example, car documents are needed":"Zum Beispiel: Fahrzeugpapiere fehlen","For example, weekdays after 17:00":"Zum Beispiel: werktags ab 17:00","For the weekend":"F\xFCrs Wochenende","Free delivery from, \u20AC":"Gratis-Lieferung ab, \u20AC","Free from":"Kostenlos ab",From:"Von",from:"ab","Full menu":"Ganze Karte","Full name":"Vor- und Nachname","Garage, tyres, wash, fuel, tow truck":"Werkstatt, Reifen, W\xE4sche, Tanken, Abschleppen","Garden Lane":"Gartenweg","Give a rating from 1 to 5":"Bewerten Sie von 1 bis 5","Give the PIN in person or by phone. They can change it in their profile. The old PIN will stop working.":"Geben Sie die PIN pers\xF6nlich oder telefonisch weiter. Sie l\xE4sst sich im Profil \xE4ndern. Die alte PIN gilt dann nicht mehr.","Give up":"Abgeben","Give up this order":"Auftrag abgeben","Give up this order?":"Auftrag abgeben?","Go online":"Online gehen","Go to the restaurant":"Zum Restaurant fahren",Goods:"Waren","Grey tables are taken at this time. Tables 4 and 8 seat four, the rest seat two.":"Graue Tische sind zu dieser Zeit belegt. Tische 4 und 8 haben vier Pl\xE4tze, die anderen zwei.",Guests:"G\xE4ste",guests:"G\xE4ste","Guests choose a table in the app and the reservation appears here.":"G\xE4ste w\xE4hlen in der App einen Tisch, die Reservierung erscheint hier.","Hand over":"\xDCbergeben",Handyman:"Handwerker","Handyman workspace":"Handwerker-Bereich","Handyman, repairs, cleaning":"Handwerker, Reparatur, Reinigung",Handymen:"Handwerker",handymen:"Handwerker",Hidden:"Ausgeblendet",Hide:"Ausblenden",History:"Verlauf",Home:"Start","Home and repairs":"Haus und Reparatur","Home visit":"Hausbesuch",Hospital:"Krankenhaus","How did it go?":"Wie war es?","How they deliver":"Fahrzeug","How we store data":"So speichern wir Daten","How you deliver":"Womit liefern Sie?","I already have access":"Ich habe schon einen Zugang","I am here":"Ich bin hier","I have arrived":"Ich bin da","I want to work":"Ich m\xF6chte arbeiten","I work on my own":"Ich arbeite selbstst\xE4ndig","ID and phone number":"Ausweis und Telefonnummer","If the screen does not change, check your internet connection.":"Wenn sich nichts \xE4ndert, pr\xFCfen Sie Ihre Internetverbindung.","in 7 days":"in 7 Tagen","In favourites":"Gemerkt","In progress":"In Arbeit","in progress now":"gerade in Arbeit","In stock":"Vorr\xE4tig","In the hall":"Im Lokal","Industrial Estate":"Gewerbegebiet","Ingredients, weight, what is included":"Zutaten, Gewicht, was enthalten ist",Install:"Installieren","Install the app":"App installieren","Invalid item":"Ung\xFCltiger Eintrag","Invalid photo":"Ung\xFCltiges Foto","Invalid request":"Ung\xFCltige Anfrage","Invalid subscription":"Ung\xFCltiges Abonnement","Invite the first courier: send them the link":"Laden Sie den ersten Kurier ein: Link schicken","Issue a new PIN":"Neue PIN ausgeben","It is visible only on the device it was placed from.":"Sie ist nur auf dem Ger\xE4t sichtbar, auf dem bestellt wurde.","It will appear here by itself, with a sound.":"Sie erscheint hier von selbst, mit einem Ton.","Keep it":"Behalten","Kick scooter":"E-Scooter",km:"km",l:"l",Language:"Sprache","Last settlement":"Letzte Abrechnung","Leave a review":"Bewertung schreiben","Leave as is":"So lassen","Left before the first order":"Noch vor der ersten Bestellung",Leisure:"Freizeit","Leisure and entertainment":"Freizeit und Unterhaltung",Less:"Weniger","Let's go":"Los geht\u2019s","licence, registration, insurance and the car itself":"F\xFChrerschein, Fahrzeugschein, Versicherung und das Auto selbst","Link copied":"Link kopiert","Links to share":"Links zum Teilen","Listen to the fire":"Feuer anh\xF6ren","Listen to the water":"Wasser anh\xF6ren","Loading the map\u2026":"Karte wird geladen\u2026","Location access is blocked. Allow it in settings or search for the address.":"Standortzugriff ist blockiert. Erlauben Sie ihn in den Einstellungen oder suchen Sie die Adresse.","Looking for a courier":"Kurier wird gesucht","Looking for a driver":"Fahrer wird gesucht","Looking for orders nearby":"Auftr\xE4ge in der N\xE4he werden gesucht","Main screen":"Startseite","Main screen title":"Titel der Startseite","Main Street":"Hauptstra\xDFe","Make and model":"Marke und Modell","Mark your places with a heart and only they will stay here.":"Markieren Sie Lieblingsorte mit dem Herz, dann bleiben nur diese hier.","Mark yourself on the map so the courier finds the way":"Markieren Sie sich auf der Karte, damit der Kurier Sie findet","Market Square":"Marktplatz",Menu:"Speisekarte","Menu section":"Bereich der Karte","Menu, stop list, tables and money in one place.":"Karte, Ausverkauft-Liste, Tische und Geld an einem Ort.",Method:"Art",min:"Min","Minimum order, \u20AC":"Mindestbestellwert, \u20AC",Minivan:"Gro\xDFraum","Missing to reach the minimum order":"Bis zum Mindestbestellwert fehlen",Money:"Geld",More:"Mehr",Move:"Verschieben","Move the map under the pin":"Verschieben Sie die Karte unter der Nadel",Multi:"MULTI",MULTI:"MULTI","MULTI Admin":"MULTI Admin","MULTI Courier":"MULTI Kurier","MULTI Driver":"MULTI Fahrer","MULTI on your home screen":"MULTI auf dem Startbildschirm","MULTI Partner":"MULTI Partner","MULTI Restaurant":"MULTI Restaurant","MULTI Taxi":"MULTI Taxi","My address":"Meine Adresse","My location":"Mein Standort","My orders":"Meine Bestellungen",Name:"Name",name:"Name","Name or phone":"Name oder Telefon",Navigate:"Navigieren",New:"Neu","New application":"Neue Bewerbung","New applications":"Neue Bewerbungen","New customer, call first":"Neuer Kunde, bitte erst anrufen","New delivery":"Neue Lieferung","New item":"Neuer Eintrag","New order":"Neue Bestellung","New PIN, 6 digits":"Neue PIN, 6 Ziffern","New ride":"Neue Fahrt",No:"Nein","No comment":"Kein Kommentar","No connection. Check the internet and try again.":"Keine Verbindung. Pr\xFCfen Sie das Internet und versuchen Sie es erneut.","No debts. Commission appears after the first completed orders.":"Nichts offen. Die Provision erscheint nach den ersten abgeschlossenen Bestellungen.","No drivers yet":"Noch keine Fahrer","No internet":"Kein Internet","No new applications":"Keine neuen Bewerbungen","No orders here":"Keine Bestellungen","No orders yet":"Noch keine Bestellungen","No phone number":"Keine Telefonnummer","no phone number":"keine Telefonnummer","No pre-order":"Ohne Vorbestellung","No ratings yet":"Noch keine Bewertungen","No reservations":"Keine Reservierungen","No settlements yet.":"Noch keine Abrechnungen.","No signal? Still open":"Kein Netz? Trotzdem da","No such request":"Unbekannte Anfrage","No taxi companies available right now.":"Derzeit ist kein Taxiunternehmen verf\xFCgbar.","Nobody found.":"Niemand gefunden.","Not allowed":"Nicht erlaubt","Not found. Refine the address or move the map.":"Nicht gefunden. Adresse genauer angeben oder Karte verschieben.","Not paid":"Nicht bezahlt","Not set":"Nicht gesetzt","Nothing found. Try another word.":"Nichts gefunden. Versuchen Sie ein anderes Wort.","Nothing here yet":"Noch nichts da",Notifications:"Benachrichtigungen","Notifications are blocked. Allow them in the browser settings.":"Benachrichtigungen sind blockiert. Erlauben Sie sie in den Browser-Einstellungen.","Notifications are on":"Benachrichtigungen sind an","Notify me about the order":"Zur Bestellung benachrichtigen",Offline:"Offline","Offline menu":"Offline-Karte","Old Park":"Stadtpark","On a computer: click the install icon in the address bar of Chrome or Edge. On a phone, open the same link.":"Am Computer: Installationssymbol in der Adresszeile von Chrome oder Edge anklicken. Am Handy denselben Link \xF6ffnen.","On Android: open the browser menu with three dots and choose Add to Home screen.":"Android: Browsermen\xFC mit den drei Punkten \xF6ffnen und \u201EZum Startbildschirm\u201C w\xE4hlen.","On foot":"Zu Fu\xDF","On iPhone, add the app to the Home Screen first and open it from the icon.":"Auf dem iPhone die App zuerst zum Home-Bildschirm hinzuf\xFCgen und dort \xF6ffnen.","On iPhone: tap Share, then Add to Home Screen, then Add.":"iPhone: auf Teilen tippen, dann \u201EZum Home-Bildschirm\u201C, dann \u201EHinzuf\xFCgen\u201C.","On my way":"Ich fahre los","On the map":"Auf der Karte","on the map, updated at":"auf der Karte, aktualisiert um","On the road":"Unterwegs","On the way":"Auf dem Weg","One dish per line":"Ein Gericht pro Zeile","One order comes from one place. Clear the cart and start again?":"Eine Bestellung kommt von einem Betrieb. Warenkorb leeren und neu beginnen?","One-time code":"Einmalcode",Online:"Online","Only the administrator will see this data.":"Diese Daten sieht nur die Administration.",Open:"\xD6ffnen","Open access":"Zugang \xF6ffnen","Open for orders":"Offen f\xFCr Bestellungen","Open now":"Ge\xF6ffnet","Open this link in Safari or Chrome: an icon cannot be added from a messenger.":"\xD6ffnen Sie den Link in Safari oder Chrome: Aus einem Messenger l\xE4sst sich kein Symbol anlegen.","Open up and customers can order.":"\xD6ffnen Sie, dann k\xF6nnen Kunden bestellen.","Opening hours":"\xD6ffnungszeiten",Order:"Bestellung",order:"Bestellung","Order again":"Erneut bestellen","Order cancelled":"Bestellung storniert","Order for":"Bestellen f\xFCr","Order not found":"Bestellung nicht gefunden","Order sent. Waiting for confirmation.":"Bestellung gesendet. Warten auf Best\xE4tigung.",Orders:"Bestellungen","Orders arrive once you go online.":"Auftr\xE4ge kommen, sobald Sie online sind.","orders in 60 days":"Bestellungen in 60 Tagen","Orders in progress stay until they are finished.":"Laufende Bestellungen bleiben, bis sie abgeschlossen sind.","Orders straight to the kitchen":"Bestellungen direkt in die K\xFCche","orders today":"Bestellungen heute","Organiser workspace":"Veranstalter-Bereich","Others will see it. The administrator will notice frequent refusals.":"Andere sehen den Auftrag dann. H\xE4ufiges Ablehnen f\xE4llt der Administration auf.","Own commission, %":"Eigene Provision, %",Paid:"Bezahlt","Partner not found":"Partner nicht gefunden","Partner's phone":"Telefon des Partners",Payment:"Zahlung","Payment received":"Zahlung erhalten",People:"Personen","People are waiting for your decision":"Personen warten auf Ihre Entscheidung","Per kilometre, \u20AC":"Pro Kilometer, \u20AC","person, piece, hour":"Person, St\xFCck, Stunde",Phone:"Telefon",phone:"Telefon","Phone for sign-in and customers":"Telefon f\xFCr Anmeldung und Kunden","Phone number coming soon":"Telefonnummer folgt","Phone numbers and a simple menu are saved on your phone. Call and they will take your order.":"Telefonnummern und eine kleine Karte sind auf Ihrem Handy gespeichert. Rufen Sie an und bestellen Sie.","phone numbers and simple food":"Nummern und kleine Karte",Photo:"Foto","Photo saved":"Foto gespeichert","Pick up the customer":"Fahrgast abholen","Picked up, going to the customer":"Abgeholt, unterwegs zum Kunden",Pickup:"Abholung","PIN changed":"PIN ge\xE4ndert","PIN, 6 digits":"PIN, 6 Ziffern","Pizza, taxi, plumber\u2026":"Pizza, Taxi, Klempner\u2026","Plate number":"Kennzeichen","Plumber, electrician, handyman, cleaning":"Klempner, Elektriker, Handwerker, Reinigung","Point on the map":"Punkt auf der Karte","Price and route are known in advance. Go online and orders come to you.":"Preis und Strecke stehen vorher fest. Gehen Sie online, dann kommen die Auftr\xE4ge zu Ihnen.","price before you ride":"Preis vor der Fahrt","Price comparison":"Preisvergleich","Price comparison group":"Gruppe f\xFCr den Preisvergleich","Price per":"Preis pro","Price, \u20AC":"Preis, \u20AC","Primary School":"Grundschule",Print:"Drucken",Profile:"Profil","Promote to the top as an ad":"Als Anzeige nach oben","Put the icon on your screen":"Symbol auf den Bildschirm legen",Quantity:"Menge",Rates:"Tarife",Ready:"Fertig","Ready and on the way":"Fertig und unterwegs","ready at":"fertig um","Ready in about":"Fertig in etwa","ready now":"jetzt fertig",Real:"Echt","Reason, the person will see it":"Grund, die Person sieht ihn",Receipt:"Beleg",Received:"Erhalten","Refresh the page":"Seite neu laden","Refresh the page or go back to the main screen.":"Laden Sie die Seite neu oder gehen Sie zur Startseite.","registration and vehicle insurance":"Zulassung und Kfz-Versicherung","Remove from ads":"Anzeige beenden","Removed from favourites":"Aus Favoriten entfernt","Removes your name, phone and address from this phone and from finished orders on the server.":"Entfernt Name, Telefon und Adresse von diesem Handy und aus abgeschlossenen Bestellungen auf dem Server.","repairs and help":"Reparatur und Hilfe","Requests with address, time and price.":"Anfragen mit Adresse, Uhrzeit und Preis.","Reservation, no payment":"Reservierung, keine Zahlung",Restaurant:"Restaurant","Restaurant or cafe":"Restaurant oder Caf\xE9","Restaurant phone numbers are saved here":"Hier sind Telefonnummern der Restaurants gespeichert","Restaurant workspace":"Restaurant-Bereich",Restaurants:"Restaurants","Restaurants and shops":"Restaurants und L\xE4den",Review:"Bewertung","Review published":"Bewertung ver\xF6ffentlicht",Reviews:"Bewertungen",Ride:"Fahrt",Rides:"Fahrten",rides:"Fahrten","Rides without a dispatcher":"Fahrten ohne Zentrale","Ring road":"Ringstra\xDFe",Riverside:"Flussufer",Save:"Speichern","Save access":"Zugang speichern",Saved:"Gespeichert","Saved for offline use":"Offline gespeichert","Saved offline":"Offline gespeichert","Saved on this phone and filled into your orders. No registration needed.":"Auf diesem Handy gespeichert und in Bestellungen eingetragen. Ohne Registrierung.","Saved, customers can already see it":"Gespeichert, Kunden sehen es schon","School No. 2":"Grundschule",Scooter:"Roller",Search:"Suche",Sections:"Bereiche","See the restaurant, the route and your pay before you take an order.":"Sie sehen Restaurant, Strecke und Verdienst, bevor Sie annehmen.","Send again":"Erneut senden","Send me orders even when the screen is off":"Auftr\xE4ge auch bei ausgeschaltetem Bildschirm senden","Send people the links and applications will appear here.":"Verschicken Sie die Links, dann erscheinen die Bewerbungen hier.","Send request":"Anfrage senden","Server error, please try again":"Serverfehler, bitte erneut versuchen","Service commission":"Provision",Services:"Services","Services and beauty":"Services und Beauty","Services and prices":"Leistungen und Preise","Services workspace":"Service-Bereich","Services, handymen and leisure":"Services, Handwerker und Freizeit","Services, handymen, leisure":"Services, Handwerker, Freizeit","Set location":"Standort setzen",Shop:"Laden","Shop workspace":"Laden-Bereich",Shops:"L\xE4den","Show all":"Alle zeigen","Show links":"Links zeigen","Showing your favourite places.":"Es werden Ihre Favoriten gezeigt.",Shown:"Sichtbar","Shown to the customer after ordering":"Wird nach der Bestellung angezeigt","Sign in":"Anmelden","Sign in again":"Bitte erneut anmelden","Sign out":"Abmelden","Sign-in required":"Anmeldung erforderlich","Some photos are examples; the dish may look different.":"Einige Fotos sind Beispiele, das Gericht kann anders aussehen.","Someone has just changed this order. Take another look.":"Diese Bestellung wurde gerade ge\xE4ndert. Bitte noch einmal ansehen.","Someone has just taken this table, choose another":"Dieser Tisch wurde gerade vergeben, bitte anderen w\xE4hlen","Something went wrong, please try again":"Etwas ist schiefgelaufen, bitte erneut versuchen","Soup - 6.50":"Suppe - 6.50","Soup, Margherita":"Suppe, Margherita","Soups, Pizza":"Suppen, Pizza","Start a new order":"Neue Bestellung beginnen","Start with this":"Hier beginnen","Start work":"Arbeit beginnen","Street and building":"Stra\xDFe und Hausnummer","Street, building, entrance, flat":"Stra\xDFe, Hausnummer, Aufgang, Wohnung",Swap:"Tauschen",Table:"Tisch",table:"Tisch",Tables:"Tische","Tables in the hall, up to 8":"Tische im Lokal, bis zu 8","Take it":"\xDCbernehmen","Tap the heart on a card and the place will appear in favourites.":"Tippen Sie auf das Herz einer Karte, dann erscheint der Ort in den Favoriten.","Tap the heart on a card to save the place and its phone number.":"Tippen Sie auf das Herz, um Ort und Telefonnummer zu speichern.","Tap to change":"Zum \xC4ndern tippen","Tasty right now":"Jetzt lecker",Taxi:"Taxi","Taxi companies":"Taxiunternehmen","Taxi company":"Taxiunternehmen","Taxi company workspace":"Taxi-Bereich","Taxi drivers":"Taxifahrer","Tell me when I am approved":"Bei Freigabe benachrichtigen","Tell us your name":"Wie d\xFCrfen wir Sie nennen?",Terms:"Bedingungen","Test order: this business is only an example.":"Testbestellung: Dieser Betrieb ist nur ein Beispiel.","Thank you for your review":"Danke f\xFCr Ihre Bewertung","The administrator changes the phone number: you sign in with it":"Die Telefonnummer \xE4ndert die Administration, denn damit melden Sie sich an","The administrator has already been created":"Die Administration ist bereits eingerichtet","The administrator has closed your access":"Die Administration hat Ihren Zugang gesperrt","The administrator will check your details and open access. This screen updates by itself.":"Die Administration pr\xFCft Ihre Angaben und \xF6ffnet den Zugang. Diese Seite aktualisiert sich von selbst.","The application has already been processed":"Die Bewerbung wurde bereits bearbeitet","The car has arrived":"Das Taxi ist da","The code did not match":"Der Code stimmt nicht","The comparison appears when two restaurants add the same dish.":"Der Vergleich erscheint, wenn zwei Restaurants dasselbe Gericht anbieten.","The customer transfers":"Kunde \xFCberweist","The customer will see it immediately. It is better to call first and offer a replacement.":"Der Kunde sieht es sofort. Rufen Sie besser vorher an und bieten Sie Ersatz an.","The database is not connected yet":"Die Datenbank ist noch nicht verbunden","The food is being prepared":"Das Essen wird zubereitet","The map did not load. Check your internet connection.":"Die Karte wurde nicht geladen. Pr\xFCfen Sie die Internetverbindung.","The order is already in progress. Call to cancel it.":"Die Bestellung ist schon in Arbeit. Zum Stornieren bitte anrufen.","The order is yours":"Der Auftrag geh\xF6rt Ihnen","The partner is still filling in the list.":"Der Partner f\xFCllt die Liste noch aus.","The partner will share transfer details after confirming.":"Die Bankverbindung erhalten Sie nach der Best\xE4tigung.","The phone number or PIN did not match":"Telefonnummer oder PIN stimmt nicht","The photo did not upload":"Das Foto wurde nicht hochgeladen","The photo is too large":"Das Foto ist zu gro\xDF","The PIN has 6 digits":"Die PIN hat 6 Ziffern","The points are too close to each other":"Start und Ziel liegen zu nah beieinander","The request is too large":"Die Anfrage ist zu gro\xDF","The same dishes in different restaurants. The lowest price is on top.":"Gleiche Gerichte in verschiedenen Restaurants. Der niedrigste Preis steht oben.","The screen did not open":"Die Ansicht wurde nicht ge\xF6ffnet","The server did not respond, please try again":"Der Server hat nicht geantwortet, bitte erneut versuchen","There is an answer to your application":"Zu Ihrer Bewerbung gibt es eine Antwort","There is news about your order":"Es gibt Neuigkeiten zu Ihrer Bestellung","They appear as soon as they are placed.":"Sie erscheinen, sobald sie eingehen.","They arrive even when the app is closed.":"Sie kommen auch bei geschlossener App an.","They help to demonstrate the app. Turn them off before the public launch.":"Sie zeigen, wie die App funktioniert. Vor dem \xF6ffentlichen Start ausschalten.","They may no longer work with the app.":"Der Betrieb arbeitet vielleicht nicht mehr mit der App.","This browser cannot detect location":"Dieser Browser kann den Standort nicht bestimmen","This browser cannot send notifications.":"Dieser Browser kann keine Benachrichtigungen senden.","This browser is not supported yet":"Dieser Browser wird noch nicht unterst\xFCtzt","This field cannot be changed":"Dieses Feld l\xE4sst sich nicht \xE4ndern","This is an example business. You can try placing an order, but nobody will fulfil it.":"Dies ist ein Beispielbetrieb. Sie k\xF6nnen eine Bestellung ausprobieren, sie wird aber nicht ausgef\xFChrt.","This item is unavailable":"Dieser Artikel ist nicht verf\xFCgbar","This method is not available":"Diese Art ist nicht verf\xFCgbar","This number belongs to another workspace":"Diese Nummer geh\xF6rt zu einem anderen Bereich","This number is already connected. Sign in with your PIN.":"Diese Nummer ist schon angebunden. Melden Sie sich mit Ihrer PIN an.","This order is no longer available":"Dieser Auftrag ist nicht mehr verf\xFCgbar","This partner is not available now":"Dieser Partner ist gerade nicht verf\xFCgbar","This PIN is too easy to guess, choose another":"Diese PIN ist zu leicht zu erraten, w\xE4hlen Sie eine andere","This ride is no longer available":"Diese Fahrt ist nicht mehr verf\xFCgbar","This step is not available now":"Dieser Schritt ist gerade nicht m\xF6glich","This time has already passed, choose another":"Diese Uhrzeit ist schon vorbei, w\xE4hlen Sie eine andere",Time:"Uhrzeit",To:"Nach","To hand to restaurants from today's cash":"Aus dem heutigen Bargeld an Restaurants zu \xFCbergeben","to you":"zu Ihnen",Today:"Heute",today:"heute","Too far for a taxi":"Zu weit f\xFCr ein Taxi","Too many attempts. Wait 15 minutes.":"Zu viele Versuche. Warten Sie 15 Minuten.",Total:"Summe","Transfer details":"Bankverbindung","Transfer details:":"Bankverbindung:",trip:"Fahrt","Turn on":"Einschalten","Turn on notifications about applications and orders":"Benachrichtigungen zu Bewerbungen und Bestellungen einschalten","Turn sound off":"Ton aus","turnover in 7 days":"Umsatz in 7 Tagen","turnover today":"Umsatz heute","Uploading the photo\u2026":"Foto wird hochgeladen\u2026","Wait for the customer":"Auf den Fahrgast warten","Waiting for the first order":"Warten auf die erste Bestellung","Waiting more than 5 minutes":"Wartet l\xE4nger als 5 Minuten","We deliver ourselves":"Wir liefern selbst","We will tell you when there is an answer.":"Wir melden uns, sobald es eine Antwort gibt.","What do you need today?":"Was brauchen Sie heute?","What the customer sees":"Was der Kunde sieht","What you do":"Was Sie machen","What you do and what makes you different":"Was Sie anbieten und was Sie besonders macht","What you get":"Das bekommen Sie","What you liked, what to improve":"Was hat gefallen, was geht besser?",When:"Wann","When you can work":"Wann Sie arbeiten k\xF6nnen","Where am I":"Wo bin ich","Where are you located":"Wo sind Sie?","Where from":"Von wo","Where is it cheaper":"Wo ist es g\xFCnstiger?","Where should we come":"Wohin sollen wir kommen?","Where to":"Wohin","Where to go":"Wohin am Wochenende?",Who:"Wer","Who owes commission":"Wer schuldet Provision","will be cleared and a new count starts now.":"wird zur\xFCckgesetzt, die Z\xE4hlung beginnt neu.","Without a point the courier and the customer will not know where to go.":"Ohne Punkt wissen Kurier und Kunde nicht, wohin.","Without location the customer will not see you on the map. Allow it in settings.":"Ohne Standort sieht der Kunde Sie nicht auf der Karte. Erlauben Sie ihn in den Einstellungen.",Work:"Arbeit","Work with us":"Mit uns arbeiten","Write a dish and a price, for example: Soup - 6.50":"Schreiben Sie Gericht und Preis, zum Beispiel: Suppe - 6.50",Yes:"Ja","Yes, delete":"Ja, l\xF6schen","Yes, received":"Ja, erhalten","You are approved!":"Sie sind freigegeben!","You are approved! Sign in and start work.":"Sie sind freigegeben! Melden Sie sich an und legen Sie los.","You are closed":"Sie haben geschlossen","You are not allowed to do this":"Dazu haben Sie keine Berechtigung","You are offline":"Sie sind offline","You can leave a review after a completed order.":"Bewerten k\xF6nnen Sie nach einer abgeschlossenen Bestellung.","You can order food now and it will be served when you arrive.":"Sie k\xF6nnen jetzt schon bestellen, serviert wird bei Ihrer Ankunft.","You can take more":"Sie k\xF6nnen mehr annehmen","You earn":"Ihr Verdienst","You will see where your courier is and when your taxi arrives.":"Sie sehen, wo Ihr Kurier ist und wann Ihr Taxi kommt.","You will sign in with your phone number and PIN.":"Sie melden sich mit Telefonnummer und PIN an.","Your address":"Ihre Adresse","Your application is being checked":"Ihre Bewerbung wird gepr\xFCft","Your cart has items from another place":"Im Warenkorb liegen Artikel eines anderen Betriebs","Your cart is empty":"Ihr Warenkorb ist leer","Your city":"Ihre Stadt","Your company in the app":"Ihr Unternehmen in der App","Your data":"Ihre Daten","Your data is deleted":"Ihre Daten sind gel\xF6scht","Your name":"Ihr Name","Your order":"Ihre Bestellung","Your own rates, your own drivers, every ride in view.":"Eigene Tarife, eigene Fahrer, jede Fahrt im Blick.","Your PIN, 6 digits":"Ihre PIN, 6 Ziffern"};var Ut={"1 l, 3.8%":"1 l, 3,8 %","1.5 hours":"1,5 Stunden","1.5 l":"1,5 l","10 pieces":"10 St\xFCck","20 minutes":"20 Minuten","30 minutes":"30 Minuten","45 minutes":"45 Minuten","500 g loaf":"Laib, 500 g","A low base fare for short rides.":"Niedriger Grundpreis f\xFCr kurze Fahrten.","Across town":"Quer durch den Ort","All levels":"F\xFCr alle Niveaus","Any seat":"Freie Platzwahl","Baked this morning":"Heute Morgen gebacken","Battery replacement":"Batteriewechsel","BBQ burger":"BBQ-Burger","Beef 150 g, bacon, caramelised onion":"Rind 150 g, Bacon, karamellisierte Zwiebel","Beef 150 g, cheddar, tomato, lettuce":"Rind 150 g, Cheddar, Tomate, Salat","Beef over an open flame, buns baked next door.":"Rindfleisch vom offenen Feuer, Br\xF6tchen aus der B\xE4ckerei nebenan.","Beef, sour cream, dill. 400 ml":"Rindfleisch, Schmand, Dill. 400 ml","Beetroot soup":"Rote-Bete-Suppe","Best value for short trips":"G\xFCnstig auf kurzen Strecken","Best value on longer rides, child seats available.":"G\xFCnstig auf langen Strecken, Kindersitze vorhanden.","Bike rental":"Fahrradverleih","Both sides":"Beide Seiten","Bouquets are tied after you order.":"Str\xE4u\xDFe binden wir nach der Bestellung.","Burgers and grill":"Burger und Grill","Butter croissant":"Buttercroissant","Calm handling, one dog at a time.":"Ruhiger Umgang, immer nur ein Hund.","Car wash":"Autow\xE4sche","Card included":"Mit Karte","Certified, with a written report.":"Zertifiziert, mit schriftlichem Protokoll.",Cheesecake:"K\xE4sekuchen","Cherry and apple. 300 ml":"Kirsche und Apfel. 300 ml","Cherry drink":"Kirschschorle","Chicken Caesar":"Caesar Salat mit H\xE4hnchen","Chicken fillet, herb butter. 350 g":"H\xE4hnchenfilet, Kr\xE4uterbutter. 350 g","Chicken Kyiv with mash":"Kiewer Kotelett mit P\xFCree","Child seats":"Mit Kindersitz","Children\u2019s haircut":"Kinderhaarschnitt",Cinema:"Kino","City bike, one day":"Stadtrad, ein Tag","City bikes, e-bikes and children\u2019s seats.":"Stadtr\xE4der, E-Bikes und Kindersitze.","Classic burger":"Classic Burger","Clay and firing included":"Ton und Brennen inklusive",Cleaning:"Reinigung","Cocoa with marshmallows":"Kakao mit Marshmallows","Coffee and cakes":"Kaffee und Kuchen","Comes to you when the car will not start.":"Kommt zu Ihnen, wenn das Auto nicht anspringt.","Crab, avocado, tobiko. 8 pieces, 240 g":"Krabbe, Avocado, Tobiko. 8 St\xFCck, 240 g",Documents:"Dokumente","Double espresso, 250 ml":"Doppelter Espresso, 250 ml","E-bike, one day":"E-Bike, ein Tag","Eel, avocado, unagi sauce. 8 pieces, 280 g":"Aal, Avocado, Unagi-So\xDFe. 8 St\xFCck, 280 g",Electrician:"Elektriker","Eleven roses":"Elf Rosen","Escape room":"Escape Room","Evening ticket":"Abendkarte","Exterior wash":"Au\xDFenw\xE4sche","Family recipes, vegetables from the Saturday market.":"Familienrezepte, Gem\xFCse vom Samstagsmarkt.","Fastest pickup in the centre.":"Am schnellsten in der Innenstadt.","First hour":"Erste Stunde","Fitting and balancing":"Montage und Wuchten","Fix a leak":"Leck abdichten","Flowers with delivery":"Blumen mit Lieferung","For people who have just moved in.":"F\xFCr alle, die neu im Ort sind.","Forty seats and a very old piano.":"Vierzig Pl\xE4tze und ein sehr altes Klavier.","Four cheeses":"Vier K\xE4se","Four tents at the edge of the forest.":"Vier Zelte am Waldrand.","Free-range eggs":"Freilandeier","French fries":"Pommes frites","Fresh milk":"Frische Milch","Fried onion and sour cream. 12 pieces":"R\xF6stzwiebeln und Schmand. 12 St\xFCck","Front brake pads":"Bremsbel\xE4ge vorne","Full grooming":"Komplettpflege","Full-service garage":"Meisterwerkstatt","Furniture assembly":"M\xF6belmontage","Grill skewers":"Grillspie\xDFe","Grilled chicken, parmesan. 260 g":"Gegrilltes H\xE4hnchen, Parmesan. 260 g",Groceries:"Lebensmittel","Guided walks":"Stadtf\xFChrungen",Haircut:"Haarschnitt","Haircuts for adults and children.":"Haarschnitte f\xFCr Erwachsene und Kinder.",Hairdresser:"Friseur","Hand wash with filtered water.":"Handw\xE4sche mit gefiltertem Wasser.",Handyman:"Handwerker","Handyman by the hour":"Handwerker auf Stunde","Hang a lamp":"Lampe aufh\xE4ngen","Helmet and lock":"Helm und Schloss","Home cooking":"Hausmannskost","Homemade lemonade":"Hausgemachte Limonade","Honey cake":"Honigkuchen","Horse riding":"Reiten",hour:"Std.","Inside and out":"Innen und au\xDFen","Jump start":"Starthilfe","Labour only, 30 minutes":"Nur Arbeit, 30 Minuten","Labour per axle, 1 hour":"Arbeit pro Achse, 1 Stunde","Labour; battery sold separately":"Arbeit; Batterie wird extra berechnet","Lane for an hour":"Bahn pro Stunde","Largest fleet":"Gr\xF6\xDFte Flotte","Lemon and mint. 400 ml":"Zitrone und Minze. 400 ml","Lift, inspection, list of work. 40 minutes":"Hebeb\xFChne, Pr\xFCfung, Arbeitsliste. 40 Minuten","Live music":"Livemusik","Mats are provided.":"Matten sind vorhanden.","Miso soup":"Misosuppe","Mobile car electrician":"Mobiler Kfz-Elektriker","Mozzarella, gorgonzola, parmesan, cheddar. 30 cm":"Mozzarella, Gorgonzola, Parmesan, Cheddar. 30 cm","Oil and filter change":"\xD6l- und Filterwechsel","One class":"Eine Stunde","One night":"Eine Nacht","One room":"Ein Zimmer","One room, 60 minutes":"Ein Raum, 60 Minuten","One screen, original versions on Tuesdays.":"Ein Saal, dienstags Originalfassungen.","One-hour ride":"Ausritt, 1 Stunde","Open from April to October.":"Ge\xF6ffnet von April bis Oktober.","Own tools":"Eigenes Werkzeug","Paddleboard, 1 hour":"SUP-Board, 1 Stunde","Paddleboards and boats":"SUP und Boote","Parcel up to 10 kg":"Paket bis 10 kg","Parcels and documents":"Pakete und Dokumente","Per 1 kg":"Pro 1 kg","Per item":"Pro M\xF6belst\xFCck","Per kilometre":"Pro Kilometer","Per point":"Pro Stelle","Per team":"Pro Team",person:"Person","Pet grooming":"Hundesalon","Picked up within the hour.":"Abholung innerhalb einer Stunde.","Pizza salami":"Pizza Salami",Plumber:"Klempner","Pork neck, pickled onion, flatbread. 250 g":"Schweinenacken, Zwiebel, Fladenbrot. 250 g","Potato dumplings":"Kartoffeltaschen","Potato pancakes":"Kartoffelpuffer",Potatoes:"Kartoffeln","Pottery workshop":"T\xF6pferwerkstatt","Puncture repair":"Reifen flicken","Punctures are fixed right away, without booking.":"Platte Reifen reparieren wir sofort, ohne Termin.","Quiet horses for beginners.":"Ruhige Pferde f\xFCr Anf\xE4nger.","Range about 80 km":"Reichweite etwa 80 km","Replace a tap":"Armatur tauschen","Rolled after you order, fresh rice every two hours.":"Gerollt nach der Bestellung, alle zwei Stunden frischer Reis.","Romaine, chicken, parmesan, croutons. 280 g":"R\xF6mersalat, H\xE4hnchen, Parmesan, Cro\xFBtons. 280 g","Rowing boat, 1 hour":"Ruderboot, 1 Stunde","Rye bread":"Roggenbrot","Salmon, cream cheese, cucumber. 8 pieces, 260 g":"Lachs, Frischk\xE4se, Gurke. 8 St\xFCck, 260 g","Seasonal bouquet":"Saisonstrau\xDF","Seat at a table":"Platz am Tisch","Set for two":"Set f\xFCr zwei","Shelves, doors, furniture: one visit, one list.":"Regale, T\xFCren, M\xF6bel: ein Besuch, eine Liste.","Six lanes and a small kitchen.":"Sechs Bahnen und eine kleine K\xFCche.","Small group":"Kleine Gruppe","Socket or switch":"Steckdose oder Schalter",Soup:"Suppe","Spicy salami, mozzarella. 30 cm":"Pikante Salami, Mozzarella. 30 cm","Still water":"Stilles Wasser","Sushi and rolls":"Sushi und Rolls","Suspension check":"Fahrwerk pr\xFCfen","The dough rests for 24 hours, the oven burns beech wood.":"Der Teig ruht 24 Stunden, der Ofen brennt mit Buchenholz.","The price is agreed before work starts.":"Der Preis steht vor Arbeitsbeginn fest.","The same person every time, if you like.":"Auf Wunsch kommt immer dieselbe Person.","Three hours, towel included":"Drei Stunden, Handtuch inklusive","Three rolls and nigiri, 24 pieces, 760 g":"Drei Rolls und Nigiri, 24 St\xFCck, 760 g","Thursday to Saturday":"Donnerstag bis Samstag",Ticket:"Eintritt","Tofu, seaweed, spring onion. 300 ml":"Tofu, Algen, Fr\xFChlingszwiebel. 300 ml","Tomatoes, mozzarella, basil. 30 cm":"Tomaten, Mozzarella, Basilikum. 30 cm","Tow outside town":"Abschleppen au\xDFerorts","Tow truck":"Abschleppdienst","Tow within town":"Abschleppen im Ort","Twelve thin layers":"Zw\xF6lf d\xFCnne Schichten","Two people, breakfast":"Zwei Personen, Fr\xFChst\xFCck","Two rooms for 2 to 6 people.":"Zwei R\xE4ume f\xFCr 2 bis 6 Personen.","Two-hour class":"Kurs, 2 Stunden","Two-hour walk":"Rundgang, 2 Stunden","Tyre change, 4 wheels":"Reifenwechsel, 4 R\xE4der","Tyre service":"Reifenservice","Up to 10 km":"Bis 10 km","Up to 25 m\xB2":"Bis 25 m\xB2","Up to 3 m":"Bis 3 m H\xF6he","Up to 3 people":"Bis 3 Personen","Up to 6 people":"Bis 6 Personen","Usually there within half an hour.":"Meist innerhalb einer halben Stunde da.","Vest and dry bag":"Weste und Packsack","Wash, cut, claws":"Waschen, Schneiden, Krallen","We bring our own booster":"Mit eigenem Starthilfeger\xE4t","We pick your groceries by hand and give them to the courier.":"Wir packen Ihren Einkauf von Hand und geben ihn dem Kurier.","We roast on Tuesdays and bake every morning from five.":"Wir r\xF6sten dienstags und backen jeden Morgen ab f\xFCnf.","We show you the worn part and agree the price first.":"Wir zeigen das verschlissene Teil und kl\xE4ren vorher den Preis.","While you wait":"Direkt zum Mitnehmen",Window:"Fenster","With a guide":"Mit Begleitung","With a sauce of your choice. 150 g":"Mit So\xDFe nach Wahl. 150 g","With berries":"Mit Beeren","With sour cream. 5 pieces":"Mit Schmand. 5 St\xFCck","Wood-fired, with a river plunge.":"Holzofen, mit Sprung in den Fluss.","Your cup is fired and ready in a week.":"Ihre Tasse ist in einer Woche gebrannt.","Your tap or ours":"Ihre Armatur oder unsere"};var re={de:"DE",en:"EN"},Zt={de:"de-DE",en:"en-IE"},qt={de:{...Ut,...jt}},Vn={de:{"Online now: ":"Jetzt online: ","Finished today (":"Heute abgeschlossen (","New order No. ":"Neue Bestellung Nr. ","New ride No. ":"Neue Fahrt Nr. ","New application: ":"Neue Bewerbung: ","Courier needed: ":"Kurier gesucht: ","Found: ":"Gefunden: ","Invalid field: ":"Ung\xFCltiges Feld: ","Check the number: ":"Pr\xFCfen Sie die Zahl: ","Table ":"Tisch ","Rating ":"Bewertung ","Due ":"Offen "}},_n=()=>navigator.languages.some(e=>e.startsWith("de"))?"de":"en",P=c.ls.get("lang","");Object.hasOwn(re,P)||(P=_n());var Yt=()=>{let e=Object.keys(re);P=e[(e.indexOf(P)+1)%e.length],c.ls.set("lang",P)},Jn=Object.fromEntries(Object.entries(Zt).map(([e,t])=>[e,new Intl.NumberFormat(t,{style:"currency",currency:"EUR"})])),Fe=e=>Jn[P].format(+e||0),Oe=e=>(+e||0).toLocaleString(Zt[P]),V=e=>{let t=qt[P];if(!t||!e)return e;let n=String(e).trim(),a=l=>Object.hasOwn(t,l);if(a(n))return String(e).replace(n,()=>t[n]);for(let[l,h]of Object.entries(Vn[P]))if(n.startsWith(l))return h+V(n.slice(l.length));let r=n.match(/^No\. (\d+)(: )?(.*)$/);if(r)return`Nr. ${r[1]}${r[2]||""}${V(r[3])}`;let o=n.match(/^([\s\S]*?)([.,:]+)$/);return o&&a(o[1])?String(e).replace(n,()=>t[o[1]]+o[2]):e},Vt=e=>{if(!qt[P])return;let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),n;for(;n=t.nextNode();){let a=V(n.data).replace(/(\d) min\b/g,"$1 Min");a!==n.data&&(n.data=a)}for(let a of e.querySelectorAll("[placeholder],[aria-label]"))for(let r of["placeholder","aria-label"]){let o=a.getAttribute(r),l=o&&V(o);l&&l!==o&&a.setAttribute(r,l)}};var De={after:null},i=e=>String(e??"").replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Qn={map:"M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14",cash:"M3 7h18v10H3zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 10v4M18 10v4",gear:"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100",bell:"M6 17h12l-1.500-2.500V10a4.500 4.500 0 0 0-9 0v4.500zM10 20h4",nav:"M20 4L4 11l7 2 2 7z",people:"M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19c.5-3.500 3-5 6-5s5.500 1.500 6 5M16 5.500a3 3 0 0 1 0 5.500M18 14.500c2 .6 3 2 3.300 4.500",star:"M12 4l2.500 5.200 5.500.8-4 4 1 5.700-5-2.700-5 2.700 1-5.700-4-4 5.500-.8z",home:"M4 11l8-7 8 7v9h-5v-6H9v6H4z",bag:"M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0",list:"M7 4h10v16l-2.5-2-2.5 2-2.5-2L7 20zM10 9h4M10 13h4",user:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1-4 4-6 8-6s7 2 8 6",back:"M15 5l-7 7 7 7",heart:"M12 20C5 15 3 12 3 8.500a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1C21 12 19 15 12 20z",phone:"M6 3h4l1.500 5L9 10c1 2.500 2.500 4 5 5l2-2.500 5 1.500v4c0 2-1 3-3 3C10 21 3 14 3 6c0-2 1-3 3-3z",find:"M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5",bolt:"M13 3L5 14h6l-1 7 8-11h-6z",x:"M6 6l12 12M18 6L6 18",check:"M5 12l5 5 9-10",snd:"M4 10v4h4l5 4V6L8 10zM16 9q3 3 0 6",swap:"M8 4v15M4 15l4 4 4-4M16 20V5M12 9l4-4 4 4",plus:"M12 5v14M5 12h14",pin:"M12 21c5-6 7-9 7-12a7 7 0 0 0-14 0c0 3 2 6 7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",table:"M3 9h18M6 9v10M18 9v10M9 5h6"},v=e=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${Qn[e]}"/></svg>`,b=e=>`<span class="num">${Fe(e)}</span>`,te=e=>String(e).padStart(2,"0"),ie=(e=new Date)=>`${e.getFullYear()}-${te(e.getMonth()+1)}-${te(e.getDate())}`,me=e=>{let t=new Date(e);return`${te(t.getHours())}:${te(t.getMinutes())}`},Re=e=>{let t=new Date(e);return`${te(t.getDate())}.${te(t.getMonth()+1)}, ${me(e)}`},_t=new Date(Date.now()+36e5*2),g={os:ce,inapp:Et,standalone:ue,sheet:null,q:"",group:"",tab:"",offline:!navigator.onLine},s={date:ie(_t),time:te(_t.getHours())+":00",guests:2,cls:"eco",pay:"cash",mode:"delivery",...c.ls.get("me",{})},$={},f={},W=(e,t="pic")=>d`
    <div class="${t}">
      ${c.photo(e.photo)?`<img src="${i(c.photo(e.photo))}" alt="" loading="lazy">`:Z(e.scene)}
    </div>
  `,Ke=e=>d`
    <div class="art">
      ${c.photo(e.photo)?`<img src="${i(c.photo(e.photo))}" alt="" loading="lazy">`:Ee(e)}
    </div>
  `,D=(e,t,n={})=>d`
    <label class="f">
      <span>${t}</span>
      <input id="f-${e}" data-f="${e}" value="${i(s[e])}" type="${n.type||"text"}" ${n.attr||""} placeholder="${i(n.ph||"")}">
    </label>
  `,ne=(e,t,n="")=>d`
    <label class="f">
      <span>${t}</span>
      <textarea id="f-${e}" data-f="${e}" placeholder="${i(n)}">${i(s[e])}</textarea>
    </label>
  `,ge=(e,t,n)=>d`
    <label class="f">
      <span>${t}</span>
      <select id="f-${e}" data-f="${e}">
        ${n.map(([a,r])=>`<option value="${i(a)}" ${String(s[e])===String(a)?"selected":""}>${i(r)}</option>`).join("")}
      </select>
    </label>
  `,fe=(e,t)=>d`
    <div class="seg">
      ${t.map(([n,a])=>d`
        <button type="button" class="${s[e]===n?"on":""}" aria-pressed="${s[e]===n}" data-a="set" data-v="${e}:${n}">${a}</button>
      `).join("")}
    </div>
  `,We=e=>e?`<a class="phone" href="tel:${i(String(e).replace(/[^+\d]/g,""))}">${i(e)}</a>`:"",be=e=>e.phone?We(e.phone):'<span class="mute">Phone number coming soon</span>',H=(e,t,n,a="")=>d`
    <div class="empty">
      <div class="pic">${Z(e)}</div>
      <h2>${t}</h2>
      <p class="mute">${n}</p>${a}
    </div>
  `;function nn(e,t){let n=[...e.childNodes],a=[...t.childNodes];a.forEach((r,o)=>{let l=n[o];if(!l)return e.append(r);if(l.nodeType!==r.nodeType||l.nodeName!==r.nodeName||l.nodeType===1&&l.dataset?.k!==r.dataset?.k)return l.replaceWith(r);if(l.nodeType!==1){l.data!==r.data&&(l.data=r.data);return}if(l.isEqualNode(r))return Jt(l);if(l.classList.contains("lmap")){r.dataset.m!==void 0&&(l.dataset.m=r.dataset.m);return}if(l.classList.contains("scene")){let h=l.classList.contains("off");l.classList.remove("off"),l.isEqualNode(r)?h&&l.classList.add("off"):l.replaceWith(r);return}for(let h of[...l.attributes])r.hasAttribute(h.name)||l.removeAttribute(h.name);for(let h of r.attributes)l.getAttribute(h.name)!==h.value&&l.setAttribute(h.name,h.value);nn(l,r),Jt(l)}),n.slice(a.length).forEach(r=>r.remove())}var Jt=e=>{let t=e.dataset?.f;t&&e!==document.activeElement&&e.value!==String(s[t]??"")&&(e.value=s[t]??"")},Xn=new IntersectionObserver(e=>e.forEach(t=>t.target.classList.toggle("off",!t.isIntersecting))),ea=c.ROLE==="admin"?"admin":"work",ve=()=>{let e="";try{e=decodeURIComponent(location.hash.slice(1))}catch{}return c.ROLE?ea:e||"client"},Qt="";function He(){let e=ve(),t=$[e]||e.startsWith("p-")&&$.partner||e.startsWith("o-")&&$.order||$.client,n=document.createElement("template"),a;try{a=t(e)}catch(o){console.error(o),a=H("plumb","The screen did not open","Refresh the page or go back to the main screen.",'<button class="btn" data-a="go" data-v="client">Main screen</button>')}n.innerHTML=a+(g.sheet?d`
        <div class="ovl" data-a="shut" data-k="ovl">
          <div class="sheet" tabindex="-1" role="dialog" aria-modal="true" data-k="sheet">${g.sheet()}</div>
        </div>
      `:""),Vt(n.content);let r=document.getElementById("app");nn(r,n.content),r.querySelectorAll(".scene").forEach(o=>Xn.observe(o)),Qt!==e&&(Qt=e,scrollTo(0,0)),De.after?.(),document.documentElement.lang=P}var Xt,M=()=>{cancelAnimationFrame(Xt),Xt=requestAnimationFrame(He)},_=e=>{if(c.ROLE){location.href=e==="client"?"./":"./#"+e;return}g.sheet=null,Xe(),g.snd=!1,ve()===e?M():location.hash=e};addEventListener("hashchange",()=>{g.sheet=null,g.q="",g.group="",g.tab="",Xe(),g.snd=!1,M()});var G=e=>{g.sheet=e,M(),setTimeout(()=>document.querySelector(".sheet")?.focus({preventScroll:!0}),60)},en,x=(e,t)=>{document.querySelector(".toast")?.remove();let n=document.createElement("div");n.className="toast"+(t?" err":""),n.setAttribute("role","status"),n.textContent=V(e),document.body.append(n),clearTimeout(en),en=setTimeout(()=>n.remove(),t?6e3:3800)},N=(e,t,n)=>{if(e)return;let a=Error(t);throw a.user=1,a.field=n,a},tt=!1;document.addEventListener("click",async e=>{let t=e.target.closest("[data-a]");if(!t||t.dataset.a==="shut"&&t.classList.contains("ovl")&&e.target!==t)return;Gt();let n=f[t.dataset.a];if(n&&(t.tagName!=="A"&&e.preventDefault(),!tt)){tt=!0;try{await n(t.dataset.v,t)}catch(a){a.user||console.error(a),x(a.user?a.message:"Something went wrong, please try again",!0),a.field&&document.getElementById("f-"+a.field)?.focus()}tt=!1,M()}});var tn=["name","phone","addr"];document.addEventListener("input",e=>{let t=e.target.dataset?.f;t&&(s[t]=e.target.value,tn.includes(t)&&c.ls.set("me",Object.fromEntries(tn.map(n=>[n,s[n]]))),(e.target.dataset.live!==void 0||e.target.tagName==="SELECT"||/date|time|number/.test(e.target.type))&&M())});document.addEventListener("change",async e=>{let t=e.target.dataset?.file;if(!(!t||!e.target.files[0])){try{x("Uploading the photo\u2026"),await f["file-"+t](await c.upload(e.target.files[0]),e.target),x("Photo saved")}catch(n){x(n.user?n.message:"The photo did not upload",!0)}M()}});document.addEventListener("keydown",e=>{e.key==="Escape"&&g.sheet&&(g.sheet=null,M()),(e.key==="Enter"||e.key===" ")&&e.target.matches?.("g[data-a]")&&(e.preventDefault(),e.target.dispatchEvent(new MouseEvent("click",{bubbles:!0})))});addEventListener("online",()=>{g.offline=!1,M()});addEventListener("offline",()=>{g.offline=!0,M()});Object.assign(f,{go:_,shut:()=>{g.sheet=null},set:e=>{let t=e.indexOf(":");s[e.slice(0,t)]=e.slice(t+1)},tab:e=>{g.tab=e,scrollTo(0,0)},group:e=>{g.group=g.group===e?"":e}});var nt=e=>`<span class="tag ${i(e.status)}">${U[e.status]||i(e.status)}</span>`,at=e=>{let t=E(e)&&e.status!=="done"?["new",e.status]:Pt[e.mode]||[],n=t.indexOf(e.status);return d`
    <ol class="steps">
      ${t.map((a,r)=>d`
        <li class="${r<n||e.status==="done"?"did":r===n?"now":""}">
          <span>${U[a]}</span>
          <span class="num sm">
            ${(o=>o?me(o.t):"")((e.log||[]).find(o=>o.s===a))}
          </span>
        </li>
      `).join("")}
    </ol>
  `},an=e=>e.mode==="ride"?d`
      <p>
        <b>${i(e.ride.from.text)||"Point on the map"}</b> → <b>${i(e.ride.to.text)||"Point on the map"}</b>, ${Oe(e.km)} km, <span>${(le[e.ride.cls]||[""])[0]}</span>
      </p>
    `:(e.items||[]).length?`<ul>${e.items.map(t=>`<li><span>${i(t.name)}</span> \xD7 ${+t.n}</li>`).join("")}</ul>`:"",rn=e=>d`
    <div class="ticket">
      <h4>MULTI</h4>
      <p style="text-align:center">${i(e.pname)}</p>
      <hr>
      <div>
        <span>Order</span>
        <b>No. ${i(e.num)}</b>
      </div>
      <div>
        <span>Time</span>
        <span>${Re(e.ts)}</span>
      </div>
      <div>
        <span>Method</span>
        <span>${Mt[e.mode]}</span>
      </div>
      ${e.table?`<div><span>Table</span><b>${i(e.table)}, ${i(e.time)}</b></div>`:""}
      <hr>
      ${e.mode==="ride"?an(e):(e.items||[]).map(t=>`<div><span>${i(t.name)} \xD7 ${+t.n}</span><span>${Fe(t.price*t.n)}</span></div>`).join("")}${e.mode==="delivery"?`<div><span>Delivery</span><span>${Fe(e.total-e.items.reduce((t,n)=>t+n.price*n.n,0))}</span></div>`:""}
      <hr>
      <div style="font-weight:700;font-size:18px">
        <span>Total</span>
        <span>${b(e.total)}</span>
      </div>
      ${e.total?`<div><span>Payment</span><span>${xe[e.pay]}</span></div>`:""}
      <span class="stamp" style="color:${e.paid||!e.total?"#0b7a4b":"#c4271b"}">
        ${e.total?e.paid?"Paid":"Not paid":"Reservation, no payment"}
      </span>
    </div>
  `,rt=e=>`<div class="prn"></div><div class="paper">${rn(e)}</div>`;var ta={lat:51.1634,lng:10.4477},st=()=>c.conf().center||ta,sn,ln=()=>sn||=new Promise((e,t)=>{let n=document.createElement("link");n.rel="stylesheet",n.href="vendor/leaflet.css",document.head.append(n);let a=document.createElement("script");a.src="vendor/leaflet.js",a.onload=e,a.onerror=()=>{sn=null,t()},document.head.append(a)}),on={a:'<b class="mk a"></b>',b:'<b class="mk b"></b>',me:'<b class="mk me"></b>',car:`<svg class="mk car" viewBox="-70 -72 150 88">${Ie("#ffcf1a",1)}</svg>`,bike:`<svg class="mk car" viewBox="-46 -78 100 92">${Ft()}</svg>`,home:'<b class="mk shop"></b>'},je=(e,t,n={})=>d`
    <div class="lmap ${n.cls||""}" data-k="map-${i(e)}" data-m="${i(JSON.stringify({pts:t.filter(a=>a&&a.lat),route:!!n.route}))}">
      <p>Loading the map…</p>
    </div>
  `,Ge={};async function na(e,t){let n=[e.lat,e.lng,t.lat,t.lng].map(a=>(+a).toFixed(4)).join();return Ge[n]||(Ge[n]=fetch(`https://router.project-osrm.org/route/v1/driving/${e.lng},${e.lat};${t.lng},${t.lat}?overview=full&geometries=geojson`).then(a=>a.json()).then(a=>a.routes[0].geometry.coordinates.map(r=>[r[1],r[0]])).catch(()=>(setTimeout(()=>delete Ge[n],6e4),null))),Ge[n]}var ot=new Set,cn=(e,t)=>{e.innerHTML="";let n=L.map(e,{zoomControl:!1,attributionControl:!0,zoomAnimation:!1,inertia:!1,...t});return n.attributionControl.setPrefix(!1),L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'\xA9 <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(n),ot.add(e),e._m=n,new ResizeObserver(()=>e.isConnected&&n._mapPane&&n.invalidateSize()).observe(e),n};async function aa(){for(let t of ot)t.isConnected||(t._m.stop().off().remove(),ot.delete(t));let e=[...document.querySelectorAll(".lmap[data-m]")];if(e.length){try{await ln()}catch{e.forEach(t=>t.innerHTML="<p>The map did not load. Check your internet connection.</p>");return}for(let t of e){if(!t.isConnected||t._was===t.dataset.m)continue;let n=!t._m,a=JSON.parse(t.dataset.m),r=t._m||cn(t,{dragging:!L.Browser.mobile,scrollWheelZoom:!1}),o=t._pts||{},l={};t._was=t.dataset.m,a.pts.forEach((p,I)=>{let B=p.i+(p.id||I);l[B]=o[B]||L.marker([p.lat,p.lng],{icon:L.divIcon({className:"",html:on[p.i]||on.b,iconSize:[40,40],iconAnchor:p.i==="b"||p.i==="a"?[20,36]:[20,20]}),interactive:!!p.t}).addTo(r),l[B].setLatLng([p.lat,p.lng]),p.t&&l[B].bindTooltip(String(p.t).replace(/[<>&]/g,""))});for(let p in o)l[p]||o[p].remove();t._pts=l;let h=a.pts.filter(p=>!["car","bike","me"].includes(p.i)).map(p=>p.lat+","+p.lng).join(";"),S=p=>r.fitBounds(L.latLngBounds(p).pad(.22),{maxZoom:16,animate:!1});if(n||t._sig!==h){t._sig=h,a.pts.length>1?S(a.pts.map(B=>[B.lat,B.lng])):r.setView(a.pts[0]?[a.pts[0].lat,a.pts[0].lng]:[st().lat,st().lng],a.pts[0]?15:c.conf().center?13:6),t._line?.remove();let p=a.pts.find(B=>B.i==="a"||B.i==="home"),I=a.pts.find(B=>B.i==="b");a.route&&p&&I&&(t._line=L.polyline([[p.lat,p.lng],[I.lat,I.lng]],{color:"#ff4a3d",weight:5,opacity:.8,dashArray:"2 10",lineCap:"round"}).addTo(r),na(p,I).then(B=>{B&&t.isConnected&&t._sig===h&&(t._line.setStyle({dashArray:null}).setLatLngs(B),S(B))}))}}}}var dt=()=>new Promise((e,t)=>navigator.geolocation?navigator.geolocation.getCurrentPosition(n=>e({lat:n.coords.latitude,lng:n.coords.longitude}),n=>t(Object.assign(Error(n.code===1?"Location access is blocked. Allow it in settings or search for the address.":"Could not find your location. Search for the address."),{user:1})),{enableHighAccuracy:!0,timeout:12e3,maximumAge:3e4}):t(Object.assign(Error("This browser cannot detect location"),{user:1}))),un=()=>P==="de"?"de,en":"en,de",hn=e=>[e.road||e.pedestrian||e.footway||e.neighbourhood||e.suburb,e.house_number].filter(Boolean).join(", "),we=async e=>{try{let t=await(await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${e.lat}&lon=${e.lng}&accept-language=${un()}`)).json();return hn(t.address||{})||(t.display_name||"").split(",").slice(0,2).join(",")}catch{return""}},ra=async(e,t)=>{let n=c.conf().center,a=n&&!t?`&viewbox=${n.lng-.4},${n.lat+.3},${n.lng+.4},${n.lat-.3}&bounded=1`:"&countrycodes=de,at,ch,lu,li";return(await(await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=6&accept-language=${un()}${a}&q=${encodeURIComponent(e)}`)).json()).map(o=>({lat:+o.lat,lng:+o.lon,text:t?o.display_name.split(",").slice(0,3).join(","):hn(o.address||{})||o.display_name.split(",").slice(0,2).join(","),sub:o.display_name}))},y;function Ue(e,t,n,a){y={title:e,done:n,city:a,at:t?.lat?{...t}:null,res:[]},s.pq="",G(()=>d`
        <h2>${e}</h2>
        <form class="row pf">
          <input id="f-pq" data-f="pq" value="${i(s.pq)}" placeholder="${a?"City name":"Street and building"}" aria-label="Address" autocomplete="off" enterkeyhint="search">
          <button class="btn small" type="submit" data-a="pfind">Find</button>
        </form>
        ${y.res.length?d`
          <div class="cmp">
            ${y.res.map((r,o)=>`<button data-a="pset" data-v="${o}"><b>${i(r.text)}</b><small>${i(r.sub)}</small></button>`).join("")}
          </div>
        `:y.none?'<p class="mute">Not found. Refine the address or move the map.</p>':""}
        <div class="lmap pick" data-k="pick"></div>
        <p class="ptxt">
          <b>
            ${y.at?.text?i(y.at.text):"Move the map under the pin"}
          </b>
        </p>
        <div class="row">
          ${a?"":`<button class="btn lite" data-a="pme">${v("pin")}<span>Where am I</span></button>`}
          <button class="btn hot grow" data-a="pok">Ready</button>
        </div>
      `),setTimeout(ia,120)}var dn;async function ia(){let e=document.querySelector(".lmap.pick");if(!e||e._m)return;try{await ln()}catch{return}if(!e.isConnected||e._m)return;let t=y.at||st(),n=cn(e,{});e.insertAdjacentHTML("beforeend",'<i class="aim"></i>'),n.setView([t.lat,t.lng],y.at?16:y.city||!c.conf().center?6:13),n.on("dragend zoomend",()=>{if(n._quiet){n._quiet=0;return}let a=n.getCenter(),r=y.at={lat:+a.lat.toFixed(6),lng:+a.lng.toFixed(6),text:""};clearTimeout(dn),y.city||(dn=setTimeout(async()=>{let o=await we(r);y.at===r&&(r.text=o||"Point on the map",M())},700))})}var it=e=>{y.at=e,y.res=[];let t=document.querySelector(".lmap.pick")?._m;t&&(t._quiet=1,t.setView([e.lat,e.lng],y.city?12:17,{animate:!1}),setTimeout(()=>t._quiet=0,300))};Object.assign(f,{pfind:async()=>{N(s.pq?.trim(),"Enter an address","pq"),document.activeElement?.blur();try{y.res=await ra(s.pq.trim(),y.city)}catch{N(0,"Address search is not responding. Move the map.")}y.none=!y.res.length,y.res.length===1&&it(y.res[0])},pset:e=>it(y.res[e]),pme:async()=>{let e=await dt();e.text=await we(e)||"My location",it(e)},pok:async()=>{N(y.at,"Choose a place on the map");let e=y.at;!e.text&&!y.city&&(e.text=await we(e)||"Point on the map"),g.sheet=null,await y.done({lat:e.lat,lng:e.lng,text:String(e.text||s.pq||"").slice(0,110)})}});De.after=aa;var se=null;addEventListener("beforeinstallprompt",e=>{e.preventDefault(),se=e,M()});var ke=()=>!!se;f.inst=async()=>{se&&(se.prompt(),await se.userChoice,se=null)};var $e=(e,t)=>t?d`
      <span class="stp">
        <button data-a="less" data-v="${i(e)}" aria-label="Less">−</button>
        <b class="num">${t}</b>
        <button data-a="more" data-v="${i(e)}" aria-label="More">+</button>
      </span>
    `:`<button class="btn small" data-a="more" data-v="${i(e)}">Add</button>`;$.partner=e=>{let t=c.partner(e.slice(2));if(!t||t.blocked||["courier","driver"].includes(t.kind))return A("client",d`
        <div class="wrap">
          ${H("quest","Partner not found","They may no longer work with the app.",'<button class="btn" data-a="go" data-v="client">Main screen</button>')}
        </div>
      `);if(t.kind==="taxi")return $.taxi();let n=["food","shop"].includes(t.kind),a=(t.items||[]).filter(h=>!h.hidden),r=[...new Set(a.map(h=>h.cat||""))],o=c.reviews(t.id),l=w.pid===t.id;return A("client",d`
      <div class="wrap">
        <div class="phero">
          <div class="pic">${W(t,"pic0")}${t.sound?d`
              <button class="snd" data-a="snd" data-v="${i(t.sound)}">${v("snd")}
                <span>
                  ${g.snd?"Turn sound off":t.sound==="fire"?"Listen to the fire":"Listen to the water"}
                </span>
              </button>
            `:""}
          </div>
          <div class="info">
            <button class="back" data-a="go" data-v="${pn(t.kind)}">${v("back")}
              <span>Back</span>
            </button>
            <h1>${i(t.name)}</h1>
            <p>
              <span>${i(t.tag)}</span>. ${Ze(t)}
            </p>
            <p>${i(t.about)}</p>
            ${t.addr||t.hours?`<p class="mute"><span>${i(t.addr)}</span>${t.addr&&t.hours?", ":""}<span>${i(t.hours)}</span></p>`:""}${n?d`
              <p class="mute">
                <span>Delivery</span> ${b(t.fee)}, <span>${i(t.eta)}</span>. ${+t.min?`<span>Order</span> <span>from</span> ${b(t.min)}`:""}${+t.freeFrom?` <span>Free from</span> ${b(t.freeFrom)}`:""}
              </p>
            `:""}
            <div class="row">${be(t)}</div>
            <div class="row">
              ${t.tables?d`
                <button class="btn" data-a="table" data-v="${i(t.id)}">${v("table")}
                  <span>Book a table</span>
                </button>
              `:""}
              <button class="btn lite" data-a="fav" data-v="${i(t.id)}">${v("heart")}
                <span>${C.has(t.id)?"In favourites":"Add to favourites"}</span>
              </button>
            </div>
          </div>
        </div>
        ${ye(t)?'<p class="warn" style="margin-top:18px">Closed now. You can view the menu and book a table in advance.</p>':""}${t.demo?'<p class="warn" style="margin-top:18px">This is an example business. You can try placing an order, but nobody will fulfil it.</p>':""}${t.closed?'<p class="box" style="margin-top:18px">Closed now. You can view the menu and order once it opens.</p>':""}
        ${t.get?d`
          <section class="sec">
            <h2 style="margin-bottom:14px">What you get</h2>
            <ul class="get">
              ${t.get.map(h=>`<li>${v("check")}<span>${i(h)}</span></li>`).join("")}
            </ul>
          </section>
        `:""}
        <section class="sec">
          <h2 style="margin-bottom:14px">${n?"Menu":"Services and prices"}</h2>${n&&a.some(h=>!h.photo)?'<p class="il mute">Some photos are examples; the dish may look different.</p>':""}
          ${a.length?`${r.length>1?d`
            <div class="chips catn">
              ${r.map((h,S)=>`<button class="chip" data-a="jump" data-v="cat${S}">${i(h)}</button>`).join("")}
            </div>
          `:""}${r.map((h,S)=>d`${h?`<h3 class="cath" id="cat${S}">${i(h)}</h3>`:""}
            <div class="menu">
              ${a.filter(p=>(p.cat||"")===h).map(p=>d`
                <div class="it ${n||p.photo?"":"no"}" data-k="${i(p.id)}">
                  ${n?d`
                    <button class="artb" data-a="dish" data-v="${i(t.id)}/${i(p.id)}" aria-label="${i(p.name)}">${Ke(p)}</button>
                  `:p.photo?Ke(p):""}
                  <div>
                    <h3>${i(p.name)}</h3>
                    <p>${i(p.desc)}</p>
                    <div class="row sp">
                      <span class="price">${b(p.price)}${p.unit?` <span class="sm mute">/ <span>${i(p.unit)}</span></span>`:""}
                      </span>
                      ${t.closed||ye(t)?"":n?$e(t.id+"/"+p.id,l&&w.n[p.id]||0):d`
                        <button class="btn small" data-a="book" data-v="${i(t.id)}/${i(p.id)}">${t.mode==="call"?"Call out":"Book"}</button>
                      `}
                    </div>
                  </div>
                </div>
              `).join("")}
            </div>
          `).join("")}`:'<p class="mute">The partner is still filling in the list.</p>'}
        </section>
        <section class="sec">
          <h2 style="margin-bottom:14px">Reviews</h2>
          ${o.length?d`
            <div class="list">
              ${o.slice(0,20).map(h=>d`
                <div class="box">
                  <b>${"\u2605".repeat(+h.stars||0)}</b>
                  <p>${i(h.text)||"No comment"}</p>
                  <p class="mute sm">${i(h.name)}</p>
                </div>
              `).join("")}
            </div>
          `:'<p class="mute">You can leave a review after a completed order.</p>'}
        </section>
      </div>
      ${n&&l&&Q()?`<button class="btn hot bar" data-a="go" data-v="cart"><span>Add to cart</span> ${b(ct())}</button>`:""}
    `)};var oe=()=>{let e=c.partner(w.pid);return e?(e.items||[]).filter(t=>w.n[t.id]&&!t.hidden).map(t=>({...t,n:w.n[t.id]})):[]},ct=()=>oe().reduce((e,t)=>e+t.price*t.n,0);Object.assign(f,{fav:e=>{C.has(e)?C.delete(e):C.add(e),c.ls.set("favs",[...C]),x(C.has(e)?"Added to favourites. The phone number is saved for offline use.":"Removed from favourites")},jump:e=>document.getElementById(e)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"}),snd:e=>{g.snd=Wt(e)},more:e=>{let[t,n]=e.split("/");if(w.pid!==t&&Q()){G(()=>d`
            <h2>Your cart has items from another place</h2>
            <p>One order comes from one place. Clear the cart and start again?</p>
            <button class="btn hot" data-a="swapc" data-v="${i(e)}">Start a new order</button>
            <button class="btn lite" data-a="shut">Leave as is</button>
          `);return}w.pid!==t&&(w.n={}),w.pid=t,w.n[n]=Math.min(30,(w.n[n]||0)+1),J()},less:e=>{let t=e.split("/")[1];--w.n[t]<=0&&delete w.n[t],J()},swapc:e=>(w.n={},w.pid="",g.sheet=null,f.more(e)),table:e=>{w.pid!==e&&(w.pid=e,w.n={},J()),s.mode="table",_("cart")},seat:e=>{s.table=e}});var w=c.ls.get("cart",{pid:"",n:{}}),C=new Set(c.ls.get("favs",[])),J=()=>c.ls.set("cart",w),Q=()=>oe().reduce((e,t)=>e+t.n,0),ye=e=>["food","shop"].includes(e.kind)&&!Nt(e.hours,It()),qe=()=>c.orders().filter(e=>c.mine(e)&&!E(e)),Se={food:{kinds:["food","shop"],t:"Food and groceries",d:"Delivery, pickup or a table",bg:"#ffd9d0",sc:"burger"},auto:{kinds:["auto"],t:"Cars",d:"Garage, tyres, wash, fuel, tow truck",bg:"#bfe0ff",sc:"lift"},leisure:{kinds:["fun"],t:"Leisure",d:"Cinema, bowling, water, sauna, classes and more",bg:"#a9e3ef",sc:"boat"},services:{kinds:["care"],t:"Services",d:"Flowers, parcels, beauty, pets",bg:"#ffd6de",sc:"flowers"},help:{kinds:["home"],t:"Home and repairs",d:"Plumber, electrician, handyman, cleaning",bg:"#ffd9a8",sc:"drill"}},pn=e=>Object.keys(Se).find(t=>Se[t].kinds.includes(e))||"taxi",R=e=>c.partners().filter(t=>e.includes(t.kind)&&!t.blocked).sort((t,n)=>!!n.top-!!t.top||!!t.demo-!!n.demo),Ze=e=>{let t=c.reviews(e.id);return t.length?d`
      <b>★ ${(t.reduce((n,a)=>n+ +a.stars,0)/t.length).toFixed(1)}</b> <span class="mute">(${t.length})</span>
    `:'<span class="mute">New</span>'},A=(e,t)=>{let n=[["client","home","City"],["orders","list","Orders"],["cart","bag","Cart"],["profile","user","Profile"]],a=r=>r==="cart"&&Q()?`<span class="dot">${Q()}</span>`:r==="orders"&&qe().length?`<span class="dot">${qe().length}</span>`:"";return d`
    <header class="top">
      <div class="wrap">
        <button class="logo" data-a="go" data-v="client">
          <svg class="mark" viewBox="0 0 40 40" aria-hidden="true">
            <rect width="40" height="40" rx="11" fill="#ffc81f"/>
            <path d="M9 29V12l11 10 11-10v17" fill="none" stroke="#14213a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
          </svg>
          <span>MULTI</span>
        </button>
        <nav class="nav">
          ${[...n,["taxi","","Taxi"]].map(([r,,o])=>d`
            <button class="${e===r?"on":""}" data-a="go" data-v="${r}">${o}${r==="cart"&&Q()?` (${Q()})`:""}</button>
          `).join("")}
        </nav>
        <span class="grow"></span>
        <button class="round" data-a="lang" aria-label="Change language">${re[P]}</button>
        <button class="round" data-a="go" data-v="light" aria-label="Saved offline">${v("bolt")}</button>
      </div>
    </header>
    ${g.offline&&ve()!=="light"?d`
      <div class="wrap">
        <button class="live" data-a="go" data-v="light">${v("bolt")}
          <span class="grow">
            <b>No internet</b>
            <br>Restaurant phone numbers are saved here</span>
        </button>
      </div>
    `:""}
    <main>${t}</main>
    <nav class="tabs" aria-label="Sections">
      ${n.map(([r,o,l])=>d`
        <button class="${e===r?"on":""}" data-a="go" data-v="${r}">${v(o)}
          <span>${l}</span>${a(r)}
        </button>
      `).join("")}
    </nav>
  `},ut=()=>g.inapp?"Open this link in Safari or Chrome: an icon cannot be added from a messenger.":g.os==="ios"?"On iPhone: tap Share, then Add to Home Screen, then Add.":g.os==="android"?"On Android: open the browser menu with three dots and choose Add to Home screen.":"On a computer: click the install icon in the address bar of Chrome or Edge. On a phone, open the same link.",mn=()=>g.standalone||c.ls.get("noinst",0)||g.os==="desktop"&&!ke()?"":d`
      <div class="inst">
        <img src="icons/client-192.png" width="60" height="60" alt="">
        <div class="grow">
          <b>MULTI on your home screen</b>
          <p class="sm">${ut()}</p>
        </div>
        ${ke()?'<button class="btn small" data-a="inst">Install</button>':""}
        <button class="round" data-a="noinst" aria-label="Hide">${v("x")}</button>
      </div>
    `;f.noinst=()=>c.ls.set("noinst",1);var gn=()=>{let e=R(["food"]).filter(t=>!t.closed).flatMap(t=>(t.items||[]).filter(n=>n.hit&&!n.hidden&&c.photo(n.photo)).map(n=>({p:t,i:n}))).slice(0,10);return e.length?d`
      <section class="sec">
        <h2 style="margin-bottom:14px">Tasty right now</h2>
        <div class="strip" tabindex="0">
          ${e.map(({p:t,i:n})=>d`
            <button class="hit" data-a="dish" data-v="${i(t.id)}/${i(n.id)}">
              <img src="${i(c.photo(n.photo))}" alt="" loading="lazy">
              <b>${i(n.name)}</b>
              <span class="row sp">
                <span class="sm mute">${i(t.name)}</span>
                <span class="price">${b(n.price)}</span>
              </span>
            </button>
          `).join("")}
        </div>
      </section>
    `:""};f.dish=e=>G(()=>{let[t,n]=e.split("/"),a=c.partner(t),r=a.items.find(o=>o.id===n);return d`
      <div class="pic dishp">
        ${c.photo(r.photo)?`<img src="${i(c.photo(r.photo))}" alt="">`:Ee(r)}
      </div>
      <h2>${i(r.name)}</h2>
      <p>${i(r.desc)}</p>
      <div class="row sp">
        <span class="price">${b(r.price)}</span>
        ${a.closed?"":$e(e,w.pid===t&&w.n[n]||0)}
      </div>
      ${w.pid===t&&Q()?'<button class="btn hot wide" data-a="go" data-v="cart">Add to cart</button>':""}
      <button class="btn lite" data-a="go" data-v="p-${i(t)}">Full menu</button>
    `});var sa=e=>{let t=(e.items||[]).filter(n=>!n.hidden).map(n=>+n.price);return t.length?`<span>from</span> ${b(Math.min(...t))}`:""};function Ye(e){return d`
    <article class="card" data-k="${i(e.id)}">
      <button class="open" data-a="go" data-v="p-${i(e.id)}" aria-label="${i(e.name)}"></button>
      <button class="heart ${C.has(e.id)?"on":""}" data-a="fav" data-v="${i(e.id)}" aria-pressed="${C.has(e.id)}" aria-label="Add to favourites">${v("heart")}</button>${W(e)}${e.demo?'<span class="lab">Example</span>':e.top?'<span class="lab ad">Ad</span>':""}
      <div class="in">
        <div class="row sp">
          <h3>${i(e.name)}</h3>
          <span class="sm">${Ze(e)}</span>
        </div>
        <p class="mute sm">${i(e.tag)}</p>
        <div class="row sp sm">
          <span>${e.eta?i(e.eta):i(e.hours)}</span>
          <b>${sa(e)}</b>
        </div>
        ${e.closed||ye(e)?'<span class="tag rejected">Closed now</span>':""}
      </div>
    </article>
  `}var oa=e=>()=>{let t=Se[e],n=R(t.kinds),a=[...new Set(n.map(o=>o.tag))],r=n.filter(o=>!g.group||(g.group==="fav"?C.has(o.id):o.tag===g.group)).sort((o,l)=>!!o.closed-!!l.closed||!!l.top-!!o.top||C.has(l.id)-C.has(o.id));return A("client",d`
      <div class="head" style="background:${t.bg}">
        <div class="wrap">
          <button class="back" data-a="go" data-v="client">${v("back")}
            <span>City</span>
          </button>
          <h1>${t.t}</h1>
          <p style="margin-top:6px">${t.d}</p>
        </div>
      </div>
      <div class="wrap">
        <div class="chips" style="margin-top:12px">
          ${e==="food"?'<button class="chip" data-a="go" data-v="compare">Compare prices</button>':""}
          <button class="chip ${g.group==="fav"?"on":""}" data-a="group" data-v="fav">Favourites</button>
          ${a.map(o=>`<button class="chip ${g.group===o?"on":""}" data-a="group" data-v="${i(o)}">${i(o)}</button>`).join("")}
        </div>
        ${r.length?`<div class="cards">${r.map(Ye).join("")}</div>`:H(t.sc,"Nothing here yet","Tap the heart on a card and the place will appear in favourites.",`<button class="btn" data-a="group" data-v="${i(g.group)}">Show all</button>`)}
      </div>
    `)};for(let e in Se)$[e]=oa(e);$.compare=()=>A("client",d`
      <div class="head" style="background:#ffcf1a">
        <div class="wrap">
          <button class="back" data-a="go" data-v="food">${v("back")}
            <span>Food and groceries</span>
          </button>
          <h1>Price comparison</h1>
          <p style="margin-top:6px">The same dishes in different restaurants. The lowest price is on top.</p>
        </div>
      </div>
      <div class="wrap">
        <div class="cards" style="margin-top:20px">
          ${ht().map(pt).join("")||'<p class="mute">The comparison appears when two restaurants add the same dish.</p>'}
        </div>
      </div>
    `);var ht=()=>{let e={};return R(["food","shop"]).forEach(t=>(t.items||[]).forEach(n=>{!n.hidden&&n.group&&!t.closed&&(e[n.group]??=[]).push({p:t,i:n})})),Object.entries(e).filter(([,t])=>new Set(t.map(n=>n.p.id)).size>1).map(([t,n])=>[t,n.sort((a,r)=>a.i.price-r.i.price)])},pt=([e,t])=>d`
    <div class="box">
      <h3>${i(e)}</h3>
      <div class="cmp">
        ${t.map((n,a)=>d`
          <button class="${a?"":"min"}" data-a="go" data-v="p-${i(n.p.id)}">
            <b>${i(n.p.name)}</b>
            <small>
              <span>Delivery</span> ${b(n.p.fee)}, <span>${i(n.p.eta)}</span>
            </small>
            <span class="price">${b(n.i.price)}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `,da=()=>{let e=s.q?.trim().toLowerCase();if(!e)return null;let t=n=>String(n||"").toLowerCase().includes(e);return c.partners().filter(n=>!n.blocked&&!["courier","driver"].includes(n.kind)).flatMap(n=>{let a=(n.items||[]).filter(r=>!r.hidden&&(t(r.name)||t(r.group)||t(r.desc)||t(globalThis.trs?.(r.name))));return a.length?a.map(r=>({p:n,i:r})):t(n.name)||t(n.tag)?[{p:n}]:[]}).sort((n,a)=>(n.i?.price||0)-(a.i?.price||0))};$.client=()=>{let e=da(),t=qe()[0],n=c.conf();return A("client",d`
      <section class="hero">
        <div class="wrap">
          <h1>${i(n.title)}</h1>
          <div class="find">${v("find")}
            <input id="f-q" data-f="q" data-live value="${i(s.q)}" placeholder="Pizza, taxi, plumber…" aria-label="Search" type="search">
          </div>
        </div>
        <div class="pic">${Kt(["city","market","boat","concert"])}</div>
      </section>
      <div class="wrap">
        ${e?d`
          <section class="sec">
            <h2>Found: ${e.length}</h2>
            <div class="cmp" style="margin-top:14px">
              ${e.slice(0,30).map(a=>d`
                <button data-a="go" data-v="${a.p.kind==="taxi"?"taxi":"p-"+i(a.p.id)}">
                  <b>${i(a.i?.name||a.p.name)}</b>
                  <small>${i(a.i?a.p.name:a.p.tag)}</small>${a.i?`<span class="price">${b(a.i.price)}</span>`:""}
                </button>
              `).join("")||'<p class="mute">Nothing found. Try another word.</p>'}
            </div>
          </section>
        `:d`${t?d`
            <button class="live" data-a="go" data-v="o-${i(t.id)}">
              <span class="pic">
                ${Z(t.kind==="taxi"?"taxi":c.partner(t.pid)?.scene||"taxi")}
              </span>
              <span class="grow">
                <b>${U[t.status]}</b>
                <br>
                <span class="sm">${i(t.pname)}, No. ${i(t.num)}</span>
              </span>${b(t.total)}
            </button>
          `:""}
          <div class="tiles">
            ${[["food","Food","delivery and tables","burger",1],["taxi","Taxi","price before you ride","taxi",1],["auto","Cars","repairs and help","lift"],["help","Home","handymen","drill"],["leisure","Leisure","everything in town","bowling"],["services","Services","flowers, parcels","flowers"],["light","Saved offline","phone numbers and simple food","volt",2]].map(([a,r,o,l,h])=>d`
              <button class="tile ${h?h>1?"big full":"big":""}" data-a="go" data-v="${a}">${Z(h>1?"night":l)}
                <span>${r}
                  <small>${o}</small>
                </span>
              </button>
            `).join("")}
          </div>${mn()}${gn()}
          <section class="sec">
            <div class="row sp">
              <h2>Restaurants</h2>
              <button class="btn lite small" data-a="go" data-v="food">All restaurants</button>
            </div>
            <div class="cards">${R(["food"]).slice(0,4).map(Ye).join("")}</div>
          </section>
          <section class="sec">
            <div class="row sp">
              <h2>Where is it cheaper</h2>
              <button class="btn lite small" data-a="go" data-v="compare">Compare all prices</button>
            </div>
            <div class="cards">${ht().slice(0,3).map(pt).join("")}</div>
          </section>
          <section class="sec">
            <h2>Where to go</h2>
            <div class="rail">
              ${R(["fun"]).map(a=>d`
                <button class="shot" data-a="go" data-v="p-${i(a.id)}">
                  ${W(a,"ph")}
                  <b>${i(a.tag)}</b>
                </button>
              `).join("")}
            </div>
          </section>
          <section class="sec">
            <div class="row sp">
              <h2>For the weekend</h2>
              <button class="btn lite small" data-a="go" data-v="leisure">All leisure</button>
            </div>
            <div class="cards">${R(["fun"]).slice(0,3).map(Ye).join("")}</div>
          </section>
        `}
      </div>
      <footer class="foot">
        <div class="wrap">
          <h3>Work with us</h3>
          <div class="g">
            ${[["restaurant","Restaurants and shops"],["courier","Couriers"],["driver","Taxi drivers"],["taxi","Taxi companies"],["partner","Services, handymen and leisure"],["admin","Administrator"]].map(([a,r])=>`<a href="${a}/">${r}</a>`).join("")}
          </div>
          <p class="sm" style="opacity:.8;margin-top:16px">
            ${n.demo?"Cards marked Example show how things will look. Nobody will fulfil orders placed there.":""}
          </p>
        </div>
      </footer>
    `)};var la=e=>{let t=c.busy(e.id,s.date,s.time);return t.includes(+s.table)&&(s.table=""),d`
    <svg class="hall" viewBox="0 0 400 236" role="group" aria-label="Floor plan">
      <rect x="8" y="8" width="384" height="220" rx="14" fill="none" stroke="#c98242" stroke-width="5"/>
      <rect x="150" y="4" width="100" height="10" fill="#8fd3f5"/>
      <rect x="26" y="206" width="70" height="26" rx="5" fill="#ff4a3d"/>
      <text x="61" y="224" style="font-size:11px">Sign in</text>
      ${Array.from({length:Math.min(8,e.tables)},(n,a)=>{let r=62+a%4*92,o=66+(a>3?98:0),l=a%4===3,h=t.includes(a+1),S=l?[[-26,-32],[2,-32],[-26,22],[2,22]]:[[-12,-34],[-12,24]];return d`
        <g class="${h?"busy":+s.table===a+1?"on":""}" ${h?"":`data-a="seat" data-v="${a+1}" tabindex="0" role="button"`} aria-label="Table ${a+1}">
          <rect x="${r-42}" y="${o-44}" width="84" height="88" fill="transparent"/>
          ${S.map(([p,I])=>`<rect class="ch" x="${r+p}" y="${o+I}" width="24" height="11" rx="4"/>`).join("")}${l?`<rect class="tb" x="${r-34}" y="${o-20}" width="68" height="41" rx="9"/>`:`<circle class="tb" cx="${r}" cy="${o}" r="23"/>`}
          <text x="${r}" y="${o+6}">${a+1}</text>
        </g>
      `}).join("")}
    </svg>
    <p class="sm mute">Grey tables are taken at this time. Tables 4 and 8 seat four, the rest seat two.</p>
  `},Te=()=>d`
    <div class="stack-v" style="gap:8px">
      <b>Payment</b>
      ${Object.entries(xe).map(([e,t])=>d`
        <button class="opt ${s.pay===e?"on":""}" data-a="set" data-v="pay:${e}">
          <span class="rd"></span>
          <span>${t}</span>
        </button>
      `).join("")}
    </div>
  `,Ae=e=>d`
    <div class="stack-v" style="gap:8px">
      <b>${e}</b>
      <button class="opt" data-a="where">
        <span class="pinc">${v("pin")}</span>
        <span class="grow">
          ${s.pt?`<b>${i(s.pt.text)}</b><br><span class="sm mute">Tap to change</span>`:"<b>Choose on the map</b>"}
        </span>
      </button>
      ${D("addr","Street, building, entrance, flat",{attr:'autocomplete="street-address"'})}
    </div>
  `;s.pt=c.ls.get("pt",null);f.where=()=>Ue("Your address",s.pt,e=>{s.pt=e,c.ls.set("pt",e),(!s.addr?.trim()||s.addr===s._auto)&&(s.addr=s._auto=e.text)});var ae=()=>d`
    <div class="two one">${D("name","Your name",{attr:'autocomplete="name"'})}${D("phone","Phone",{type:"tel",attr:'autocomplete="tel" inputmode="tel"',ph:"+49"})}
    </div>
  `;$.cart=()=>{let e=c.partner(w.pid),t=oe();if(!e||!t.length&&s.mode!=="table")return A("cart",d`
        <div class="wrap">
          ${H("shop","Your cart is empty","Add dishes or groceries and they will appear here.",'<button class="btn" data-a="go" data-v="food">Choose food</button>')}
        </div>
      `);!e.tables&&s.mode==="table"&&(s.mode="delivery");let n=ct(),a=s.mode==="delivery"?zt(e,n):0,r=s.mode==="delivery"&&n<e.min;return A("cart",d`
      <div class="wrap">
        <div class="cols">
          <div class="stack-v">
            <button class="back" data-a="go" data-v="p-${i(e.id)}">${v("back")}
              <span>${i(e.name)}</span>
            </button>
            <h1>${s.mode==="table"?"Table":"Your order"}</h1>
            ${fe("mode",[["delivery","Delivery"],["pickup","Pickup"],...e.tables?[["table","In the hall"]]:[]])}
            ${s.mode==="table"?d`
              <div class="two">
                ${D("date","Day",{type:"date",attr:`min="${ie()}"`})}${D("time","Time",{type:"time",attr:'step="1800"'})}
              </div>
              ${ge("guests","Guests",[1,2,3,4].map(o=>[o,o]))}${la(e)}
            `:""}
            <div class="box">
              ${t.length?t.map(o=>d`
                <div class="line" data-k="${i(o.id)}">
                  <div>
                    <b>${i(o.name)}</b>
                    <br>
                    <span class="mute">${b(o.price*o.n)}</span>
                  </div>${$e(e.id+"/"+o.id,o.n)}
                </div>
              `).join(""):"<p>You can order food now and it will be served when you arrive.</p>"}${s.mode==="table"?`<button class="btn lite" data-a="go" data-v="p-${i(e.id)}">Add dishes to the table</button>`:""}
            </div>
          </div>
          <div class="box stick">${ae()}${s.mode==="delivery"?Ae("Deliver to"):""}${ne("note","Comment","For example, call 5 minutes before")}${n+a?Te():""}
            <div class="line">
              <span>Dishes</span>${b(n)}
            </div>
            ${a?`<div class="line"><span>Delivery</span>${b(a)}</div>`:""}
            <div class="line">
              <b>Total</b>
              <b class="price">${b(n+a)}</b>
            </div>
            ${r?`<p class="bad"><span>Missing to reach the minimum order</span> ${b(e.min-n)}</p>`:""}
            <button class="btn hot wide" data-a="order" ${r?"disabled":""}>${s.mode==="table"?"Book":"Order"}</button>
          </div>
        </div>
      </div>
    `)};var Be=()=>(N(s.name?.trim(),"Tell us your name","name"),N(String(s.phone||"").replace(/\D/g,"").length>=9,"Check the phone number","phone"),{name:s.name.trim().slice(0,60),phone:s.phone.trim().slice(0,24),pay:s.pay,note:(s.note||"").slice(0,300)}),mt=()=>N(new Date(`${s.date}T${s.time}`)>Date.now()-6e5,"This time has already passed, choose another","time"),Pe=e=>{s.note="",_("o-"+e),x("Order sent. Waiting for confirmation.")};f.order=async()=>{let e={pid:w.pid,mode:s.mode,items:oe().map(({id:n,name:a,price:r,n:o})=>({id:n,name:a,price:r,n:o})),...Be()};s.mode==="delivery"&&(N(s.addr?.trim(),"Enter the street and building","addr"),Object.assign(e,{to:s.pt,addr:s.addr.trim().slice(0,120)})),s.mode==="table"&&(mt(),N(s.table,"Choose a table on the floor plan"),Object.assign(e,{date:s.date,time:s.time,guests:+s.guests,table:+s.table}));let t=await c.create(e);w.n={},w.pid="",s.table="",s.mode="delivery",J(),Pe(t)};var ca=(e,t)=>()=>{let n=(c.partner(e.id)?.items||[]).find(a=>a.id===t.id)||t;return d`${W(e)}
    <h2>${i(n.name)}</h2>
    <p class="mute">${i(e.name)}. ${i(n.desc)}</p>
    ${n.unit?ge("qty","Quantity",(["l","km"].includes(n.unit)?[5,10,20,30,40,50,60]:[1,2,3,4,5,6,8,10,12,15,20]).map(a=>[a,a+" "+n.unit])):""}
    <div class="two">
      ${D("date","Day",{type:"date",attr:`min="${ie()}"`})}${D("time","Time",{type:"time"})}
    </div>${e.mode==="call"?Ae("Where should we come"):""}${ae()}${ne("note","Comment",e.kind==="auto"?"Car make and what happened":"Anything we should know")}${Te()}
    <div class="line">
      <b>Total</b>
      <b class="price">${b(n.price*(n.unit&&+s.qty||1))}</b>
    </div>
    <button class="btn hot wide" data-a="visit" data-v="${i(e.id)}/${i(t.id)}">Send request</button>
    <button class="btn lite" data-a="shut">Close</button>
  `};f.book=e=>{let[t,n]=e.split("/"),a=c.partner(t),r=a.items.find(o=>o.id===n);s.qty=["l","km"].includes(r.unit)?20:1,G(ca(a,r))};f.visit=async e=>{let[t,n]=e.split("/"),a=c.partner(t),r=a.items.find(l=>l.id===n),o={pid:t,mode:a.mode||"visit",items:[{id:n,name:r.name,price:r.price,n:r.unit&&+s.qty||1}],...Be(),date:s.date,time:s.time};mt(),o.mode==="call"&&(N(s.addr?.trim(),"Enter the address","addr"),o.to=s.pt,o.addr=s.addr.trim().slice(0,120)),Pe(await c.create(o))};$.taxi=()=>{let e=s.A,t=s.B,n=e&&t?Ct(e,t):0,a=R(["taxi"]).filter(l=>!l.closed).map(l=>({p:l,v:n?xt(l,n,s.cls):0})).sort((l,h)=>l.v-h.v);a.some(l=>l.p.id===s.co)||(s.co=a[0]?.p.id);let r=a.find(l=>l.p.id===s.co),o=(l,h,S,p)=>d`
        <button class="opt way" data-a="way" data-v="${l}">
          <b class="mk ${h}"></b>
          <span class="grow">
            <span class="sm mute">${S}</span>
            <br>
            <b>${p?i(p.text):"Choose on the map"}</b>
          </span>
        </button>
      `;return A("taxi",d`
      <div class="wrap">
        <div class="cols">
          <div class="stack-v">
            <div class="row sp">
              <h1>Taxi</h1>${e&&t?`<b>${Oe(n)} km</b>`:""}
            </div>
            ${je("taxi",[e&&{...e,i:"a"},t&&{...t,i:"b"}],{route:1})}
            <div class="stack-v" style="gap:8px">${o("A","a","From",e)}${o("B","b","To",t)}
              <div class="row">
                <button class="btn lite small" data-a="here">${v("pin")}
                  <span>I am here</span>
                </button>
                ${e&&t?`<button class="btn lite small" data-a="flip">${v("swap")}<span>Swap</span></button>`:""}
              </div>
            </div>
          </div>
          <div class="box stick">
            ${fe("cls",Object.entries(le).map(([l,h])=>[l,h[0]]))}
            <div class="stack-v" style="gap:8px">
              ${a.map(({p:l,v:h})=>d`
                <button class="opt ${s.co===l.id?"on":""}" data-a="set" data-v="co:${i(l.id)}">
                  <svg viewBox="-66 -70 142 84" width="64" aria-hidden="true">
                    ${Ie(/^#[0-9a-f]{6}$/i.test(l.color)?l.color:"#ffcf1a",1)}
                  </svg>
                  <span class="grow">
                    <b>${i(l.name)}</b>${l.demo?' <span class="tag">Example</span>':""}
                    <br>
                    <span class="sm mute">
                      <span>arrives in</span> ${+l.wait} <span>min</span>
                    </span>
                  </span>
                  <span class="price">${h?b(h):""}</span>
                </button>
              `).join("")||"<p>No taxi companies available right now.</p>"}
            </div>
            ${D("entr","Comment for the driver",{ph:"Entrance, child, luggage"})}${ae()}${Te()}
            <button class="btn hot wide" data-a="ride" ${n&&r?"":"disabled"}>
              ${n?`<span>Order for</span> ${b(r?.v)}`:"Choose where from and where to"}
            </button>
          </div>
        </div>
      </div>
    `)};f.way=e=>Ue(e==="A"?"Where from":"Where to",s[e]||(e==="B"?s.A:null),t=>{s[e]=t});f.here=async()=>{let e=await dt();e.text=await we(e)||"My location",s.A=e};f.flip=()=>{[s.A,s.B]=[s.B,s.A]};f.ride=async()=>{let e=await c.create({pid:s.co,mode:"ride",ride:{from:s.A,to:s.B,cls:s.cls},items:[],...Be(),note:(s.entr||"").slice(0,200)});s.entr="",s.B=null,Pe(e)};$.orders=()=>{let e=c.orders().filter(c.mine);return A("orders",d`
      <div class="wrap">
        <section class="sec">
          <h1 style="margin-bottom:18px">My orders</h1>
          ${e.length?d`
            <div class="list">
              ${e.map(t=>d`
                <button class="ord" style="text-align:left" data-a="go" data-v="o-${i(t.id)}">
                  <span class="row sp">
                    <b>${i(t.pname)}</b>${nt(t)}
                  </span>
                  <span class="row sp mute sm">
                    <span>No. ${i(t.num)}, ${Re(t.ts)}</span>
                    <b>${b(t.total)}</b>
                  </span>
                </button>
              `).join("")}
            </div>
          `:H("taxi","No orders yet","You will see where your courier is and when your taxi arrives.",'<button class="btn" data-a="go" data-v="client">Choose a service</button>')}
        </section>
      </div>
    `)};$.order=e=>{let t=c.orders().find(S=>S.id===e.slice(2)&&c.mine(S));if(!t)return A("orders",d`
        <div class="wrap">
          ${H("quest","Order not found","It is visible only on the device it was placed from.",'<button class="btn" data-a="go" data-v="orders">My orders</button>')}
        </div>
      `);let n=c.partner(t.pid)||{},a=t.mode==="ride"||t.mode==="delivery",r=t.courier&&c.partner(t.courier),o=!E(t)&&t.courier&&c.D.pos[t.courier],l=o&&Date.now()-o.t<3e5,h=t.eta&&!E(t)?Math.max(1,Math.round((t.eta-Date.now())/6e4)):0;return A("orders",d`
      <div class="wrap">
        <div class="cols">
          <div class="stack-v">
            <button class="back" data-a="go" data-v="orders">${v("back")}
              <span>My orders</span>
            </button>
            <h1>${U[t.status]}</h1>
            <p class="mute">
              <span>${i(t.pname)}</span>, <span>order</span> No. ${i(t.num)}
            </p>
            ${t.demo?'<p class="warn">Test order: this business is only an example.</p>':""}${h&&["cooking","accepted"].includes(t.status)?`<p class="eta"><span>Ready in about</span> <b>${h} <span>min</span></b></p>`:""}${a?je(t.id,[...t.mode==="ride"?[{...t.ride.from,i:"a"},{...t.ride.to,i:"b"}]:[t.from&&{...t.from,i:"home"},t.to&&{...t.to,i:"b"}],l&&{lat:o.lat,lng:o.lng,i:t.mode==="ride"?"car":"bike"}],{route:1})+(l?d`
              <p class="sm mute">
                <span>${t.mode==="ride"?"Car":"Courier"} on the map, updated at</span> ${me(o.t)}
              </p>
            `:""):`<div style="height:240px;border-radius:22px;overflow:hidden">${W(n,"")}</div>`}
            <div class="box">${at(t)}</div>
          </div>
          <div class="stack-v">
            ${t.status==="done"?t.review?`<div class="box"><h3>Thank you for your review</h3><p>${"\u2605".repeat(+t.review.stars)} ${i(t.review.text)}</p></div>`:d`
              <div class="box">
                <h3>How did it go?</h3>
                <div class="stars">
                  ${[1,2,3,4,5].map(S=>d`
                    <button class="${(s.stars||0)>=S?"on":""}" data-a="star" data-v="${S}" aria-label="Rating ${S}">★</button>
                  `).join("")}
                </div>${ne("rev","Review","What you liked, what to improve")}
                <button class="btn" data-a="review" data-v="${i(t.id)}">Leave a review</button>
              </div>
            `:""}
            <div class="box">
              ${r?d`
                <div class="line">
                  <span>${t.mode==="ride"?"Driver":"Courier"}</span>
                  <b>${i(r.name)}</b>
                </div>
                ${r.car?`<div class="line"><span>${i(r.color)} ${i(r.car)}</span><b class="plate">${i(r.plate)}</b></div>`:""}
              `:""}
              <div class="row sp">
                <span>Phone</span>
                ${We(r?.phone||n.phone)||'<span class="mute">Phone number coming soon</span>'}
              </div>
              ${!E(t)&&!c.pushIs()?`<button class="btn lite" data-a="push">${v("bell")}<span>Notify me about the order</span></button>`:""}${t.date?d`
                <div class="line">
                  <span>When</span>
                  <b>${i(t.date.split("-").reverse().join("."))}, ${i(t.time)}</b>
                </div>
              `:""}${t.table?`<div class="line"><span>Table</span><b>${+t.table}, <span>guests</span> ${+t.guests}</b></div>`:""}${t.pay==="transfer"&&!t.paid&&!E(t)?d`
                <p>
                  ${n.pay?`<span>Transfer details:</span> <b>${i(n.pay)}</b>`:"The partner will share transfer details after confirming."}
                </p>
              `:""}${t.status==="new"||t.mode==="ride"&&t.status==="accepted"?`<button class="btn lite" data-a="cancel" data-v="${i(t.id)}">Cancel order</button>`:""}${E(t)&&(t.items||[]).length&&["food","shop"].includes(t.kind)?`<button class="btn" data-a="again" data-v="${i(t.id)}">Order again</button>`:""}
            </div>
            <div>${rt(t)}</div>
          </div>
        </div>
      </div>
    `)};f.push=async()=>{await c.pushOn(),x("Done, we will notify you even when the app is closed")};f.star=e=>{s.stars=+e};f.review=async e=>{N(s.stars,"Give a rating from 1 to 5"),await c.write("orders",e,{review:{stars:s.stars,text:(s.rev||"").slice(0,500)}}),s.stars=0,s.rev="",x("Review published")};f.cancel=async e=>{await c.write("orders",e,{status:"cancelled"}),x("Order cancelled")};f.again=e=>{let t=c.orders().find(n=>n.id===e);w.pid=t.pid,w.n=Object.fromEntries(t.items.map(n=>[n.id,n.n])),J(),_("cart")};$.light=()=>{let e=R(["food","shop"]).filter(a=>!a.demo||c.conf().demo).filter(a=>(a.light||[]).length||a.phone),t=e.filter(a=>C.has(a.id)),n=t.length?t:e;return A("light",d`
      <div class="offl">
        <section class="hero dark">
          <div class="wrap">
            <h1>No signal? Still open</h1>
            <p style="max-width:34em;margin-top:8px">Phone numbers and a simple menu are saved on your phone. Call and they will take your order.</p>
          </div>
          <div class="pic">${Z("night")}</div>
        </section>
        <div class="wrap" style="padding-bottom:40px">
          <p style="padding:18px 0">
            ${t.length?"Showing your favourite places.":"Mark your places with a heart and only they will stay here."}
          </p>
          <div class="cards">
            ${n.map(a=>d`
              <div class="box" data-k="${i(a.id)}">
                <div>
                  <h3>${i(a.name)}</h3>
                  <p class="mute sm">${i(a.about)}</p>
                </div>${be(a)}${a.phone?d`
                  <a class="btn hot" href="tel:${i(a.phone.replace(/[^+\d]/g,""))}">${v("phone")}
                    <span>Call and order</span>
                  </a>
                `:""}
                <div class="stack-v" style="gap:10px">
                  ${(a.light||[]).map(([r,o])=>`<div class="line"><span>${i(r)}</span><b>${b(o)}</b></div>`).join("")}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `)};$.profile=()=>A("profile",d`
      <div class="wrap">
        <div class="cols">
          <div class="stack-v">
            <h1>Profile</h1>
            <div class="box">${ae()}${Ae("My address")}
              <p class="sm mute">Saved on this phone and filled into your orders. No registration needed.</p>
              <a class="more" href="privacy/">How we store data</a>
            </div>
          </div>
          <div class="stack-v">
            ${g.standalone?"":d`
              <div class="box">
                <h3>Add to home screen</h3>
                ${ke()?'<button class="btn hot" data-a="inst">Install</button>':`<p class="mute">${ut()}</p>`}
              </div>
            `}
            <div class="box">
              <h3>Favourites</h3>
              ${[...C].map(c.partner).filter(Boolean).map(e=>d`
                <button class="opt" data-a="go" data-v="p-${i(e.id)}">
                  <span class="grow">
                    <b>${i(e.name)}</b>
                    <br>
                    <span class="sm mute">${i(e.tag)}</span>
                  </span>
                </button>
              `).join("")||'<p class="mute">Tap the heart on a card to save the place and its phone number.</p>'}
            </div>
            <div class="box">
              <h3>Your data</h3>
              <p class="sm mute">Removes your name, phone and address from this phone and from finished orders on the server.</p>
              <button class="btn lite" data-a="forget">Delete my data</button>
            </div>
            <button class="btn lite" data-a="lang">
              <span>Language</span>: ${re[P]}
            </button>
          </div>
        </div>
      </div>
    `);f.lang=Yt;f.forget=()=>G(()=>d`
      <h2>Delete my data?</h2>
      <p>Orders in progress stay until they are finished.</p>
      <button class="btn hot" data-a="forget2">Yes, delete</button>
      <button class="btn lite" data-a="shut">No</button>
    `);f.forget2=async()=>{await c.post("forget",{}),["me","favs","cart"].forEach(e=>c.ls.remove(e)),Object.assign(s,{name:"",phone:"",addr:"",to:null}),C.clear(),g.sheet=null,x("Your data is deleted")};var gt={};c.ROLE||c.on(()=>{c.orders().filter(c.mine).forEach(e=>{if(gt[e.id]&&gt[e.id]!==e.status&&!["new","cancelled"].includes(e.status)){let t=`No. ${e.num}: ${V(U[e.status])}`;x(t),Ht()}gt[e.id]=e.status}),M()});var fn=()=>{c.ready.then(M),He(),"serviceWorker"in navigator&&navigator.serviceWorker.register("sw.js"),["localhost","127.0.0.1"].includes(location.hostname)&&Object.assign(globalThis,{Store:c,UI:q})};fn();})();
