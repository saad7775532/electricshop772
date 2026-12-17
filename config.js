// EDIT YOUR SHOP HERE
const SHOP={name:"Electrical Shop",logo:"⚡",tagline:"Power every room with confidence.",phone:"03557775532",wa:"923557775532",
address:"Add your shop address, Gilgit",hours:"Mon–Sat, 9:00 AM – 8:00 PM",mapQuery:"Gilgit, Pakistan",
supabaseUrl:"",supabaseKey:""}; // anon/public key only
const CATS=["Wires","Cables","Switches","Sockets","Fans","Lights","LED Bulbs","Breakers","MCBs","Distribution Boards","Electrical Tools","Accessories"];
const ICONS=["➰","🔌","🎚️","🔲","🌀","🏮","💡","🛑","⚡","🗄️","🛠️","🔩"];
// Sample data, used until Supabase is connected. Prices are placeholders.
const SEED=[["Copper Wire 3/29, 90m",0,6500],["4-Core Power Cable, per m",1,850],["1-Gang Modular Switch",2,250],["3-Pin Universal Socket",3,400],["Ceiling Fan 56 inch",4,7500],["LED Panel Light 18W",5,1200],["LED Bulb 20W",6,450],["Changeover Breaker 63A",7,3200],["MCB 32A Single Pole",8,650],["8-Way Distribution Board",9,2800],["Digital Multimeter",10,1800],["PVC Insulation Tape",11,80]]
.map(([name,c,price],i)=>({code:"ELEC-"+String(i+1).padStart(3,"0"),name,category:CATS[c],price,stock:25,description:name+" for home and commercial installations.",specs:"Confirm rating and brand before ordering",image:"",featured:i>3&&i<8,is_new:i>7,bestseller:i<4}));
