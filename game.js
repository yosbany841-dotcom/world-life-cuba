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
const provinceDetails={
 pinar:{capital:"Pinar del Río",activity:"Tabaco, arroz, café, ganadería y cultivos varios",special:"Tabaco de Vueltabajo, mogotes y turismo de naturaleza",areas:["Pinar del Río","Viñales","Viñales rural","Consolación del Sur","San Juan y Martínez","Sandino"],places:["Parque de la Independencia","Catedral de San Rosendo","Fábrica de tabaco Francisco Donatién","Valle de Viñales","Mural de la Prehistoria","Cueva del Indio","Jardín Botánico de Pinar del Río","Hospital Abel Santamaría","Mercado agropecuario","Terminal de ómnibus","Zonas de cultivo de tabaco","Centro de elaboración de alimentos"]},
 habana:{capital:"La Habana",activity:"Comercio, turismo, servicios, puerto, cultura e industria",special:"Centro histórico, Malecón, puerto y red comercial",areas:["Habana Vieja","Centro Habana","Vedado","Playa","Marianao","Cerro","10 de Octubre","Plaza de la Revolución"],places:["Parque Central","Capitolio Nacional","Paseo del Prado","Malecón habanero","Plaza de la Revolución","Necrópolis de Colón","Universidad de La Habana","Fábrica de Arte Cubano","Hospital Calixto García","Hospital Hermanos Ameijeiras","Mercado de Cuatro Caminos","Puerto de La Habana","Terminal de ómnibus","Zona comercial de Galiano"]},
 matanzas:{capital:"Matanzas",activity:"Turismo, petróleo, azúcar, pesca, agricultura y servicios",special:"Varadero, bahía de Matanzas, Ciénaga de Zapata y Cuevas de Bellamar",areas:["Matanzas","Varadero","Cárdenas","Jovellanos","Colón","Jagüey Grande","Playa Larga","Playa Girón"],places:["Parque de la Libertad","Plaza de la Vigía","Teatro Sauto","Puente de la Concordia","Cuevas de Bellamar","Bahía de Matanzas","Varadero","Parque Josone","Playa Girón","Playa Larga","Ciénaga de Zapata","Hospital Faustino Pérez","Mercado municipal","Terminal de ómnibus","Zona industrial y petrolera"]},
 cienfuegos:{capital:"Cienfuegos",activity:"Industria, azúcar, pesca, agricultura y turismo",special:"Puerto, refinería, producción de cemento y bahía natural",areas:["Cienfuegos","Cruces","Palmira","Cumanayagua","Rodas","Aguada de Pasajeros","Abreus","Lajas"],places:["Paseo del Prado","Parque José Martí","Teatro Tomás Terry","Palacio de Valle","Punta Gorda","Jardín Botánico","Laguna Guanaroca","Castillo de Jagua","Puerto de Cienfuegos","Hospital Gustavo Aldereguía","Mercado agropecuario","Terminal de ómnibus","Refinería y zona industrial"]},
 villaclara:{capital:"Santa Clara",activity:"Agricultura, ganadería, industria y turismo",special:"Producción agropecuaria, lácteos, patrimonio y cayos del norte",areas:["Santa Clara","Sagua la Grande","Caibarién","Remedios","Placetas","Manicaragua","Camajuaní","Encrucijada"],places:["Parque Vidal","Monumento al Tren Blindado","Teatro La Caridad","Iglesia de San Juan de los Remedios","Cayería de Caibarién","Parque Leoncio Vidal","Universidad Central","Hospital Arnaldo Milián","Mercado agropecuario","Terminal de ómnibus","Planta láctea","Zona industrial"]},
 ciego:{capital:"Ciego de Ávila",activity:"Agricultura, ganadería, agroindustria y turismo de cayos",special:"Piña, cítricos, producción pecuaria y Jardines del Rey",areas:["Ciego de Ávila","Morón","Chambas","Venezuela","Baraguá","Primero de Enero","Florencia","Bolivia","Ciro Redondo","Majagua"],places:["Parque Martí","Boulevard","Museo Provincial","Teatro Principal","Laguna de la Leche","Cayo Coco","Cayo Guillermo","Playa Pilar","Cayo Paredón Grande","Jardines del Rey","Hospital Antonio Luaces","Mercado agropecuario","Terminal de ómnibus","Zonas piñeras y citrícolas","Complejos ganaderos"]},
 artemisa:{capital:"Artemisa",activity:"Agricultura, industria, comercio, logística y actividad portuaria",special:"Puerto del Mariel, tabaco, viandas y producción agropecuaria",areas:["Artemisa","Mariel","Guanajay","Bauta","San Antonio de los Baños","Güira de Melena","Alquízar","Bahía Honda"],places:["Parque Libertad de Artemisa","Iglesia de Artemisa","Puerto del Mariel","Zona Especial de Desarrollo Mariel","Playa de Baracoa","San Antonio de los Baños","Museo del Humor","Hospital Ciro Redondo","Mercado municipal","Terminal de ómnibus","Cooperativas agrícolas","Zona logística e industrial"]},
 mayabeque:{capital:"San José de las Lajas",activity:"Agricultura, ganadería, ciencia e industria",special:"Leche, vegetales, carne e investigación agropecuaria",areas:["San José de las Lajas","Güines","San Nicolás","Nueva Paz","Melena del Sur","Jaruco","Madruga","Bejucal"],places:["Universidad Agraria de La Habana","Parque de San José","Balneario de San José","Castillo de Jaruco","Museo de Güines","Hospital Leopoldito Martínez","Mercado agropecuario","Terminal de ómnibus","Institutos de investigación","Cooperativas agrícolas","Zona industrial","Centro de acopio de leche"]},
 sspiritus:{capital:"Sancti Spíritus",activity:"Arroz, tabaco, ganadería y turismo patrimonial",special:"Valle de los Ingenios, Trinidad, arroz y tabaco",areas:["Sancti Spíritus","Trinidad","Yaguajay","Jatibonico","Cabaiguán","Fomento","Taguasco","La Sierpe"],places:["Puente Yayabo","Parque Serafín Sánchez","Centro histórico de Trinidad","Plaza Mayor de Trinidad","Valle de los Ingenios","Playa Ancón","Topes de Collantes","Museo de Arte Colonial","Hospital Camilo Cienfuegos","Mercado agropecuario","Terminal de ómnibus","Zonas arroceras"]},
 camaguey:{capital:"Camagüey",activity:"Ganadería, leche, agricultura e industria",special:"Tradición ganadera, producción láctea y turismo de playa",areas:["Camagüey","Florida","Nuevitas","Guáimaro","Vertientes","Santa Cruz del Sur","Sibanicú","Esmeralda"],places:["Parque Agramonte","Casino Campestre","Plaza del Carmen","Iglesia de Nuestra Señora de la Soledad","Cayo Sabinal","Playa Santa Lucía","Museo Ignacio Agramonte","Hospital Manuel Ascunce","Mercado agropecuario","Terminal de ómnibus","Complejos ganaderos","Puerto de Nuevitas"]},
 lastunas:{capital:"Las Tunas",activity:"Ganadería, agricultura y producción azucarera",special:"Carne, leche, caña de azúcar, viandas y costa norte",areas:["Las Tunas","Puerto Padre","Manatí","Jobabo","Amancio","Colombia","Jesús Menéndez","Majibacoa"],places:["Parque Vicente García","Plaza Martiana","Fuente de las Antillas","Playa Covarrubias","Puerto de Manatí","Museo Provincial","Hospital Ernesto Guevara","Mercado agropecuario","Terminal de ómnibus","Complejos ganaderos","Zonas cañeras","Centro de acopio agrícola"]},
 holguin:{capital:"Holguín",activity:"Turismo, minería, agricultura e industria",special:"Níquel, café, playas del norte y patrimonio cultural",areas:["Holguín","Gibara","Banes","Mayarí","Moa","Antilla","Rafael Freyre","Báguanos"],places:["Parque Calixto García","Loma de la Cruz","Playa Guardalavaca","Playa Esmeralda","Centro histórico de Gibara","Bahía de Nipe","Zona minera de Moa","Hospital Vladimir Ilich Lenin","Mercado agropecuario","Terminal de ómnibus","Aeropuerto Frank País","Zona industrial"]},
 granma:{capital:"Bayamo",activity:"Arroz, caña de azúcar, ganadería y agricultura",special:"Producción arrocera, tradición azucarera y patrimonio histórico",areas:["Bayamo","Manzanillo","Niquero","Pilón","Jiguaní","Bartolomé Masó","Yara","Media Luna"],places:["Parque Céspedes","Casa Natal de Carlos Manuel de Céspedes","Paseo Bayamés","Plaza de la Patria","Playa Las Coloradas","Parque Nacional Desembarco del Granma","Malecón de Manzanillo","Hospital Carlos Manuel de Céspedes","Mercado agropecuario","Terminal de ómnibus","Zonas arroceras","Complejos azucareros"]},
 santiago:{capital:"Santiago de Cuba",activity:"Puerto, industria, café, azúcar y turismo",special:"Actividad portuaria, café, patrimonio y turismo de montaña",areas:["Santiago de Cuba","Palma Soriano","Contramaestre","San Luis","Songo-La Maya","Segundo Frente","Guamá","Mella"],places:["Parque Céspedes","Castillo del Morro","Santuario de la Virgen del Cobre","Cuartel Moncada","Cementerio Santa Ifigenia","Gran Piedra","Playa Siboney","Museo Emilio Bacardí","Hospital Saturnino Lora","Puerto de Santiago","Mercado agropecuario","Terminal de ómnibus"]},
 guantanamo:{capital:"Guantánamo",activity:"Café, cacao, coco, agricultura y puerto",special:"Café de montaña, cacao, coco y naturaleza de Baracoa",areas:["Guantánamo","Baracoa","Maisí","Imías","Caimanera","Yateras","El Salvador","Manuel Tames"],places:["Parque José Martí","Catedral Santa Catalina de Ricci","Paseo de la Fama","Baracoa","Catedral de Nuestra Señora de la Asunción","Yunque de Baracoa","Playa Maguana","Río Toa","Hospital Agostinho Neto","Mercado agropecuario","Terminal de ómnibus","Zonas de café y cacao"]},
 isla:{capital:"Nueva Gerona",activity:"Pesca, agricultura, cítricos, mármol y turismo natural",special:"Punta Francés, áreas protegidas, pesca y producción citrícola",areas:["Nueva Gerona","Santa Fe","La Demajagua","La Fe","Cocodrilo","Cayo Largo del Sur"],places:["Parque de las Flores","Presidio Modelo","Punta Francés","Ciénaga de Lanier","Cayo Largo del Sur","Playa Bibijagua","Finca El Abra","Museo Municipal","Hospital Héroes del Baire","Mercado municipal","Terminal marítima de Nueva Gerona","Puerto de carga","Zona de producción citrícola"]}
};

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
 {id:"apartamentos",name:"Apartamentos de alquiler",price:24000,income:1900,req:"administracion",touristOnly:true,desc:"Alquila habitaciones a visitantes; requiere terreno turístico."},
 {id:"taller",name:"Taller mecánico",price:12000,income:1050,req:"mecanica",desc:"Repara motos y automóviles."},
 {id:"finca",name:"Finca agrícola",price:10000,income:850,req:"agricultura",desc:"Produce alimentos; disponible en provincias agrícolas."},
 {id:"vaqueria",name:"Vaquería",price:18000,income:1350,req:"agricultura",desc:"Produce leche y derivados."},
 {id:"pescaderia",name:"Pescadería",price:9000,income:750,req:null,desc:"Vende pescado; mejor en zonas costeras."},
 {id:"barberia",name:"Barbería",price:7000,income:600,req:null,desc:"Servicios de peluquería."},
 {id:"carpinteria",name:"Carpintería",price:9500,income:780,req:null,desc:"Fabricación y reparación de muebles."},
 {id:"lavanderia",name:"Lavandería",price:8000,income:650,req:null,desc:"Lava ropa para los vecinos."},
 {id:"dulceria",name:"Dulcería",price:9000,income:760,req:"gastronomia",desc:"Dulces, cakes y postres."},
 {id:"gimnasio",name:"Gimnasio",price:20000,income:1550,req:"administracion",desc:"Entrenamiento y actividades físicas."},
 {id:"hotel",name:"Pequeño hostal",price:30000,income:2300,req:"administracion",touristOnly:true,desc:"Alojamiento para turistas; requiere terreno turístico."},
 {id:"reparacion",name:"Reparación de celulares",price:8500,income:700,req:"mecanica",desc:"Arregla teléfonos y equipos."},
 {id:"mercado",name:"Puesto agropecuario",price:7500,income:620,req:"agricultura",desc:"Vende frutas y viandas."},
 {id:"heladeria",name:"Heladería",price:11500,income:920,req:"gastronomia",desc:"Vende helados y batidos."},

 // Nuevos negocios acordados para Ciego de Ávila. Ingreso diario propuesto: 50% del precio (recuperación aproximada en 48 horas de juego).
 {id:"fabrica_chocolate_local",name:"Fábrica de chocolate",price:1200000,income:600000,req:"administracion",provinceOnly:["ciego"],desc:"Procesa cacao y produce chocolate."},
 {id:"fabrica_conservas",name:"Fábrica de conservas",price:900000,income:450000,req:"administracion",provinceOnly:["ciego"],desc:"Elabora conservas y productos envasados."},
 {id:"fabrica_lacteos",name:"Fábrica de lácteos",price:1100000,income:550000,req:"administracion",provinceOnly:["ciego"],desc:"Procesa leche y derivados."},
 {id:"fabrica_arroz",name:"Fábrica de arroz",price:1500000,income:750000,req:"administracion",provinceOnly:["ciego"],desc:"Procesa y envasa arroz."},
 {id:"fabrica_azucar",name:"Fábrica de azúcar",price:1400000,income:700000,req:"administracion",provinceOnly:["ciego"],desc:"Procesa caña y produce azúcar."},
 {id:"fabrica_carton",name:"Fábrica de cartón",price:1000000,income:500000,req:"administracion",provinceOnly:["ciego"],desc:"Produce láminas y cartón."},
 {id:"fabrica_cajas",name:"Fábrica de cajas de cartón",price:850000,income:425000,req:"administracion",provinceOnly:["ciego"],desc:"Transforma cartón en cajas."},
 {id:"fabrica_pienso",name:"Fábrica de pienso animal",price:1300000,income:650000,req:"administracion",provinceOnly:["ciego"],desc:"Produce alimento para animales."},
 {id:"tienda_alimentos",name:"Tienda de alimentos",price:300000,income:150000,req:null,provinceOnly:["ciego"],desc:"Comercio de alimentos y productos básicos."},
 {id:"supermercado",name:"Supermercado",price:1200000,income:600000,req:"administracion",provinceOnly:["ciego"],desc:"Tienda grande con variedad de productos."},
 {id:"tienda_ropa",name:"Tienda de ropa",price:400000,income:200000,req:null,provinceOnly:["ciego"],desc:"Vende ropa y calzado."},
 {id:"tienda_electrodomesticos",name:"Tienda de electrodomésticos",price:800000,income:400000,req:"administracion",provinceOnly:["ciego"],desc:"Vende equipos y electrodomésticos."},
 {id:"ferreteria",name:"Ferretería",price:550000,income:275000,req:null,provinceOnly:["ciego"],desc:"Vende herramientas y materiales."},
 {id:"tienda_telefonos",name:"Tienda de teléfonos",price:650000,income:325000,req:null,provinceOnly:["ciego"],desc:"Vende teléfonos y accesorios."},
 {id:"taller_autos",name:"Taller de reparación de autos",price:500000,income:250000,req:"mecanica",provinceOnly:["ciego"],desc:"Repara automóviles y sus componentes."},
 {id:"barberia_ciego",name:"Barbería",price:150000,income:75000,req:null,provinceOnly:["ciego"],desc:"Servicios de barbería y peluquería."},
 {id:"lavanderia_ciego",name:"Lavandería",price:250000,income:125000,req:null,provinceOnly:["ciego"],desc:"Servicio de lavado de ropa."},
 {id:"transporte_carga",name:"Empresa de transporte de carga",price:1000000,income:500000,req:"administracion",provinceOnly:["ciego"],desc:"Transporta mercancías entre negocios."},
 {id:"hotel_turistico",name:"Hotel pequeño",price:900000,income:450000,req:"administracion",touristOnly:true,desc:"Alojamiento turístico; requiere un terreno en un destino turístico."},
 {id:"hotel_grande",name:"Hotel grande",price:2400000,income:1200000,req:"administracion",touristOnly:true,desc:"Hotel de mayor capacidad; requiere terreno turístico."},
 {id:"hostal_turistico",name:"Hostal turístico",price:450000,income:225000,req:null,touristOnly:true,desc:"Alojamiento pequeño; requiere terreno turístico."},
 {id:"restaurante_turistico",name:"Restaurante turístico",price:600000,income:300000,req:"gastronomia",touristOnly:true,desc:"Restaurante para visitantes; requiere terreno turístico."},
 {id:"excursiones",name:"Empresa de excursiones",price:750000,income:375000,req:null,touristOnly:true,desc:"Organiza excursiones; requiere terreno turístico."},
 // Negocios propios de las cinco provincias que se están desarrollando.
 {id:"habana_agencia",name:"Agencia de servicios y trámites",price:420000,income:210000,req:"administracion",provinceOnly:["habana"],desc:"Gestiona servicios y trámites para residentes y empresas."},
 {id:"habana_imprenta",name:"Imprenta y diseño",price:560000,income:280000,req:null,provinceOnly:["habana"],desc:"Imprime carteles, documentos y materiales comerciales."},
 {id:"habana_logistica",name:"Empresa de mensajería urbana",price:680000,income:340000,req:"administracion",provinceOnly:["habana"],desc:"Entrega paquetes y mercancías dentro de la capital."},
 {id:"habana_restaurante",name:"Restaurante criollo",price:520000,income:260000,req:"gastronomia",provinceOnly:["habana"],desc:"Restaurante de comida cubana para residentes."},
 {id:"pinar_tabaco",name:"Taller de torcido de tabaco",price:480000,income:240000,req:null,provinceOnly:["pinar"],desc:"Elabora tabacos con materia prima local."},
 {id:"pinar_cafe",name:"Beneficio y tostado de café",price:620000,income:310000,req:"administracion",provinceOnly:["pinar"],desc:"Procesa, tuesta y empaca café."},
 {id:"pinar_agro",name:"Centro de acopio agrícola",price:390000,income:195000,req:"agricultura",provinceOnly:["pinar"],desc:"Compra y distribuye viandas, frutas y hortalizas."},
 {id:"pinar_muebles",name:"Carpintería de muebles rurales",price:310000,income:155000,req:null,provinceOnly:["pinar"],desc:"Fabrica muebles y artículos de madera."},
 {id:"artemisa_logistica",name:"Empresa logística del Mariel",price:1100000,income:550000,req:"administracion",provinceOnly:["artemisa"],desc:"Almacena y mueve mercancías para negocios y transporte."},
 {id:"artemisa_envases",name:"Fábrica de envases",price:760000,income:380000,req:"administracion",provinceOnly:["artemisa"],desc:"Produce envases para alimentos y comercios."},
 {id:"artemisa_viandas",name:"Centro de selección de viandas",price:340000,income:170000,req:"agricultura",provinceOnly:["artemisa"],desc:"Clasifica y distribuye viandas y vegetales."},
 {id:"artemisa_taller",name:"Taller de equipos agrícolas",price:590000,income:295000,req:"mecanica",provinceOnly:["artemisa"],desc:"Repara tractores y equipos agrícolas."},
 {id:"matanzas_excursion",name:"Agencia de excursiones de Matanzas",price:680000,income:340000,req:null,provinceOnly:["matanzas"],desc:"Organiza recorridos culturales y naturales; no incluye hospedaje."},
 {id:"matanzas_pesca",name:"Centro de procesamiento de pescado",price:720000,income:360000,req:"administracion",provinceOnly:["matanzas"],desc:"Limpia, conserva y distribuye productos pesqueros."},
 {id:"matanzas_azucar",name:"Pequeña industria azucarera",price:950000,income:475000,req:"administracion",provinceOnly:["matanzas"],desc:"Procesa derivados de la caña de azúcar."},
 {id:"matanzas_deporte",name:"Centro de actividades acuáticas",price:820000,income:410000,req:null,provinceOnly:["matanzas"],desc:"Ofrece actividades recreativas junto al mar; requiere ubicación costera autorizada."},
 {id:"isla_citricos",name:"Empacadora de cítricos",price:640000,income:320000,req:"agricultura",provinceOnly:["isla"],desc:"Clasifica y empaca frutas cítricas."},
 {id:"isla_pesca",name:"Planta de hielo y conservación pesquera",price:780000,income:390000,req:"administracion",provinceOnly:["isla"],desc:"Conserva pescado y abastece embarcaciones y comercios."},
 {id:"isla_marmol",name:"Taller de mármol",price:900000,income:450000,req:"administracion",provinceOnly:["isla"],desc:"Corta y pule mármol para construcción y decoración."},
 {id:"isla_transporte",name:"Empresa de transporte marítimo local",price:1250000,income:625000,req:"administracion",provinceOnly:["isla"],desc:"Transporta mercancías entre puntos autorizados de la Isla."},
 // 40 negocios especializados añadidos para las otras diez provincias.
 {id:"cienfuegos_cemento",name:"Planta de prefabricado y materiales",price:880000,income:440000,req:"administracion",provinceOnly:["cienfuegos"],desc:"Produce elementos de construcción para obras y viviendas."},
 {id:"cienfuegos_astillero",name:"Taller naval y reparación de embarcaciones",price:760000,income:380000,req:"mecanica",provinceOnly:["cienfuegos"],desc:"Repara embarcaciones pequeñas y equipos del puerto."},
 {id:"cienfuegos_conservas",name:"Procesadora de frutas y conservas",price:540000,income:270000,req:"agricultura",provinceOnly:["cienfuegos"],desc:"Procesa frutas y vegetales de la provincia."},
 {id:"cienfuegos_pesca",name:"Centro de distribución pesquera",price:620000,income:310000,req:"administracion",provinceOnly:["cienfuegos"],desc:"Clasifica y distribuye pescado y mariscos."},
 {id:"villa_lacteos",name:"Planta de productos lácteos",price:920000,income:460000,req:"administracion",provinceOnly:["villaclara"],desc:"Procesa leche, queso y yogur de la zona ganadera."},
 {id:"villa_remedios",name:"Taller de instrumentos musicales",price:360000,income:180000,req:null,provinceOnly:["villaclara"],desc:"Fabrica y repara instrumentos para agrupaciones y escuelas."},
 {id:"villa_ceramica",name:"Taller de cerámica artesanal",price:280000,income:140000,req:null,provinceOnly:["villaclara"],desc:"Elabora piezas decorativas y utilitarias."},
 {id:"villa_central",name:"Centro de distribución agropecuaria",price:510000,income:255000,req:"agricultura",provinceOnly:["villaclara"],desc:"Acopia y distribuye productos agrícolas y ganaderos."},
 {id:"maya_leche",name:"Centro de enfriamiento y acopio de leche",price:680000,income:340000,req:"agricultura",provinceOnly:["mayabeque"],desc:"Recibe, enfría y distribuye leche de las vaquerías."},
 {id:"maya_semillas",name:"Empresa de semillas y viveros",price:420000,income:210000,req:"agricultura",provinceOnly:["mayabeque"],desc:"Produce posturas y semillas para agricultores."},
 {id:"maya_investigacion",name:"Laboratorio agropecuario",price:780000,income:390000,req:"administracion",provinceOnly:["mayabeque"],desc:"Ofrece análisis y servicios técnicos al sector agrícola."},
 {id:"maya_hortalizas",name:"Empacadora de vegetales",price:490000,income:245000,req:"agricultura",provinceOnly:["mayabeque"],desc:"Lava, clasifica y empaca hortalizas."},
 {id:"ss_arroz",name:"Secadero y molino de arroz",price:980000,income:490000,req:"administracion",provinceOnly:["sspiritus"],desc:"Seca, descascara y envasa arroz."},
 {id:"ss_tabaco",name:"Centro de beneficio de tabaco",price:640000,income:320000,req:"agricultura",provinceOnly:["sspiritus"],desc:"Clasifica y prepara hojas de tabaco."},
 {id:"ss_turismo",name:"Agencia de excursiones patrimoniales",price:520000,income:260000,req:null,provinceOnly:["sspiritus"],desc:"Organiza visitas culturales en Trinidad y el Valle de los Ingenios."},
 {id:"ss_muebles",name:"Carpintería de muebles",price:350000,income:175000,req:null,provinceOnly:["sspiritus"],desc:"Fabrica muebles y puertas con madera autorizada."},
 {id:"cam_leche",name:"Complejo de procesamiento lácteo",price:1050000,income:525000,req:"administracion",provinceOnly:["camaguey"],desc:"Procesa leche y produce derivados."},
 {id:"cam_carnicos",name:"Planta de productos cárnicos",price:1180000,income:590000,req:"administracion",provinceOnly:["camaguey"],desc:"Procesa y conserva productos cárnicos."},
 {id:"cam_salinas",name:"Centro de distribución de sal",price:460000,income:230000,req:"administracion",provinceOnly:["camaguey"],desc:"Empaca y distribuye sal para comercios y alimentos."},
 {id:"cam_artesania",name:"Taller de artesanía y talabartería",price:330000,income:165000,req:null,provinceOnly:["camaguey"],desc:"Elabora artículos de cuero y artesanía local."},
 {id:"tunas_azucar",name:"Planta de derivados de la caña",price:970000,income:485000,req:"administracion",provinceOnly:["lastunas"],desc:"Elabora derivados y subproductos de la caña."},
 {id:"tunas_carne",name:"Centro de procesamiento ganadero",price:1120000,income:560000,req:"administracion",provinceOnly:["lastunas"],desc:"Procesa y distribuye productos ganaderos."},
 {id:"tunas_miel",name:"Centro de apicultura y envasado de miel",price:390000,income:195000,req:"agricultura",provinceOnly:["lastunas"],desc:"Recolecta y envasa miel y derivados apícolas."},
 {id:"tunas_viandas",name:"Almacén y distribución de viandas",price:440000,income:220000,req:"agricultura",provinceOnly:["lastunas"],desc:"Acopia viandas y las distribuye a mercados."},
 {id:"holguin_nickel",name:"Servicios y suministros mineros",price:1350000,income:675000,req:"administracion",provinceOnly:["holguin"],desc:"Suministra piezas y servicios a la actividad minera."},
 {id:"holguin_cafe",name:"Beneficio y tostado de café",price:610000,income:305000,req:"agricultura",provinceOnly:["holguin"],desc:"Procesa y empaca café de zonas montañosas."},
 {id:"holguin_pesca",name:"Procesadora de productos del mar",price:760000,income:380000,req:"administracion",provinceOnly:["holguin"],desc:"Conserva y distribuye productos pesqueros."},
 {id:"holguin_turismo",name:"Agencia de excursiones del litoral",price:690000,income:345000,req:null,provinceOnly:["holguin"],desc:"Organiza excursiones a playas y sitios naturales; no incluye hospedaje."},
 {id:"granma_arroz",name:"Molino y empacadora de arroz",price:990000,income:495000,req:"administracion",provinceOnly:["granma"],desc:"Procesa y empaca arroz de la provincia."},
 {id:"granma_azucar",name:"Fábrica de derivados azucareros",price:1080000,income:540000,req:"administracion",provinceOnly:["granma"],desc:"Procesa caña y produce derivados."},
 {id:"granma_pesca",name:"Centro de conservación de pescado",price:570000,income:285000,req:"administracion",provinceOnly:["granma"],desc:"Conserva pescado y abastece comercios costeros."},
 {id:"granma_agro",name:"Centro de acopio de productos agrícolas",price:430000,income:215000,req:"agricultura",provinceOnly:["granma"],desc:"Recibe, clasifica y distribuye cosechas."},
 {id:"santiago_cafe",name:"Tostadora y empacadora de café",price:720000,income:360000,req:"agricultura",provinceOnly:["santiago"],desc:"Procesa café de las zonas montañosas."},
 {id:"santiago_portuario",name:"Empresa de servicios portuarios",price:1450000,income:725000,req:"administracion",provinceOnly:["santiago"],desc:"Ofrece servicios logísticos y de carga en el puerto."},
 {id:"santiago_ron",name:"Planta de bebidas y derivados de caña",price:1150000,income:575000,req:"administracion",provinceOnly:["santiago"],desc:"Elabora productos derivados de la caña."},
 {id:"santiago_artesania",name:"Taller de instrumentos y artesanía",price:390000,income:195000,req:null,provinceOnly:["santiago"],desc:"Elabora instrumentos y artículos artesanales."},
 {id:"guantanamo_cacao",name:"Centro de beneficio de cacao",price:690000,income:345000,req:"agricultura",provinceOnly:["guantanamo"],desc:"Fermenta, seca y prepara cacao para su venta."},
 {id:"guantanamo_coco",name:"Procesadora de coco",price:580000,income:290000,req:"administracion",provinceOnly:["guantanamo"],desc:"Procesa coco y obtiene productos alimentarios."},
 {id:"guantanamo_cafe",name:"Beneficio de café de montaña",price:740000,income:370000,req:"agricultura",provinceOnly:["guantanamo"],desc:"Clasifica, seca y empaca café."},
 {id:"guantanamo_pesca",name:"Centro pesquero y de hielo",price:630000,income:315000,req:"administracion",provinceOnly:["guantanamo"],desc:"Conserva capturas y abastece comercios costeros."},
];
let state=null;
window.getWlcState=()=>state;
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
function showGame(){$("startScreen").classList.add("hidden");$("gameScreen").classList.remove("hidden");render();if(window.startWorld3D)window.startWorld3D();}
function render(){
 if(!state)return;const p=province();
 $("moneyTop").textContent=fmt(state.money);$("dayTop").textContent="Día "+state.day;
 $("hello").textContent="¡Hola, "+state.name+"!";$("profileLine").textContent=state.classe+" · "+p.name+" · Dólar del juego: "+state.usd+" CUP";
 $("houseStatus").textContent=state.homeType==="Casa de los abuelos"?"🏠 Casa de tus abuelos":state.ownedHouse?"🏠 Casa propia":state.house?"🏠 Tienes vivienda":"🏚️ No tienes casa";
 $("cityName").textContent=p.city;const detail=provinceDetails[p.id];$("cityDesc").textContent=p.desc+" · Actividad: "+detail.activity+". Especialidad: "+detail.special+".";
 $("money").textContent=fmt(state.money);$("day").textContent=state.day;$("energy").textContent=state.energy+"%";$("career").textContent=state.career.length?state.career.join(", "):"Ninguno";
 $("places").innerHTML=(provinceDetails[p.id].areas?`<div class="place province-areas"><b>📍 Municipios y zonas</b><small>${provinceDetails[p.id].areas.join(" · ")}</small></div>`:"")+provinceDetails[p.id].places.map((x,i)=>`<div class="place"><b>${["🌳","🏛️","🏥","🛒","🏭","🏙️"][i%6]} ${x}</b><small>Zona de ${p.name}</small></div>`).join("");
 $("log").innerHTML=state.logs.map(x=>`<div>${x}</div>`).join("")||"Todavía no hay actividad.";
 $("jobs").innerHTML=jobs.map(j=>{let ok=!j.req||state.career.includes(j.req);let emp=state.employment&&state.employment[j.name];let level=emp?Math.min(emp.level,j.levels.length-1):0;return card(j.name,j.desc+" Pago inicial: "+fmt(j.pay)+"/turno. Ascenso cada "+j.every+" turnos.",ok?(state.currentJob===j.name?"Trabajar":"Aceptar y trabajar"):"Estudiar primero",!ok,`workJob('${j.name}')`)+(emp?`<p class="tag">Puesto: ${j.levels[level][0]} · Turnos: ${emp.turns}</p>`:"")}).join("");
 $("courses").innerHTML=courses.map(c=>{let done=state.career.includes(c.id),active=state.study&&state.study.id===c.id;return card(c.name,c.desc+" Matrícula: "+fmt(c.cost)+". Duración: "+c.days+" días.",done?"Completado":active?"En curso":"Matricularse",done||!!state.study,`enroll('${c.id}')`)+(active?`<p class="tag">Progreso: ${state.study.progress}/${c.days} clases</p>`:"")}).join("");
 $("businesses").innerHTML=businesses.map(b=>{let req=!b.req||state.career.includes(b.req),area=(!b.provinceOnly||b.provinceOnly.includes(state.province))&&!b.touristOnly&&(b.id!=="finca"&&b.id!=="vaqueria"||state.province!=="habana"),label=b.touristOnly?"Requiere terreno turístico":!area?"No disponible en esta provincia":!req?"Requiere estudios":"Comprar local";return card(b.name,b.desc+" Local: "+fmt(b.price)+" · Ganancia diaria estimada: "+fmt(b.income)+". "+(b.req?"Carrera requerida: "+courses.find(c=>c.id===b.req).name+".":"Sin carrera requerida."),label,!req||!area||state.money<b.price,`openBusiness('${b.id}')`)}).join("");
 $("myBusinesses").innerHTML=state.businesses.length?state.businesses.map(b=>`<div class="item"><b>${b.name}</b><p>${provinceName(b.province)} · Ingreso diario: ${fmt(b.income)}</p></div>`).join(""):"Todavía no tienes negocios.";
 $("destinations").innerHTML=provinces.filter(x=>x.id!==state.province).map(x=>card(x.name,x.desc+" Actividad: "+provinceDetails[x.id].activity+". Especialidad: "+provinceDetails[x.id].special+". Guagua interprovincial · Pasaje: "+fmt(x.fare)+".", "Comprar pasaje y viajar",state.money<x.fare||state.energy<15,`travel('${x.id}')`)).join("");
 $("transportOptions").innerHTML=transportCards();
 const goods=[{n:"Canasta de alimentos",d:"Recupera energía y alimentación.",price:450,act:"food"},{n:"Descansar en casa",d:"Recupera energía. Necesitas una casa.",price:0,act:"rest"},{n:"Comprar una casa propia",d:"Compra una vivienda que será de tu propiedad.",price:22000,act:"house"}];
 $("shopping").innerHTML=goods.map(g=>card(g.n,g.d+" Precio: "+fmt(g.price),g.act==="rest"?"Descansar":"Comprar",g.act==="house"?(state.ownedHouse||state.money<g.price):g.act==="food"?state.money<g.price:!state.house,`buy('${g.act}')`)).join("");
 renderCars();
}

// Concesionario: inventario limitado local para los tres deportivos más caros.
const carCatalog=[
 {id:"moskvich",name:"Moskvich",kind:"Clásico cubano",price:180000,speed:110,fuel:8},
 {id:"almendron",name:"Almendrón",kind:"Clásico cubano",price:250000,speed:120,fuel:12},
 {id:"lada_clasico",name:"Lada clásico",kind:"Clásico cubano",price:220000,speed:125,fuel:9},
 {id:"lada_2101",name:"Lada 2101",kind:"Clásico cubano",price:160000,speed:115,fuel:8},
 {id:"corolla",name:"Toyota Corolla",kind:"Moderno",price:1200000,speed:180,fuel:7},
 {id:"kia_rio",name:"Kia Rio",kind:"Moderno",price:950000,speed:175,fuel:6},
 {id:"elantra",name:"Hyundai Elantra",kind:"Moderno",price:1400000,speed:190,fuel:7},
 {id:"rav4",name:"Toyota RAV4",kind:"Moderno",price:2000000,speed:185,fuel:9},
 {id:"mustang",name:"Ford Mustang Shelby",kind:"Deportivo",price:3500000,speed:290,fuel:15},
 {id:"gtr",name:"Nissan GT-R",kind:"Deportivo",price:4000000,speed:315,fuel:16},
 {id:"porsche",name:"Porsche 911",kind:"Deportivo",price:4500000,speed:310,fuel:14},
 {id:"corvette",name:"Chevrolet Corvette C8",kind:"Deportivo",price:5000000,speed:312,fuel:15},
 {id:"amg",name:"Mercedes-AMG GT",kind:"Deportivo",price:5500000,speed:315,fuel:16},
 {id:"r8",name:"Audi R8",kind:"Deportivo",price:6000000,speed:330,fuel:17},
 {id:"huracan",name:"Lamborghini Huracán",kind:"Deportivo",price:7500000,speed:325,fuel:18},
 {id:"ferrari488",name:"Ferrari 488",kind:"Deportivo",price:8000000,speed:330,fuel:18,limit:20},
 {id:"mclaren720",name:"McLaren 720S",kind:"Deportivo",price:9000000,speed:341,fuel:19,limit:20},
 {id:"bugatti",name:"Bugatti Chiron",kind:"Deportivo",price:15000000,speed:420,fuel:25,limit:20}
];
function carStock(){try{return JSON.parse(localStorage.getItem("wlc_car_stock")||"{}");}catch(e){return {};}}
function renderCars(){
 if(!state||!$("carMarket"))return;
 if(!Array.isArray(state.cars))state.cars=[];
 const stock=carStock();
 $("carMarket").innerHTML=["Clásico cubano","Moderno","Deportivo"].map(kind=>`<h3>${kind}</h3>`+carCatalog.filter(c=>c.kind===kind).map(c=>{
  const sold=stock[c.id]||0,remaining=c.limit===undefined?null:Math.max(0,c.limit-sold);
  const status=c.limit===undefined?"Inventario ilimitado":`Disponibles en este dispositivo: ${remaining} de ${c.limit}`;
  return `<div class="item"><b>${c.name}</b><p>Precio: ${fmt(c.price)} · Velocidad máxima: ${c.speed} km/h · Consumo: ${c.fuel} L/100 km.</p><small>${status}</small><button ${state.money<c.price||(remaining!==null&&remaining<=0)?"disabled":""} onclick="buyCar('${c.id}')">Comprar auto</button></div>`;
 }).join("")).join("");
 $("myCars").innerHTML=state.cars.length?state.cars.map(c=>`<div class="item"><b>${c.name}</b><p>${c.kind} · Velocidad máxima: ${c.speed} km/h.</p></div>`).join(""):"Todavía no has comprado ningún auto.";
}
function buyCar(id){
 const c=carCatalog.find(x=>x.id===id);if(!c)return;
 if(!Array.isArray(state.cars))state.cars=[];
 const stock=carStock();
 if(c.limit!==undefined&&(stock[id]||0)>=c.limit)return notify("Se agotaron las 20 unidades de este modelo.");
 if(!spend(c.price))return;
 state.cars.push({id:c.id,name:c.name,kind:c.kind,speed:c.speed,fuel:c.fuel});
 if(c.limit!==undefined){stock[id]=(stock[id]||0)+1;localStorage.setItem("wlc_car_stock",JSON.stringify(stock));}
 log("Compraste un " + c.name + ".");save();renderCars();notify("¡Auto comprado!");
}

function provinceName(id){return provinces.find(p=>p.id===id)?.name||id;}
function card(title,desc,button,disabled,action){return `<div class="item"><h3>${title}</h3><p>${desc}</p><button ${disabled?"disabled":""} onclick="${action}">${button}</button></div>`;}
function spend(n){if(state.money<n){notify("No tienes suficiente dinero.");return false;}state.money-=n;return true;}
function buyHomeGenerator(){if(state.generator)return notify("Ya tienes un generador.");if(!spend(85000))return;state.generator=true;save();openApp("electricity");notify("Generador instalado en tu vivienda.");}
function advance(){state.day++;if(typeof state.blackout!=="boolean")state.blackout=false;state.blackout=Math.random()<0.24;if(state.blackout){log("⚡ Hubo un apagón en tu municipio por déficit de generación.");if(state.generator)log("Tu generador mantuvo la electricidad de tu vivienda.");}else{log("⚡ El servicio eléctrico se mantiene estable.");}state.energy=Math.min(100,state.energy+35);let total=0;state.businesses.forEach(b=>total+=b.income);if(total){state.money+=total;log("Tus negocios generaron "+fmt(total)+".");}if(state.study){state.study.progress++;if(state.study.progress>=state.study.days){state.career.push(state.study.id);let c=courses.find(x=>x.id===state.study.id);log("Terminaste tus estudios de "+c.name+".");state.study=null;notify("¡Carrera completada!");}}let change=Math.floor(Math.random()*21)-10;state.usd=Math.max(250,Math.min(400,state.usd+change));save();notify("Comenzó el día "+state.day+".");}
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
function openBusiness(id){let b=businesses.find(x=>x.id===id);if(!b)return;if(b.touristOnly)return notify("Primero necesitas comprar un terreno en un destino turístico. Esa compra se añadirá en la actualización del sistema turístico.");if(b.provinceOnly&&!b.provinceOnly.includes(state.province))return notify("Este negocio solo está disponible en la provincia indicada en su ficha.");if(b.req&&!state.career.includes(b.req))return notify("Necesitas completar los estudios requeridos.");if(b.id==="finca"&&state.province==="habana")return notify("No puedes abrir una finca rural en La Habana.");if(!spend(b.price))return;state.businesses.push({...b,province:state.province});log("Abriste: "+b.name+" en "+province().name+".");save();notify("¡Negocio abierto! Ganará dinero cada día.");}
function travel(id){let dest=provinces.find(x=>x.id===id);if(!spend(dest.fare))return;if(state.energy<15)return notify("No tienes energía suficiente.");state.energy-=15;state.province=id;log("Viajaste a "+dest.name+" en transporte interprovincial.");save();if(window.updateWorld3D)window.updateWorld3D();notify("Llegaste a "+dest.name+" 🚌");}
 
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
 ["Mi Salud","🏥","health"],["Transporte Cuba","🚌","transport"],["Electricidad Cuba","⚡","electricity"]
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
 }else if(app==="electricity"){
  if(typeof state.blackout!=="boolean")state.blackout=false;
  if(typeof state.generator!=="boolean")state.generator=false;
  appBack("⚡ Sistema eléctrico de Cuba",`<div class="app-card"><b>Estado del servicio</b><h2>${state.blackout&&!state.generator?"🔴 Apagón": "🟢 Servicio eléctrico"}</h2><p>${state.blackout&&!state.generator?"Tu zona está sin corriente. La termoeléctrica está fuera de servicio o no cubre la demanda.":"La red eléctrica está suministrando corriente a tu municipio."}</p><p>Central termoeléctrica: ${state.blackout?"Avería o déficit de generación":"En funcionamiento"}</p></div><div class="app-card"><b>Comprar generador para tu casa</b><p>Respaldo eléctrico independiente para reducir el efecto de los apagones.</p><b>Precio: 85 000 CUP</b><button onclick="buyHomeGenerator()">Comprar generador</button><p>${state.generator?"Ya tienes un generador instalado.": "No tienes respaldo propio."}</p></div><div class="app-card"><b>Red nacional</b><p>Las centrales termoeléctricas producen electricidad que viaja por líneas y subestaciones hasta los municipios. En el mapa puedes visitar la central de demostración.</p></div>`);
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

/* Fincas, producción agrícola y fábricas */
const farmTypes=[
 {id:"viandas",name:"Finca de viandas",small:100000,rate:100,unit:"kg",price:20,products:["viandas"]},
 {id:"frutas",name:"Finca de frutas",small:100000,rate:200,unit:"frutas",products:["piña","naranja","mango","guayaba","fruta bomba","plátano"],prices:{"piña":10,"naranja":3,"mango":5,"guayaba":5,"fruta bomba":2,"plátano":8}},
 {id:"arroz",name:"Finca de arroz",small:200000,rate:25,unit:"kg",price:200,products:["arroz"]},
 {id:"cacao",name:"Finca de cacao",small:150000,rate:20,unit:"kg",price:150,products:["cacao"]},
 {id:"cafe",name:"Finca de café",small:300000,rate:25,unit:"kg",price:230,products:["café"]},
 {id:"tabaco",name:"Finca de tabaco",small:300000,rate:25,unit:"kg",price:250,products:["tabaco"]},
 {id:"cana",name:"Finca de caña de azúcar",small:300000,rate:23,unit:"kg",price:260,products:["caña de azúcar"]}
];
const farmSizes=[
 {id:"pequena",name:"Pequeña",area:.1,mult:1,crops:1},
 {id:"mediana",name:"Mediana",area:.5,mult:2.2,crops:2},
 {id:"grande",name:"Grande",area:1,mult:4.84,crops:3},
 {id:"gigante",name:"Gigante",area:5,mult:10.648,crops:4},
 {id:"enorme",name:"Enorme",area:10,mult:23.4256,crops:6}
];
const factoryTypes=[
 {id:"arroz",name:"Procesadora de arroz",area:1,cost:800000,recipe:"100 kg de arroz → 1 saco de 100 kg (27 000 CUP) o 2 sacos de 50 kg (11 000 CUP cada uno)."},
 {id:"chocolate",name:"Fábrica de chocolate",area:1,cost:1200000,recipe:"Cada barra necesita 0,2 kg de cacao y 0,5 litros de leche. Precio: 300 CUP."},
 {id:"cafe",name:"Fábrica de café",area:1,cost:900000,recipe:"Paquetes: 1 kg = 1 200 CUP; 500 g = 600 CUP; 250 g = 350 CUP. Cada paquete usa 50 g de nylon."},
 {id:"cigarros",name:"Fábrica de cigarros",area:1,cost:1000000,recipe:"1 kg de tabaco → 1 caja de 20 cigarros. Venta: 1 100 CUP; caja de cartón: 30 CUP."},
 {id:"azucar",name:"Fábrica de azúcar",area:1,cost:1100000,recipe:"Receta y precio del azúcar pendientes de definir."},
 {id:"viandas",name:"Procesadora de viandas",area:.5,cost:350000,recipe:"Productos, receta y precios pendientes de definir."},
 {id:"jugos",name:"Fábrica de jugos y conservas",area:.5,cost:400000,recipe:"Productos, receta y precios pendientes de definir."}
];
const finishedPrices={"saco de arroz 100 kg":27000,"saco de arroz 50 kg":11000,"barra de chocolate":300,"paquete de café 1 kg":1200,"paquete de café 500 g":600,"paquete de café 250 g":350,"caja de 20 cigarros":1100};
function farmInit(){if(!state.farms)state.farms=[];if(!state.factories)state.factories=[];if(!state.farmStock)state.farmStock={};}
function farmPrice(f,z){return Math.round(f.small*Math.pow(2.2,farmSizes.findIndex(s=>s.id===z.id)));}
function renderFarms(){
 if(!state)return;farmInit();
 $("farmMarket").innerHTML=`<h3>Comprar fincas</h3><div class="cards">${farmTypes.map(f=>`<div class="item"><b>${f.name}</b><p>Producción base: ${f.rate} ${f.unit}/hora en finca pequeña.</p><div class="farm-size-list">${farmSizes.map(z=>`<button onclick="buyFarm('${f.id}','${z.id}')">${z.name} · ${z.area} km²<br>${fmt(farmPrice(f,z))}</button>`).join("")}</div></div>`).join("")}</div><h3>Fábricas disponibles</h3><div class="cards">${factoryTypes.map(f=>`<div class="item"><b>${f.name}</b><p>Terreno: ${f.area} km² · Construcción: ${fmt(f.cost)}</p><small>${f.recipe}</small></div>`).join("")}</div><p class="notice">Todas las fábricas necesitan electricidad. Si no hay electricidad, no pueden producir.</p>`;
 $("myFarms").innerHTML=(state.farms.length?state.farms.map((f,i)=>{
  const def=farmTypes.find(x=>x.id===f.type),z=farmSizes.find(x=>x.id===f.size),used=(f.factories||[]).reduce((n,id)=>n+(factoryTypes.find(x=>x.id===id)?.area||0),0),crops=f.crops||def.products.slice(0,1);
  return `<div class="item"><b>${def.name} · ${z.name}</b><p>${provinceName(f.province)} · ${z.area} km² · Producción total: ${(def.rate*z.mult).toFixed(1)} ${def.unit}/hora.</p><p>Cultivos: ${crops.join(", ")}</p><p>Terreno usado: ${used} de ${z.area} km².</p>${def.products.length>1?`<label>Selecciona hasta ${z.crops} cultivos</label><select id="farmCrop${i}" multiple size="6">${def.products.map(c=>`<option value="${c}" ${crops.includes(c)?"selected":""}>${c}</option>`).join("")}</select><button onclick="setFarmCrops(${i})">Guardar cultivos</button>`:""}<h4>Construir fábrica en este terreno</h4>${factoryTypes.map(x=>`<button ${used+x.area>z.area?"disabled":""} onclick="buildFactory(${i},'${x.id}')">${x.name} · ${x.area} km² · ${fmt(x.cost)}</button>`).join("")}</div>`;
 }).join(""):"Todavía no tienes fincas. Compra una para comenzar.")+
 (state.factories.length?`<h3>Fábricas construidas</h3>${state.factories.map((f,j)=>{let x=factoryTypes.find(t=>t.id===f.id);return `<div class="item"><b>${x.name}</b><p>${x.recipe}</p>${f.id==="arroz"?`<button onclick="processRice(${j},100)">Producir sacos de 100 kg</button><button onclick="processRice(${j},50)">Producir sacos de 50 kg</button>`:""}${f.id==="cigarros"?`<button onclick="processCigarettes(${j})">Fabricar cajas de cigarros</button>`:""}${f.id==="cafe"?`<button onclick="processCoffee(${j},1000)">Empacar 1 kg</button><button onclick="processCoffee(${j},500)">Empacar 500 g</button><button onclick="processCoffee(${j},250)">Empacar 250 g</button>`:""}${f.id==="chocolate"?`<button onclick="processChocolate(${j})">Fabricar barras (requiere leche y cacao)</button>`:""}</div>`}).join("")}`:"");
 const stocks=Object.keys(state.farmStock).filter(k=>state.farmStock[k]>0);
 $("farmStock").innerHTML=`<div class="item"><b>Electricidad: ${state.gridPower===false?"Desconectada":"Conectada"}</b><button onclick="toggleFactoryPower()">${state.gridPower===false?"Conectar":"Desconectar"} electricidad</button><small>La producción de las fábricas se detiene sin electricidad.</small><button onclick="buyNylon()">Comprar 1 kg de nylon · 200 CUP</button></div>`+(stocks.map(k=>`<div class="item"><b>${k}</b><p>Almacén: ${Number(state.farmStock[k].toFixed(2))}</p><button onclick="sellFarmStock('${k}')">Vender todo</button></div>`).join("")||"<p>El almacén está vacío. Avanza un día para producir.</p>");
}
function buyFarm(type,size){farmInit();const f=farmTypes.find(x=>x.id===type),z=farmSizes.find(x=>x.id===size);if(!f||!z)return;const cost=farmPrice(f,z);if(!spend(cost))return;state.farms.push({type,size,province:state.province,crops:f.products.slice(0,1),factories:[]});log("Compraste "+f.name+" ("+z.name+").");save();renderFarms();notify("¡Finca comprada!");}
function setFarmCrops(i){const f=state.farms[i],d=farmTypes.find(x=>x.id===f.type),z=farmSizes.find(x=>x.id===f.size),el=$("farmCrop"+i),selected=Array.from(el.selectedOptions).map(x=>x.value);if(!selected.length||selected.length>z.crops)return notify("Selecciona entre 1 y "+z.crops+" cultivos.");f.crops=selected;save();renderFarms();}
function buildFactory(i,id){farmInit();const farm=state.farms[i],x=factoryTypes.find(t=>t.id===id),z=farmSizes.find(t=>t.id===farm.size);if(!farm||!x||!z)return;const used=farm.factories.reduce((n,k)=>n+(factoryTypes.find(t=>t.id===k)?.area||0),0);if(used+x.area>z.area)return notify("No hay suficiente terreno libre.");if(!spend(x.cost))return;farm.factories.push(id);state.factories.push({id,farm:i,province:farm.province});log("Construiste "+x.name+".");save();renderFarms();notify("Fábrica construida.");}
function toggleFactoryPower(){farmInit();state.gridPower=state.gridPower===false;save();renderFarms();}
function farmProductionDay(){farmInit();state.farms.forEach(f=>{const d=farmTypes.find(x=>x.id===f.type),z=farmSizes.find(x=>x.id===f.size),crops=f.crops||d.products.slice(0,1),total=d.rate*z.mult*24,each=total/Math.max(1,crops.length);crops.forEach(c=>state.farmStock[c]=(state.farmStock[c]||0)+each);});}
function sellFarmStock(product){farmInit();const amount=state.farmStock[product]||0;if(amount<=0)return;const d=farmTypes.find(x=>x.products.includes(product));const price=d?(d.prices?.[product]??d.price):finishedPrices[product];if(!price)return notify("Todavía no tiene precio de venta.");const total=Math.floor(amount*price);state.money+=total;state.farmStock[product]=0;log("Vendiste "+amount.toFixed(2)+" "+product+" por "+fmt(total)+".");save();renderFarms();notify("Venta realizada: "+fmt(total));}
function processRice(j,bag){farmInit();if(state.gridPower===false)return notify("La fábrica no tiene electricidad.");const f=state.factories[j];if(!f||f.id!=="arroz")return;const kg=Math.floor((state.farmStock.arroz||0)/100)*100;if(kg<100)return notify("Necesitas al menos 100 kg de arroz.");const count=kg/bag,product=bag===100?"saco de arroz 100 kg":"saco de arroz 50 kg";state.farmStock.arroz-=kg;state.farmStock[product]=(state.farmStock[product]||0)+count;log("Procesaste "+kg+" kg de arroz.");save();renderFarms();}
function processCigarettes(j){farmInit();if(state.gridPower===false)return notify("La fábrica no tiene electricidad.");const f=state.factories[j];if(!f||f.id!=="cigarros")return;const kg=Math.floor(state.farmStock.tabaco||0);if(!kg)return notify("No tienes tabaco en el almacén.");const cost=kg*30;if(!spend(cost))return;state.farmStock.tabaco-=kg;state.farmStock["caja de 20 cigarros"]=(state.farmStock["caja de 20 cigarros"]||0)+kg;log("Fabricaste "+kg+" cajas de cigarros.");save();renderFarms();}
function processCoffee(j,grams){farmInit();if(state.gridPower===false)return notify("La fábrica no tiene electricidad.");const f=state.factories[j];if(!f||f.id!=="cafe")return;const kg=grams/1000;if((state.farmStock["café"]||0)<kg)return notify("No tienes suficiente café en grano.");if((state.farmStock.nylon||0)<.05)return notify("Necesitas 50 g de nylon por paquete; compra nylon primero.");state.farmStock["café"]-=kg;state.farmStock.nylon-=.05;const product="paquete de café "+(grams===1000?"1 kg":grams+" g");state.farmStock[product]=(state.farmStock[product]||0)+1;log("Empacaste "+product+".");save();renderFarms();}
function buyNylon(){farmInit();if(!spend(200))return;state.farmStock.nylon=(state.farmStock.nylon||0)+1;log("Compraste 1 kg de nylon.");save();renderFarms();}
function processChocolate(j){farmInit();if(state.gridPower===false)return notify("La fábrica no tiene electricidad.");const f=state.factories[j];if(!f||f.id!=="chocolate")return;const bars=Math.floor(Math.min((state.farmStock.cacao||0)/.2,(state.farmStock.leche||0)/.5));if(!bars)return notify("Necesitas cacao y leche: 0,2 kg y 0,5 litros por barra.");state.farmStock.cacao-=bars*.2;state.farmStock.leche-=bars*.5;state.farmStock["barra de chocolate"]=(state.farmStock["barra de chocolate"]||0)+bars;log("Fabricaste "+bars+" barras de chocolate.");save();renderFarms();}
const originalAdvanceForFarms=advance;
advance=function(){farmInit();originalAdvanceForFarms();farmProductionDay();save();renderFarms();};
const originalStartForFarms=start;
start=function(){originalStartForFarms();farmInit();save();renderFarms();};
const originalRenderForFarms=render;
render=function(){originalRenderForFarms();if(state){farmInit();renderFarms();}};

