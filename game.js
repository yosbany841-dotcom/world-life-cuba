/* WORLD LIFE: CUBA — versión jugable inicial. Todo se guarda en localStorage. */
const provinces = [
 {id:"pinar",name:"Pinar del Río",city:"Pinar del Río",desc:"Tabaco, agricultura y naturaleza.",fare:900,places:["Parque de la Independencia","Casa de la Cultura","Hospital Abel Santamaría","Mercado agropecuario","Fábrica de tabaco"],products:["tabaco","café","viandas"]},
 {id:"habana",name:"La Habana",city:"La Habana",desc:"Comercio, turismo, servicios e industria.",fare:1600,places:["Parque Central","Malecón habanero","Capitolio","Hospital Calixto García","Plaza de la Revolución","Mercado de Cuatro Caminos"],products:["alimentos procesados","medicamentos","servicios"]},
 {id:"matanzas",name:"Matanzas",city:"Matanzas",desc:"Turismo, agricultura, pesca y petróleo.",fare:1200,places:["Parque de la Libertad","Plaza de la Vigía","Cuevas de Bellamar","Hospital Faustino Pérez","Mercado municipal"],products:["azúcar","pescado","frutas"]},
 {id:"cienfuegos",name:"Cienfuegos",city:"Cienfuegos",desc:"Industria, agricultura, pesca y turismo.",fare:1300,places:["Parque José Martí","Punta Gorda","Teatro Tomás Terry","Hospital Gustavo Aldereguía","Mercado municipal","Zona industrial"],products:["cemento","azúcar","pescado"]},
 {id:"villaclara",name:"Villa Clara",city:"Santa Clara",desc:"Agricultura, ganadería, industria y turismo.",fare:1500,places:["Parque Vidal","Monumento al Tren Blindado","Hospital Arnaldo Milián","Mercado agropecuario","Zona industrial"],products:["leche","azúcar","tabaco"]},
 {id:"ciego",name:"Ciego de Ávila",city:"Ciego de Ávila",desc:"Agricultura, ganadería y turismo de cayos.",fare:1700,places:["Parque Martí","Boulevard","Hospital Antonio Luaces","Mercado agropecuario","Terminal de ómnibus"],products:["piña","cítricos","carne"]},
 {id:"artemisa",name:"Artemisa",city:"Artemisa",desc:"Agricultura, industria y desarrollo portuario.",fare:1000,places:["Parque Libertad","Hospital Ciro Redondo","Terminal de ómnibus","Zona industrial de Mariel","Mercado municipal"],products:["viandas","cítricos","industria"]},
 {id:"mayabeque",name:"Mayabeque",city:"San José de las Lajas",desc:"Agricultura, ganadería e industria.",fare:1100,places:["Parque de San José","Universidad Agraria","Hospital Leopoldito Martínez","Mercado agropecuario","Zona industrial"],products:["leche","vegetales","carne"]},
 {id:"sspiritus",name:"Sancti Spíritus",city:"Sancti Spíritus",desc:"Agricultura, ganadería y turismo patrimonial.",fare:1900,places:["Parque Serafín Sánchez","Puente Yayabo","Hospital Camilo Cienfuegos","Terminal de ómnibus","Mercado agropecuario"],products:["arroz","tabaco","leche"]},
 {id:"camaguey",name:"Camagüey",city:"Camagüey",desc:"Ganadería, agricultura e industria.",fare:2300,places:["Parque Agramonte","Casino Campestre","Hospital Manuel Ascunce","Terminal de ómnibus","Zona industrial"],products:["carne","leche","arroz"]},
 {id:"lastunas",name:"Las Tunas",city:"Las Tunas",desc:"Agricultura, ganadería y actividad portuaria.",fare:2600,places:["Parque Vicente García","Plaza Martiana","Hospital Ernesto Guevara","Terminal de ómnibus","Mercado agropecuario"],products:["caña","carne","viandas"]},
 {id:"holguin",name:"Holguín",city:"Holguín",desc:"Turismo, minería, agricultura e industria.",fare:2900,places:["Parque Calixto García","Loma de la Cruz","Hospital Vladimir Ilich Lenin","Terminal de ómnibus","Zona industrial"],products:["níquel","café","azúcar"]},
 {id:"granma",name:"Granma",city:"Bayamo",desc:"Agricultura, ganadería y producción azucarera.",fare:3200,places:["Parque Céspedes","Paseo Bayamés","Hospital Carlos Manuel de Céspedes","Terminal de ómnibus","Mercado agropecuario"],products:["arroz","caña","ganado"]},
 {id:"santiago",name:"Santiago de Cuba",city:"Santiago de Cuba",desc:"Puerto, industria, agricultura y turismo.",fare:3500,places:["Parque Céspedes","Castillo del Morro","Hospital Saturnino Lora","Terminal de ómnibus","Zona portuaria"],products:["café","azúcar","productos portuarios"]},
 {id:"guantanamo",name:"Guantánamo",city:"Guantánamo",desc:"Agricultura, café, cacao y actividad portuaria.",fare:3800,places:["Parque José Martí","Casa de la Cultura","Hospital Agostinho Neto","Terminal de ómnibus","Mercado agropecuario"],products:["café","cacao","coco"]},
 {id:"isla",name:"Isla de la Juventud",city:"Nueva Gerona",desc:"Pesca, agricultura, mármol y turismo natural.",fare:4200,places:["Parque de las Flores","Punta Francés","Hospital Héroes del Baire","Terminal marítima","Mercado municipal"],products:["pescado","cítricos","mármol"]}
];
const jobs=[
 {name:"Ayudante de mercado",pay:650,energy:20,req:null,desc:"Un trabajo básico para comenzar.",every:10,levels:[["Ayudante de mercado",650],["Dependiente",850],["Encargado",1100]]},
 {name:"Dependiente de cafetería",pay:850,energy:22,req:null,desc:"Atiende a los clientes.",every:10,levels:[["Dependiente",850],["Encargado",1100],["Administrador",1500]]},
 {name:"Obrero de fábrica",pay:1100,energy:28,req:null,desc:"Trabajo en la industria local.",every:12,levels:[["Ayudante",1100],["Obrero calificado",1400],["Jefe de brigada",1800],["Supervisor",2300]]},
 {name:"Mecánico",pay:1500,energy:25,req:"mecanica",desc:"Necesitas estudiar mecánica.",every:10,levels:[["Aprendiz de mecánico",1500],["Mecánico",1900],["Jefe de taller",2500]]},
 {name:"Enfermero",pay:1800,energy:25,req:"salud",desc:"Necesitas estudiar salud.",every:12,levels:[["Auxiliar de enfermería",1800],["Enfermero",2200],["Jefe de enfermería",2800]]},
 {name:"Administrador",pay:2200,energy:20,req:"administracion",desc:"Necesitas estudiar administración.",every:12,levels:[["Asistente administrativo",2200],["Administrador",2800],["Gerente",3600]]}
];
const courses=[
 {id:"gastronomia",name:"Gastronomía",cost:1800,days:3,desc:"Desbloquea paladares y restaurantes."},
 {id:"administracion",name:"Administración",cost:2500,days:4,desc:"Desbloquea tiendas y negocios grandes."},
 {id:"mecanica",name:"Mecánica",cost:1600,days:3,desc:"Desbloquea talleres mecánicos."},
 {id:"salud",name:"Enfermería",cost:2200,days:4,desc:"Desbloquea algunos trabajos de salud."},
 {id:"agricultura",name:"Agricultura",cost:1400,days:3,desc:"Desbloquea fincas y negocios agrícolas."}
];
const businesses=[
 {id:"cafe",name:"Cafetería",price:6500,income:550,req:null,desc:"Vende café y meriendas."},
 {id:"timbiriche",name:"Timbiriche de café",price:3500,income:330,req:null,desc:"Pequeño puesto de café cubano."},
 {id:"panaderia",name:"Panadería",price:11000,income:900,req:null,desc:"Produce y vende pan."},
 {id:"tienda",name:"Tienda de productos",price:13000,income:1000,req:"administracion",desc:"Comercio de productos variados."},
 {id:"paladar",name:"Paladar",price:16000,income:1450,req:"gastronomia",desc:"Restaurante particular."},
 {id:"pizzeria",name:"Pizzería",price:14000,income:1250,req:"gastronomia",desc:"Prepara pizzas y comida."},
 {id:"apartamentos",name:"Apartamentos de alquiler",price:24000,income:1900,req:"administracion",desc:"Alquila habitaciones a visitantes."},
 {id:"taller",name:"Taller mecánico",price:12000,income:1050,req:"mecanica",desc:"Repara motos y automóviles."},
 {id:"finca",name:"Finca agrícola",price:10000,income:850,req:"agricultura",desc:"Produce alimentos; disponible en provincias agrícolas."},
 {id:"vaqueria",name:"Vaquería",price:18000,income:1350,req:"agricultura",desc:"Produce leche y derivados."},
 {id:"pescaderia",name:"Pescadería",price:9000,income:750,req:null,desc:"Vende pescado; mejor en zonas costeras."},
 {id:"barberia",name:"Barbería",price:7000,income:600,req:null,desc:"Servicios de peluquería."},
 {id:"carpinteria",name:"Carpintería",price:9500,income:780,req:null,desc:"Fabricación y reparación de muebles."},
 {id:"lavanderia",name:"Lavandería",price:8000,income:650,req:null,desc:"Lava ropa para los vecinos."},
 {id:"dulceria",name:"Dulcería",price:9000,income:760,req:"gastronomia",desc:"Dulces, cakes y postres."},
 {id:"gimnasio",name:"Gimnasio",price:20000,income:1550,req:"administracion",desc:"Entrenamiento y actividades físicas."},
 {id:"hotel",name:"Pequeño hostal",price:30000,income:2300,req:"administracion",desc:"Alojamiento para turistas."},
 {id:"reparacion",name:"Reparación de celulares",price:8500,income:700,req:"mecanica",desc:"Arregla teléfonos y equipos."},
 {id:"mercado",name:"Puesto agropecuario",price:7500,income:620,req:"agricultura",desc:"Vende frutas y viandas."},
 {id:"heladeria",name:"Heladería",price:11500,income:920,req:"gastronomia",desc:"Vende helados y batidos."}
];
let state=null;
const $=id=>document.getElementById(id);
const fmt=n=>Math.floor(n).toLocaleString("es-ES")+" CUP";
function save(){localStorage.setItem("wlc_save",JSON.stringify(state));render();}
function notify(t){const el=$("toast");el.textContent=t;el.classList.remove("hidden");clearTimeout(notify.timer);notify.timer=setTimeout(()=>el.classList.add("hidden"),2400);}
function log(t){state.logs.unshift("Día "+state.day+": "+t);state.logs=state.logs.slice(0,12);}
function province(){return provinces.find(p=>p.id===state.province);}
function start(){
 const name=$("playerName").value.trim()||"Alex";
 const cl=["pobre","trabajador","media","alta"][Math.floor(Math.random()*4)];
 const chosenProvince=provinces[Math.floor(Math.random()*provinces.length)];
 const data={pobre:{money:2000,house:false},trabajador:{money:5000,house:false},media:{money:12000,house:true},alta:{money:30000,house:true}};
 state={name,classe:cl,money:data[cl].money,house:data[cl].house,ownedHouse:false,homeType:data[cl].house?"Casa de los abuelos":null,skin:$("skinChoice").value,hair:$("hairChoice").value,province:chosenProvince.id,day:1,energy:100,food:3,career:[],study:null,businesses:[],logs:[],usd:320,employment:{},phonePosts:[],messages:[],energyItems:[]};
 log("Comenzaste una nueva vida en "+chosenProvince.name+". Tu clase social fue sorteada: "+cl+".");
 if(state.homeType)log("Comenzaste viviendo en la casa de tus abuelos. La vivienda no es de tu propiedad.");
 localStorage.setItem("wlc_save",JSON.stringify(state));showGame();notify("¡Tu comienzo aleatorio ha sido sorteado!");
}
function showGame(){$("startScreen").classList.add("hidden");$("gameScreen").classList.remove("hidden");render();}
function render(){
 if(!state)return;const p=province();
 $("moneyTop").textContent=fmt(state.money);$("dayTop").textContent="Día "+state.day;
 $("hello").textContent="¡Hola, "+state.name+"!";$("profileLine").textContent=state.classe+" · "+p.name+" · Dólar del juego: "+state.usd+" CUP";
 $("houseStatus").textContent=state.homeType==="Casa de los abuelos"?"🏠 Casa de tus abuelos":state.ownedHouse?"🏠 Casa propia":state.house?"🏠 Tienes vivienda":"🏚️ No tienes casa";
 $("cityName").textContent=p.city;$("cityDesc").textContent=p.desc;
 $("money").textContent=fmt(state.money);$("day").textContent=state.day;$("energy").textContent=state.energy+"%";$("career").textContent=state.career.length?state.career.join(", "):"Ninguno";
 $("places").innerHTML=p.places.map((x,i)=>`<div class="place"><b>${["🌳","🏛️","🏥","🛒","🏭","🏙️"][i%6]} ${x}</b><small>En ${p.city}</small></div>`).join("");
 $("log").innerHTML=state.logs.map(x=>`<div>${x}</div>`).join("")||"Todavía no hay actividad.";
 $("jobs").innerHTML=jobs.map(j=>{let ok=!j.req||state.career.includes(j.req);let emp=state.employment&&state.employment[j.name];let level=emp?Math.min(emp.level,j.levels.length-1):0;return card(j.name,j.desc+" Pago inicial: "+fmt(j.pay)+"/turno. Ascenso cada "+j.every+" turnos.",ok?(state.currentJob===j.name?"Trabajar":"Aceptar y trabajar"):"Estudiar primero",!ok,`workJob('${j.name}')`)+(emp?`<p class="tag">Puesto: ${j.levels[level][0]} · Turnos: ${emp.turns}</p>`:"")}).join("");
 $("courses").innerHTML=courses.map(c=>{let done=state.career.includes(c.id),active=state.study&&state.study.id===c.id;return card(c.name,c.desc+" Matrícula: "+fmt(c.cost)+". Duración: "+c.days+" días.",done?"Completado":active?"En curso":"Matricularse",done||!!state.study,`enroll('${c.id}')`)+(active?`<p class="tag">Progreso: ${state.study.progress}/${c.days} clases</p>`:"")}).join("");
 $("businesses").innerHTML=businesses.map(b=>{let req=!b.req||state.career.includes(b.req),area= b.id!=="finca"&&b.id!=="vaqueria"||!["habana"].includes(state.province);return card(b.name,b.desc+" Local: "+fmt(b.price)+" · Ganancia diaria estimada: "+fmt(b.income)+". "+(b.req?"Carrera requerida: "+courses.find(c=>c.id===b.req).name+".":"Sin carrera requerida."),!req?"Requiere estudios":!area?"No disponible aquí":"Comprar local",!req||!area||state.money<b.price,`openBusiness('${b.id}')`)}).join("");
 $("myBusinesses").innerHTML=state.businesses.length?state.businesses.map(b=>`<div class="item"><b>${b.name}</b><p>${provinceName(b.province)} · Ingreso diario: ${fmt(b.income)}</p></div>`).join(""):"Todavía no tienes negocios.";
 $("destinations").innerHTML=provinces.filter(x=>x.id!==state.province).map(x=>card(x.name,x.desc+" Guagua interprovincial · Pasaje: "+fmt(x.fare)+".", "Comprar pasaje y viajar",state.money<x.fare||state.energy<15,`travel('${x.id}')`)).join("");
 $("transportOptions").innerHTML=transportCards();
 const goods=[{n:"Canasta de alimentos",d:"Recupera energía y alimentación.",price:450,act:"food"},{n:"Descansar en casa",d:"Recupera energía. Necesitas una casa.",price:0,act:"rest"},{n:"Comprar una casa propia",d:"Compra una vivienda que será de tu propiedad.",price:22000,act:"house"}];
 $("shopping").innerHTML=goods.map(g=>card(g.n,g.d+" Precio: "+fmt(g.price),g.act==="rest"?"Descansar":"Comprar",g.act==="house"?(state.ownedHouse||state.money<g.price):g.act==="food"?state.money<g.price:!state.house,`buy('${g.act}')`)).join("");
}
function provinceName(id){return provinces.find(p=>p.id===id)?.name||id;}
function card(title,desc,button,disabled,action){return `<div class="item"><h3>${title}</h3><p>${desc}</p><button ${disabled?"disabled":""} onclick="${action}">${button}</button></div>`;}
function spend(n){if(state.money<n){notify("No tienes suficiente dinero.");return false;}state.money-=n;return true;}
function advance(){state.day++;state.energy=Math.min(100,state.energy+35);let total=0;state.businesses.forEach(b=>total+=b.income);if(total){state.money+=total;log("Tus negocios generaron "+fmt(total)+".");}if(state.study){state.study.progress++;if(state.study.progress>=state.study.days){state.career.push(state.study.id);let c=courses.find(x=>x.id===state.study.id);log("Terminaste tus estudios de "+c.name+".");state.study=null;notify("¡Carrera completada!");}}let change=Math.floor(Math.random()*21)-10;state.usd=Math.max(250,Math.min(400,state.usd+change));save();notify("Comenzó el día "+state.day+".");}
function workJob(name){
 let j=jobs.find(x=>x.name===name);if(!j)return;
 if(j.req&&!state.career.includes(j.req))return notify("Necesitas completar los estudios requeridos.");
 if(!state.employment)state.employment={};
 if(state.house && state.ownedHouse===undefined)state.ownedHouse=true;
 if(state.house && !state.homeType)state.homeType=state.ownedHouse?"Casa propia":null;
 if(!state.employment[name])state.employment[name]={turns:0,level:0};
 state.currentJob=name;
 let emp=state.employment[name],level=Math.min(emp.level,j.levels.length-1),pay=j.levels[level][1];
 if(j.energy>state.energy)return notify("No tienes energía suficiente. Descansa o termina el día.");
 state.energy-=j.energy;state.money+=pay;emp.turns++;
 let newLevel=Math.min(Math.floor(emp.turns/j.every),j.levels.length-1);
 let promoted=newLevel>emp.level;
 if(promoted){emp.level=newLevel;log("¡Ascendiste a "+j.levels[newLevel][0]+" en "+j.name+"!");}
 log("Trabajaste como "+j.levels[emp.level][0]+" y ganaste "+fmt(pay)+".");
 save();notify(promoted?"¡Felicidades! Has ascendido a "+j.levels[emp.level][0]+".":"Trabajo terminado: +"+fmt(pay));
}
function enroll(id){let c=courses.find(x=>x.id===id);if(state.study)return notify("Ya estás estudiando otra carrera.");if(state.career.includes(id))return;if(!spend(c.cost))return;state.study={id,progress:0,days:c.days};log("Te matriculaste en "+c.name+". Avanza una clase cada día.");save();notify("¡Te matriculaste!");}
function openBusiness(id){let b=businesses.find(x=>x.id===id);if(b.req&&!state.career.includes(b.req))return notify("Necesitas completar los estudios requeridos.");if(b.id==="finca"&&state.province==="habana")return notify("No puedes abrir una finca rural en La Habana.");if(!spend(b.price))return;state.businesses.push({...b,province:state.province});log("Abriste: "+b.name+" en "+province().name+".");save();notify("¡Negocio abierto! Ganará dinero cada día.");}
function travel(id){let dest=provinces.find(x=>x.id===id);if(!spend(dest.fare))return;if(state.energy<15)return notify("No tienes energía suficiente.");state.energy-=15;state.province=id;log("Viajaste a "+dest.name+" en transporte interprovincial.");save();notify("Llegaste a "+dest.name+" 🚌");}
 
function transportCards(){
 const local=[{id:"guagua_urbana",name:"Guagua urbana",fare:80,desc:"Recorre distintos puntos de tu ciudad."},{id:"almendron",name:"Almendrón",fare:250,desc:"Taxi compartido por rutas urbanas."},{id:"taxi",name:"Taxi",fare:600,desc:"Viaje directo por la ciudad."},{id:"bicitaxi",name:"Bicitaxi",fare:150,desc:"Trayectos cortos por la ciudad."}];
 return `<div class="transport-block"><h3>🚌 Entre provincias</h3><p>Las guaguas interprovinciales conectan tu provincia con los otros territorios.</p><button class="primary" onclick="switchTab('travel')">Ver rutas y comprar pasajes</button></div><div class="transport-block"><h3>🚕 Dentro de ${province().city}</h3>${local.map(v=>`<div class="item"><h3>${v.name}</h3><p>${v.desc} · Precio por viaje: ${fmt(v.fare)}</p><button onclick="localRide('${v.id}',${v.fare},'${v.name}')">Pedir transporte</button></div>`).join("")}</div>`;
}
function localRide(id,fare,name){
 if(!spend(fare))return;
 state.energy=Math.max(0,state.energy-2);
 log("Usaste "+name+" para moverte por "+province().city+".");
 save();notify("Viaje realizado en "+name+".");
}

function buy(act){if(act==="food"){if(!spend(450))return;state.food++;state.energy=Math.min(100,state.energy+25);log("Compraste alimentos y recuperaste energía.");}if(act==="house"){if(state.ownedHouse)return;if(!spend(22000))return;state.house=true;state.ownedHouse=true;state.homeType="Casa propia";log("Compraste una casa que ahora es de tu propiedad.");}if(act==="rest"){if(!state.house)return notify("Necesitas una casa para descansar aquí.");state.energy=100;log("Descansaste en tu casa y recuperaste energía.");}save();}
function switchTab(id){document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===id));document.querySelectorAll(".tabpage").forEach(p=>p.classList.toggle("hidden",p.id!==id));}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>switchTab(b.dataset.tab)));
function updateAvatarPreview(){
 const skin=$("skinChoice").value,hair=$("hairChoice").value;
 $("avatarFace").style.background=skin;$("avatarFace").style.color=skin;$("avatarHair").textContent=hair;
}
$("skinChoice").addEventListener("change",updateAvatarPreview);
$("hairChoice").addEventListener("change",updateAvatarPreview);
updateAvatarPreview();
$("startBtn").addEventListener("click",start);
$("nextDayBtn").addEventListener("click",advance);
const saved=localStorage.getItem("wlc_save");if(saved){$("continueBtn").classList.remove("hidden");$("continueBtn").addEventListener("click",()=>{try{state=JSON.parse(localStorage.getItem("wlc_save"));showGame();}catch(e){notify("La partida guardada está dañada.");}});}


/* TELÉFONO DEL PERSONAJE: redes, banco, gobierno, negocios, estudios y energía */
const appIcons=[
 ["WhatsApp","💬","whatsapp"],["Instagram","📸","instagram"],["TikTok","🎵","tiktok"],
 ["Banco","🏦","bank"],["Gobierno","🏛️","government"],["Negocios","🏪","market"],
 ["Estudiar","📚","school"],["Buscar trabajo","💼","employment"],["Energía solar","🔋","energy"],
 ["CompraCuba","🛍️","shopping"],["Casas Cuba","🏠","houses"],["TaxiCuba","🚕","taxi"],
 ["Cuba Maps","🗺️","maps"],["Clima Cuba","🌦️","weather"],["Noticias Cuba","📰","news"],
 ["Citas","❤️","dating"],["Música","🎧","music"],["Mi Familia","👨‍👩‍👧","family"],
 ["Mi Salud","🏥","health"],["Transporte Cuba","🚌","transport"]
];
function ensurePhoneData(){
 if(!state)return;
 if(!state.phonePosts)state.phonePosts=[{app:"Instagram",author:"Vecino de la ciudad",body:"¡Buen día! ☀️ ¿Qué se cuenta por el barrio?",likes:4}];
 if(!state.messages)state.messages=[{from:"Mamá",body:"¿Cómo va todo? Avísame cuando llegues.",read:false},{from:"Amigo",body:"¿Vamos a dar una vuelta por el parque?",read:false}];
 if(!state.energyItems)state.energyItems=[];
 if(!state.employment)state.employment={};
 if(!state.bankBalance && state.bankBalance!==0)state.bankBalance=state.money;
}
function openPhone(){ensurePhoneData();$("phoneOwner").textContent=state.name+" · Teléfono";$("phoneDate").textContent="Día "+state.day+" · "+(state.energy<20?"Conexión débil":"Conectado");$("phoneModal").classList.remove("hidden");phoneHome();}
function closePhone(){$("phoneModal").classList.add("hidden");}
function phoneHome(){
 ensurePhoneData();
 $("phoneContent").innerHTML=`<div class="signal">📶 Internet del juego · señal ${state.energy<20?"débil":"estable"} · Día ${state.day}</div><h3 class="app-title">Mis aplicaciones</h3><div class="app-grid">${appIcons.map(a=>`<button class="app-icon" onclick="openApp('${a[2]}')"><span class="emoji">${a[1]}</span>${a[0]}</button>`).join("")}</div><div class="app-card"><b>📩 Mensajes pendientes</b><p>Tienes ${state.messages.filter(m=>!m.read).length} mensajes sin leer.</p><button onclick="openApp('whatsapp')">Abrir WhatsApp</button></div>`;
}
function appBack(title,body){$("phoneContent").innerHTML=`<button class="secondary" onclick="phoneHome()">← Aplicaciones</button><h3 class="app-title">${title}</h3>${body}`;}
function openApp(app){
 ensurePhoneData();
 if(app==="whatsapp"){
  appBack("💬 WhatsApp",`<div class="signal">Chats y mensajes de tus contactos</div>${state.messages.map((m,i)=>`<div class="app-card"><b>👤 ${m.from}</b><p>${m.body}</p><button onclick="readMessage(${i})">${m.read?"Leído":"Marcar como leído"}</button></div>`).join("")}<div class="app-card"><b>Enviar mensaje</b><input id="msgTo" class="app-input" placeholder="Nombre del contacto"><input id="msgBody" class="app-input" placeholder="Escribe un mensaje"><button onclick="sendMessage()">Enviar mensaje</button></div>`);
 }else if(app==="instagram"||app==="tiktok"){
  const label=app==="instagram"?"Instagram":"TikTok";
  appBack((app==="instagram"?"📸 ":"🎵 ")+label,`<div class="signal">Publicaciones simuladas de WORLD LIFE</div><div class="app-card"><b>Crear publicación</b><input id="socialText" class="app-input" placeholder="¿Qué quieres compartir?"><button onclick="publishPost('${label}')">Publicar</button></div>${state.phonePosts.map(p=>`<div class="app-post"><b>${p.author} · ${p.app}</b><p>${p.body}</p><button onclick="likePost(${state.phonePosts.indexOf(p)})">❤️ Me gusta · ${p.likes}</button></div>`).join("")}`);
 }else if(app==="bank"){
  appBack("🏦 Banco",`<div class="app-card"><small>Saldo de tu cuenta</small><h2>${fmt(state.money)}</h2><p>Cuenta virtual del personaje. El saldo se actualiza al ganar o gastar dinero.</p></div><div class="app-card"><b>Operaciones</b><p>En esta versión puedes consultar el saldo. Los pagos y transferencias entre jugadores se añadirán cuando exista multijugador.</p><button onclick="notify('Saldo actualizado: '+fmt(state.money))">Actualizar saldo</button></div>`);
 }else if(app==="government"){
  appBack("🏛️ Servicios del gobierno",`<div class="app-card"><b>Identidad del ciudadano</b><p>Nombre: ${state.name}<br>Provincia: ${province().name}<br>Residencia: ${state.house?"Tiene vivienda":"Sin vivienda propia"}</p></div><div class="app-card"><b>Trámites disponibles</b><p>Consulta de datos personales, solicitud de documentos y servicios públicos.</p><button onclick="notify('Solicitud registrada en el sistema del juego.')">Solicitar certificado de residencia</button></div>`);
 }else if(app==="market"){
  appBack("🏪 Comprar negocios",`<p>Compra locales y conviértete en empresario. Los negocios disponibles dependen de tus estudios y provincia.</p><button onclick="closePhone();switchTab('business')">Ver negocios disponibles</button><div class="app-card"><b>Mis negocios: ${state.businesses.length}</b><p>Los negocios generan ingresos al terminar cada día.</p></div>`);
 }else if(app==="school"){
  appBack("📚 Centro de estudios",`<p>Matricúlate en carreras para desbloquear oportunidades laborales y negocios.</p><div class="app-card"><b>Estudios completados</b><p>${state.career.length?state.career.map(id=>courses.find(c=>c.id===id)?.name).join(", "):"Todavía ninguno"}</p></div><button onclick="closePhone();switchTab('study')">Ver carreras y matricularme</button>`);

 }else if(app==="employment"){
  const active=state.currentJob?jobs.find(j=>j.name===state.currentJob):null;
  const emp=active&&state.employment[state.currentJob];
  const current=active&&emp?`<div class="app-card"><b>Tu empleo actual: ${active.name}</b><p>Puesto: ${active.levels[Math.min(emp.level,active.levels.length-1)][0]} · Turnos trabajados: ${emp.turns}</p><p>Próximo ascenso: ${emp.level>=active.levels.length-1?"Ya alcanzaste el puesto máximo":Math.max(0,(emp.level+1)*active.every-emp.turns)+" turnos más"}.</p><p>Pago por turno: ${fmt(active.levels[Math.min(emp.level,active.levels.length-1)][1])}</p><button onclick="workJob('${active.name}')">Trabajar un turno</button></div>`:"<div class='app-card'><b>Todavía no tienes empleo.</b><p>Elige una oferta para comenzar.</p></div>";
  appBack("💼 EMPLEO CUBA",`${current}<h4>Ofertas de trabajo</h4>${jobs.map(j=>{let locked=j.req&&!state.career.includes(j.req);return `<div class="app-card"><b>${j.name}</b><p>${j.desc}</p><p>Salario inicial: ${fmt(j.pay)} por turno · Ascenso cada ${j.every} turnos.</p><p>Escalera: ${j.levels.map(x=>x[0]).join(" → ")}</p>${locked?`<button disabled>Requiere estudiar ${courses.find(c=>c.id===j.req).name}</button>`:`<button onclick="applyJob('${j.name}')">${state.currentJob===j.name?"Empleo seleccionado":"Aceptar empleo"}</button>`}</div>`}).join("")}`);
 }else if(app==="energy"){
  const equipment=[
   {id:"inv1k",name:"Inversor de 1 kW",price:18000,desc:"Para luces, televisor, ventilador y equipos pequeños."},
   {id:"inv3k",name:"Inversor de 3 kW",price:39000,desc:"Para una vivienda con más equipos conectados."},
   {id:"inv5k",name:"Inversor de 5 kW",price:65000,desc:"Mayor capacidad para una casa familiar."},
   {id:"inv10k",name:"Inversor de 10 kW",price:125000,desc:"Sistema de alta capacidad."},
   {id:"bat12",name:"Batería de 1,2 kWh",price:22000,desc:"Almacenamiento básico de energía."},
   {id:"bat25",name:"Batería de 2,5 kWh",price:41000,desc:"Más autonomía cuando se va la corriente."},
   {id:"bat5",name:"Batería de 5 kWh",price:78000,desc:"Almacenamiento para varias horas."},
   {id:"bat10",name:"Batería de 10 kWh",price:145000,desc:"Gran capacidad de almacenamiento."},
   {id:"solar2",name:"Kit solar de 2 paneles",price:32000,desc:"Generación solar pequeña."},
   {id:"solar4",name:"Kit solar de 4 paneles",price:59000,desc:"Generación solar para el hogar."},
   {id:"solar6",name:"Kit solar de 6 paneles",price:85000,desc:"Mayor producción durante el día."},
   {id:"ecoflow",name:"Estación portátil EcoFlow",price:52000,desc:"Batería portátil con salidas para equipos."}
  ];
  appBack("🔋 Energía solar y baterías",`<p>Compra equipos para tener electricidad de respaldo en tu vivienda. Los precios son del juego y no representan ofertas reales.</p><h4>Inversores</h4>${equipment.filter(x=>x.id.startsWith("inv")).map(x=>energyCard(x)).join("")}<h4>Baterías</h4>${equipment.filter(x=>x.id.startsWith("bat")).map(x=>energyCard(x)).join("")}<h4>Paneles solares y estaciones</h4>${equipment.filter(x=>x.id.startsWith("solar")||x.id==="ecoflow").map(x=>energyCard(x)).join("")}<div class="app-card"><b>📦 Mi inventario de energía</b><p>${state.energyItems.length?state.energyItems.map(id=>equipment.find(x=>x.id===id)?.name||id).join(" · "):"Todavía no has comprado equipos."}</p></div>`);
 }else if(app==="transport"){
  appBack("🚌 TRANSPORTE CUBA",`<div class="app-card"><b>Viajes interprovinciales</b><p>Compra pasajes de guagua para visitar otros territorios.</p><button onclick="closePhone();switchTab('travel')">Consultar rutas y pasajes</button></div><h4>Transporte urbano en ${province().city}</h4>${[{n:"Guagua urbana",p:80,d:"Ruta compartida por la ciudad."},{n:"Almendrón",p:250,d:"Taxi compartido."},{n:"Taxi",p:600,d:"Viaje directo."},{n:"Bicitaxi",p:150,d:"Trayectos cortos."}].map(v=>`<div class="app-card"><b>${v.n}</b><p>${v.d} · ${fmt(v.p)}</p><button onclick="localRide('local',${v.p},'${v.n}')">Pedir</button></div>`).join("")}`);
 }else if(app==="taxi"){
  appBack("🚕 TaxiCuba",`<p>Solicita transporte dentro de ${province().city}.</p>${[{n:"Taxi",p:600},{n:"Almendrón",p:250},{n:"Bicitaxi",p:150}].map(v=>`<div class="app-card"><b>${v.n}</b><p>Precio del viaje: ${fmt(v.p)}</p><button onclick="localRide('local',${v.p},'${v.n}')">Pedir ${v.n}</button></div>`).join("")}`);
 }else if(app==="shopping"){
  appBack("🛍️ CompraCuba",`<div class="app-card"><b>Mercado de artículos</b><p>Compra alimentos desde la sección Comprar del juego.</p><button onclick="closePhone();switchTab('shop')">Abrir tienda</button></div><div class="app-card"><b>Tu dinero disponible</b><h3>${fmt(state.money)}</h3></div>`);
 }else if(app==="houses"){
  appBack("🏠 Casas Cuba",`<div class="app-card"><b>Tu vivienda</b><p>${state.homeType||"No tienes vivienda"}.</p><p>${state.ownedHouse?"Esta vivienda es de tu propiedad.":"No tienes una casa propia."}</p></div><div class="app-card"><b>Comprar vivienda</b><p>Precio de la vivienda básica: ${fmt(22000)}</p><button onclick="buy('house');openApp('houses')">${state.ownedHouse?"Ya tienes casa propia":"Comprar casa"}</button></div>`);
 }else if(app==="maps"){
  appBack("🗺️ Cuba Maps",`<div class="app-card"><b>Ubicación actual</b><p>${province().city}, ${province().name}.</p><p>Territorios disponibles: ${provinces.map(p=>p.name).join(" · ")}</p><button onclick="closePhone();switchTab('travel')">Ver rutas entre provincias</button></div>`);
 }else if(app==="weather"){
  const temps=25+Math.floor(Math.random()*8);
  appBack("🌦️ Clima Cuba",`<div class="app-card"><b>${province().city}</b><h2>☀️ ${temps} °C</h2><p>Pronóstico simulado del juego. Puede cambiar al avanzar los días.</p></div>`);
 }else if(app==="news"){
  appBack("📰 Noticias Cuba",`<div class="app-post"><b>Noticias de ${province().name}</b><p>Actividad económica y vida cotidiana en la provincia. Las noticias se generan dentro del mundo del juego.</p></div><div class="app-post"><b>Economía</b><p>El dólar del juego está a ${state.usd} CUP.</p></div><div class="app-post"><b>Tu día</b><p>Estás en el día ${state.day} de tu nueva vida.</p></div>`);
 }else if(app==="dating"){
  appBack("❤️ Citas",`<div class="app-card"><b>Personas cerca de ti</b><p>Podrás conocer personajes y desarrollar relaciones en futuras ampliaciones.</p><button onclick="notify('Has enviado un saludo a un personaje.')">Enviar saludo</button></div>`);
 }else if(app==="music"){
  appBack("🎧 Música",`<div class="app-card"><b>Reproductor del juego</b><p>Elige un ambiente musical para acompañar tu partida.</p><button onclick="notify('Música ambiental seleccionada.')">Música tranquila</button><button onclick="notify('Música urbana seleccionada.')">Música urbana</button></div>`);
 }else if(app==="family"){
  appBack("👨‍👩‍👧 Mi Familia",`<div class="app-card"><b>Tu familia</b><p>Tu personaje: ${state.name}</p><p>${state.homeType==="Casa de los abuelos"?"Vives con tus abuelos.":"Información familiar disponible en tu perfil."}</p></div>`);
 }else if(app==="health"){
  appBack("🏥 Mi Salud",`<div class="app-card"><b>Servicios médicos</b><p>Centro de salud de ${province().city}.</p><p>Estado de energía: ${state.energy}%.</p><button onclick="notify('Has solicitado una cita médica en el juego.')">Solicitar cita médica</button></div>`);
 }
}
function applyJob(name){
 const j=jobs.find(x=>x.name===name);if(!j)return;
 if(j.req&&!state.career.includes(j.req))return notify("Primero debes estudiar "+courses.find(c=>c.id===j.req).name+".");
 if(!state.employment)state.employment={};
 if(!state.employment[name])state.employment[name]={turns:0,level:0};
 state.currentJob=name;save();openApp("employment");notify("Has aceptado el empleo de "+name+".");
}
function sendMessage(){let to=$("msgTo").value.trim(),body=$("msgBody").value.trim();if(!to||!body)return notify("Escribe el contacto y el mensaje.");state.messages.unshift({from:"Tú → "+to,body,read:true});log("Enviaste un mensaje a "+to+".");save();openApp("whatsapp");}
function readMessage(i){state.messages[i].read=true;save();openApp("whatsapp");}
function publishPost(app){let body=$("socialText").value.trim();if(!body)return notify("Escribe algo para publicar.");state.phonePosts.unshift({app,author:state.name,body,likes:0});log("Publicaste en "+app+".");save();openApp(app.toLowerCase());}
function likePost(i){state.phonePosts[i].likes++;save();openApp(state.phonePosts[i].app.toLowerCase());}
function energyCard(x){return `<div class="app-card"><b>${x.name}</b><p>${x.desc} · ${fmt(x.price)}</p><button onclick="buyEnergy('${x.id}',${x.price},'${x.name}')">${state.energyItems.includes(x.id)?"Comprado":"Comprar equipo"}</button></div>`;}
function buyEnergy(id,price,name){if(state.energyItems.includes(id))return notify("Ya tienes este equipo.");if(!state.house)return notify("Necesitas tener una vivienda para instalar equipos.");if(!spend(price))return;state.energyItems.push(id);log("Compraste: "+name+".");save();openApp("energy");notify("Equipo añadido a tu inventario.");}
const oldShowGame=showGame;
showGame=function(){ensurePhoneData();oldShowGame();$("phoneFab").classList.remove("hidden");};
$("phoneFab").addEventListener("click",openPhone);
