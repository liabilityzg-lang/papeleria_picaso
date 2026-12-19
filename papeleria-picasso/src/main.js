/* ==================================================================
   PAPELERÍA PICASSO · demo de portafolio · equivale a src/main.js
   100 % Vanilla JS. El CSS se inyecta desde aquí (sección 2).
   Secciones: 1 Datos · 2 CSS · 3 Utilidades · 4 Iconos e ilustraciones
   5 Estado · 6 Estructura HTML · 7 Avisos y cabecera · 8 Buscador
   9 Banners · 10 Catálogo · 11 Bolsa · 12 Encuadernaciones
   13 Cita y ticket · 14 Footer y FAQ · 15 Eventos · 16 Arranque
   ================================================================== */
(function () {
  'use strict';

  /* =================== 1. DATOS Y CONFIGURACIÓN =================== */

  var INK = '#36564A';          // color de línea de las ilustraciones
  var W = '#FFFFFF';
  // Tintes pastel para las piezas de color de cada ilustración y para el fondo de la miniatura
  var TINTS = ['#CFE0D5', '#F3D9D4', '#F4E7B8', '#D8E6EE', '#E3DDF0', '#F6DEC8'];
  var TINTS_BG = ['#EEF4EF', '#FAEEEB', '#FBF5DC', '#EAF1F6', '#F1EEF8', '#FBEFE3'];

  // Categorías del catálogo (la pestaña «Todo» se añade aparte)
  var CATS = [
    { id: 'planners', name: 'Planners', icon: 'planner' },
    { id: 'encuadernacion', name: 'Encuadernación', icon: 'spiral' },
    { id: 'hojas', name: 'Hojas y cuadernos', icon: 'notebook' },
    { id: 'escolar', name: 'Escolar', icon: 'pencils' },
    { id: 'regalo', name: 'Regalo', icon: 'gift' },
    { id: 'prensa', name: 'Prensa', icon: 'news' }
  ];

  // 25 productos precargados. «art» = ilustración SVG, «tint» = índice de color pastel
  var PRODUCTS = [
    { id: 'p01', cat: 'planners', name: 'Planner semanal Salvia 2027', desc: 'Una semana en dos páginas, tapa blanda y hojas de notas.', price: 14.90, art: 'planner', tint: 0 },
    { id: 'p02', cat: 'planners', name: 'Agenda diaria Bosque 2027', desc: 'Un día por página con marcador de cinta.', price: 12.50, art: 'agenda', tint: 3 },
    { id: 'p03', cat: 'planners', name: 'Calendario de pared mensual', desc: 'Formato A3 con espacio para anotar citas del mes.', price: 9.90, art: 'wallcal', tint: 2 },
    { id: 'p04', cat: 'planners', name: 'Cuaderno punteado A5 (bullet journal)', desc: 'Papel de 100 g que no traspasa, 160 páginas.', price: 11.95, art: 'dotted', tint: 4 },
    { id: 'p05', cat: 'encuadernacion', name: 'Espirales metálicas, pack 10', desc: 'Diámetros surtidos de 8 a 25 mm para encuadernar en casa.', price: 4.50, art: 'spiral', tint: 5 },
    { id: 'p06', cat: 'encuadernacion', name: 'Tapas transparentes A4, pack 25', desc: 'Acetato de 150 micras, cristal y sin brillos.', price: 6.90, art: 'covers', tint: 3 },
    { id: 'p07', cat: 'encuadernacion', name: 'Canutillos surtidos, pack 20', desc: 'Para trabajos de hasta 150 hojas.', price: 3.80, art: 'combs', tint: 1 },
    { id: 'p08', cat: 'hojas', name: 'Cuaderno papel blanco A4, 80 hojas', desc: 'Sin rayas, papel de 90 g, ideal para dibujar y esquemas.', price: 2.95, art: 'notebook', tint: 2 },
    { id: 'p09', cat: 'hojas', name: 'Cuaderno milimetrado 1×1 mm A4', desc: 'Cuadrícula de 1 mm con ejes resaltados cada centímetro.', price: 3.40, art: 'graph', tint: 0 },
    { id: 'p10', cat: 'hojas', name: 'Folios A4 80 g, paquete 500', desc: 'Papel blanco para impresora y fotocopiadora.', price: 5.95, art: 'ream', tint: 3 },
    { id: 'p11', cat: 'hojas', name: 'Bloc cuadriculado 5×5 A5', desc: 'Tapa de cartón, 80 hojas microperforadas.', price: 1.95, art: 'pad', tint: 4 },
    { id: 'p12', cat: 'hojas', name: 'Cuaderno tapa dura A5 rayado', desc: 'Con goma elástica y 192 páginas cosidas.', price: 4.75, art: 'hardbook', tint: 5 },
    { id: 'p13', cat: 'hojas', name: 'Cuaderno de dibujo A4 sin rayas', desc: 'Papel de 130 g para lápiz, carboncillo y rotulador.', price: 3.25, art: 'sketch', tint: 1 },
    { id: 'p14', cat: 'escolar', name: 'BIC Cristal azul', desc: 'El bolígrafo de siempre, punta media de 1 mm.', price: 0.60, art: 'pen', tint: 3 },
    { id: 'p15', cat: 'escolar', name: 'BIC Cristal, pack 4 colores', desc: 'Azul, negro, rojo y verde en un mismo estuche.', price: 2.10, art: 'pens4', tint: 1 },
    { id: 'p16', cat: 'escolar', name: 'Lápices HB, caja 12', desc: 'Madera certificada, mina resistente a la rotura.', price: 3.20, art: 'pencils', tint: 2 },
    { id: 'p17', cat: 'escolar', name: 'Goma de borrar blanca', desc: 'Borra limpio sin manchar ni rasgar el papel.', price: 0.50, art: 'eraser', tint: 4 },
    { id: 'p18', cat: 'escolar', name: 'Rotuladores 12 colores', desc: 'Punta gruesa y tinta lavable.', price: 4.60, art: 'markers', tint: 5 },
    { id: 'p19', cat: 'escolar', name: 'Carpeta de anillas A4', desc: 'Dos anillas, lomo de 40 mm y bolsillo interior.', price: 3.90, art: 'folder', tint: 0 },
    { id: 'p20', cat: 'regalo', name: 'Set de papelería Peonía', desc: 'Libreta, bolígrafo y notas adhesivas en caja de regalo.', price: 12.90, art: 'gift', tint: 1 },
    { id: 'p21', cat: 'regalo', name: 'Caja de lápices de colores, 36', desc: 'Colores intensos en estuche de cartón.', price: 8.50, art: 'crayons', tint: 2 },
    { id: 'p22', cat: 'regalo', name: 'Sello y libreta kraft', desc: 'Para personalizar tus cartas y paquetes.', price: 7.50, art: 'stamp', tint: 5 },
    { id: 'p23', cat: 'prensa', name: 'Prensa del día (reserva)', desc: 'Te guardamos tu diario con tu nombre hasta las 14:00.', price: 1.60, art: 'news', tint: 3 },
    { id: 'p24', cat: 'prensa', name: 'Revista semanal', desc: 'Actualidad y reportajes, reservada para el sábado.', price: 2.50, art: 'magazine', tint: 1 },
    { id: 'p25', cat: 'prensa', name: 'Pasatiempos y sudokus', desc: 'Crucigramas, sopas de letras y sudokus por niveles.', price: 1.95, art: 'puzzle', tint: 0 }
  ];

  // Tarifas del configurador de encuadernación (editables)
  var BIND = {
    sizes: {
      A4: { label: 'A4', dim: '210 × 297 mm', mult: 1, bn: 0.05, color: 0.20 },
      A5: { label: 'A5', dim: '148 × 210 mm', mult: 0.85, bn: 0.04, color: 0.15 },
      A3: { label: 'A3', dim: '297 × 420 mm', mult: 1.6, bn: 0.12, color: 0.45 }
    },
    types: {
      espiral: { label: 'Espiral', base: 2.20, perSheet: 0.006, max: 250, note: 'Se abre 360°, la más popular' },
      canutillo: { label: 'Canutillo', base: 1.60, perSheet: 0.005, max: 150, note: 'Económico, hasta 150 hojas' },
      grapa: { label: 'Grapa', base: 0.50, perSheet: 0, max: 40, note: 'Rápida, hasta 40 hojas' },
      termica: { label: 'Térmica', base: 3.20, perSheet: 0.004, max: 300, note: 'Lomo pegado, aspecto de libro' }
    },
    covers: {
      transparente: { label: 'Transparente', price: 0.90, note: 'Acetato + cartulina trasera' },
      cartulina: { label: 'Cartulina', price: 0.70, note: 'Color a elegir en tienda' },
      dura: { label: 'Tapa dura', price: 3.90, note: 'Cartón forrado, muy resistente' }
    }
  };

  // Horario partido de la tienda, en minutos desde medianoche
  var CLOSED_DAYS = ['12-25', '01-01', '01-06'];   // festivos (MM-DD)
  var MORNING_ONLY = ['12-24', '12-31'];            // solo abrimos por la mañana
  var DOW = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  var DOWL = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var MON = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  var MONL = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  // Avisos de la barra superior
  var NOTICES = [
    { ico: 'news', txt: 'Prensa del día: ya han llegado los diarios. Resérvalo y recógelo sin colas.' },
    { ico: 'bell', txt: 'Aviso de barrio: el 24 y el 31 de diciembre abrimos solo por la mañana. Cerrado el 25, el 1 y el 6.' },
    { ico: 'spiral', txt: 'Oposiciones: encuadernamos tu temario en el día. Sube el archivo y elige tu formato.' },
    { ico: 'gift', txt: 'Regalos de Reyes: papel de envolver gratis con cualquier artículo de la sección Regalo.' }
  ];

  // Banners de temporada rotativos
  var BANNERS = [
    { kicker: 'Vuelta a la rutina', title: 'Planners y agendas 2027 ya en tienda', text: 'Elige tu formato y recógelo a tu hora, sin colas.', cta: 'Ver planners', go: 'cat:planners', art: 'planner', tint: 0 },
    { kicker: 'Oposiciones y universidad', title: 'Tu temario, encuadernado en el día', text: 'Sube el archivo, escoge espiral o térmica y te lo dejamos listo.', cta: 'Configurar encuadernación', go: 'id:encuadernacion', art: 'spiral', tint: 3 },
    { kicker: 'Reyes', title: 'Envoltorio de regalo gratis', text: 'Con cualquier artículo de la sección Regalo, hasta el 5 de enero.', cta: 'Ver regalos', go: 'cat:regalo', art: 'gift', tint: 1 },
    { kicker: 'Prensa de barrio', title: 'Reserva tu periódico del día', text: 'Lo guardamos con tu nombre hasta las 14:00.', cta: 'Ver prensa', go: 'cat:prensa', art: 'news', tint: 2 }
  ];

  var REVIEWS = [
    { name: 'Marta R.', tag: 'Opositora', stars: 5, text: 'Me encuadernaron 600 páginas de temario en espiral en una tarde y a un precio que no encuentro en otro sitio. Reservé la hora y no esperé ni un minuto.' },
    { name: 'Don Evaristo G.', tag: 'Vecino del barrio', stars: 5, text: 'Me guardan el periódico todas las mañanas y me preguntan por la familia. Da gusto que te traten así.' },
    { name: 'Lucía P.', tag: 'Estudiante de Arquitectura', stars: 5, text: 'Cuaderno milimetrado, tapas duras y mis láminas en A3 sin sorpresas. El configurador me ayudó a calcular el coste antes de ir.' },
    { name: 'Jaime T.', tag: 'Opositor', stars: 4, text: 'Muy práctico poder elegir franja y recoger sin cola. Me gustaría que abrieran también los domingos, pero se agradece el trato.' },
    { name: 'Carmen V.', tag: 'Madre de dos escolares', stars: 5, text: 'Lista de material escolar resuelta en una sola recogida. Me lo tenían todo preparado en una bolsa con el nombre.' }
  ];

  var FAQS = [
    { q: '¿Cómo funciona la recogida sin colas?', a: 'Rellenas tu bolsa, eliges día y franja de 30 minutos y recibes un ticket con tu código. A tu hora, lo presentas en el mostrador y te entregamos el pedido ya preparado.' },
    { q: '¿Cuánto cuesta encuadernar?', a: 'Depende del tamaño, el número de páginas, el color, el tipo de encuadernación y las tapas. El configurador te da un precio aproximado al momento. Una grapa en A4 empieza en 0,50 € y la confirmación final se hace en tienda.' },
    { q: '¿Puedo reservar el periódico del día?', a: 'Sí. Añade «Prensa del día» a tu bolsa y lo guardamos con tu nombre hasta las 14:00. Si lo recoges a diario, pregúntanos por la reserva fija.' },
    { q: '¿Qué formatos de archivo aceptáis?', a: 'PDF es lo más seguro. También aceptamos Word, ODT, TXT y fotos en JPG o PNG. En esta demo la subida es simulada y solo estima el número de páginas.' },
    { q: '¿Se paga online?', a: 'No. Pagas en tienda al recoger, en efectivo, con tarjeta o con Bizum.' },
    { q: '¿Puedo cambiar o anular mi hora?', a: 'Llámanos o escríbenos con tu código. En esta demo, las reservas se guardan solo en este navegador y puedes empezar de nuevo desde el pie de página.' }
  ];

  var KEYS = { bag: 'pic_bolsa_v1', slots: 'pic_franjas_v1', notif: 'pic_avisos_v1', ticket: 'pic_ticket_v1', seeded: 'pic_semilla_v1' };

  /* =================== 2. CSS (se inyecta con <style>) =================== */

  var CSS = `
:root{
  --bg:#FAF8F3; --surface:#FFFFFF; --ink:#25302B; --muted:#5B6860;
  --line:#E3E0D5; --line-strong:#CBC8B8;
  --brand:#4A6F5C; --brand-deep:#36564A; --brand-ink:#2B4639; --brand-soft:#DCE8E0; --brand-tint:#EEF4EF;
  --rose:#F3D9D4; --butter:#F4E7B8; --sky:#D8E6EE; --lilac:#E3DDF0; --peach:#F6DEC8;
  --danger:#A4503A; --danger-soft:#F8E6E1; --ok:#3F7A57;
  --radius:18px; --shadow-sm:0 1px 2px rgba(37,48,43,.06),0 2px 8px rgba(37,48,43,.05);
  --shadow:0 10px 34px rgba(37,48,43,.11); --ease:cubic-bezier(.2,.7,.2,1);
  --font:'Plus Jakarta Sans',Inter,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;
  --hh:84px;
  color-scheme:light;
}
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--font);font-size:16px;line-height:1.55;-webkit-font-smoothing:antialiased;overflow-x:hidden}
body.noscroll{overflow:hidden}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);z-index:10;background:var(--bg)}
h1,h2,h3,h4,p,ul,dl,dd{margin:0;padding:0}
ul{list-style:none}
h1,h2,h3{text-wrap:balance}
button,input{font:inherit;color:inherit}
button{cursor:pointer}
a{color:inherit}
svg{display:block;max-width:100%}
.ic{flex:none}
.s-th svg,.lt svg,.ti svg{width:100%;height:100%}
.sr-only{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
:focus-visible{outline:3px solid var(--brand-deep);outline-offset:3px}
.wrap{width:100%;max-width:1180px;margin:0 auto;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
.skip{position:absolute;left:12px;top:-70px;background:var(--brand-deep);color:#fff;padding:10px 16px;border-radius:10px;z-index:200;text-decoration:none;font-weight:700;transition:top .2s var(--ease)}
.skip:focus{top:calc(8px + env(safe-area-inset-top,0px))}

/* Botones */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1.5px solid transparent;border-radius:12px;padding:10px 18px;font-weight:700;line-height:1.2;text-decoration:none;transition:transform .2s var(--ease),background-color .2s,box-shadow .2s,border-color .2s,color .2s}
.btn:active{transform:translateY(1px) scale(.99)}
.btn-primary{background:var(--brand);color:#fff;box-shadow:0 6px 16px rgba(74,111,92,.24)}
.btn-primary:hover{background:var(--brand-deep);transform:translateY(-1px);box-shadow:0 10px 22px rgba(54,86,74,.28)}
.btn-secondary{background:#fff;border-color:var(--line-strong);color:var(--ink)}
.btn-secondary:hover{background:var(--brand-tint);border-color:var(--brand);transform:translateY(-1px)}
.btn-soft{background:var(--brand-soft);color:var(--brand-ink)}
.btn-soft:hover{background:#cfe0d5}
.btn-lg{padding:14px 24px;font-size:1rem}
.btn-block{width:100%}
.btn[disabled]{opacity:.55;cursor:not-allowed;transform:none;box-shadow:none}
.link-btn{background:none;border:0;padding:0;font-weight:700;color:var(--brand-deep);text-decoration:underline;text-underline-offset:3px}
.link-btn:hover{color:var(--brand-ink)}
.icon-btn{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:12px;border:1.5px solid var(--line-strong);background:#fff;transition:background-color .2s,border-color .2s,transform .2s var(--ease)}
.icon-btn:hover{background:var(--brand-tint);border-color:var(--brand)}

/* Barra de avisos */
.notif{background:var(--brand-ink);color:#F4F2EA;font-size:.8125rem}
.notif-in{display:flex;align-items:center;gap:10px;min-height:42px;padding-top:6px;padding-bottom:6px}
.notif-txt{flex:1;min-width:0;animation:fadeIn .45s var(--ease)}
.notif-ctl{display:flex;align-items:center;gap:2px;flex:none}
.notif-ctl button{display:grid;place-items:center;width:32px;height:32px;border:0;border-radius:8px;background:transparent;color:#fff;transition:background-color .2s}
.notif-ctl button:hover{background:rgba(255,255,255,.14)}
.notif :focus-visible{outline-color:#fff}
.notif-n{font-variant-numeric:tabular-nums;opacity:.85;padding:0 4px}

/* Cabecera */
.hdr{position:sticky;top:env(safe-area-inset-top,0px);z-index:20;background:rgba(250,248,243,.95);-webkit-backdrop-filter:saturate(1.2) blur(10px);backdrop-filter:saturate(1.2) blur(10px);border-bottom:1px solid var(--line)}
.hdr-in{display:flex;align-items:center;gap:14px;padding-top:10px;padding-bottom:10px;flex-wrap:wrap}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;flex:none}
.brand svg{transition:transform .35s var(--ease)}
.brand:hover svg{transform:rotate(-6deg) scale(1.05)}
.wm{display:flex;flex-direction:column;line-height:1}
.wm1{font-size:.6875rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.wm2{font-size:1.375rem;font-weight:800;letter-spacing:-.03em;color:var(--brand-deep);margin-top:2px}
.nav{display:flex;gap:2px;margin-left:8px}
.nav a,.mnav a{position:relative;text-decoration:none;font-weight:600;padding:9px 12px;border-radius:10px;color:var(--ink);transition:background-color .2s,color .2s}
.nav a:hover{background:var(--brand-tint)}
.nav a[aria-current="true"]{color:var(--brand-deep);background:var(--brand-soft)}
.search{position:relative;flex:1 1 260px;max-width:380px;margin-left:auto}
.search input{width:100%;height:44px;border-radius:999px;border:1.5px solid var(--line-strong);background:#fff;padding:0 16px 0 42px;transition:border-color .2s,box-shadow .2s}
.search input:focus{border-color:var(--brand);box-shadow:0 0 0 4px rgba(74,111,92,.14);outline:none}
.search input:focus-visible{outline:none}
.s-ico{position:absolute;left:14px;top:12px;color:var(--muted);pointer-events:none}
.s-res{position:absolute;left:0;top:calc(100% + 8px);width:max(100%,430px);max-width:calc(100vw - 32px);background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow);padding:8px;max-height:min(70vh,460px);overflow:auto;z-index:40;animation:pop .22s var(--ease)}
.s-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:8px;padding:4px;border-radius:12px}
.s-row:hover{background:var(--brand-tint)}
.s-go{display:flex;align-items:center;gap:12px;min-width:0;background:none;border:0;text-align:left;padding:6px;border-radius:10px}
.s-th{width:44px;height:44px;border-radius:10px;flex:none;display:grid;place-items:center;padding:6px;background:var(--tint)}
.s-nm{min-width:0}
.s-nm strong{display:block;font-size:.9375rem;line-height:1.3}
.s-nm span{font-size:.8125rem;color:var(--muted)}
.s-price{font-weight:700;font-variant-numeric:tabular-nums;font-size:.9375rem}
.s-add{width:38px;height:38px;border-radius:10px;border:0;background:var(--brand);color:#fff;display:grid;place-items:center;transition:background-color .2s,transform .2s var(--ease)}
.s-add:hover{background:var(--brand-deep);transform:scale(1.06)}
.s-empty{padding:16px;color:var(--muted);font-size:.9375rem}
.s-head{padding:6px 10px 4px;font-size:.75rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.bagbtn{position:relative}
.bagbtn.bump{animation:bump .45s var(--ease)}
.badge{position:absolute;top:-6px;right:-6px;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:var(--brand);color:#fff;font-size:.75rem;font-weight:800;display:grid;place-items:center;border:2px solid var(--bg);font-variant-numeric:tabular-nums}
.badge[data-n="0"]{background:var(--line-strong);color:var(--ink)}
.burger{display:none}
.mnav{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s var(--ease)}
.mnav.open{grid-template-rows:1fr}
.mnav-in{overflow:hidden;min-height:0}
.mnav ul{display:flex;flex-direction:column;gap:4px;padding:4px 0 14px}
.mnav a{display:block;padding:12px 14px;font-size:1.0625rem}
.mnav a[aria-current="true"]{background:var(--brand-soft);color:var(--brand-deep)}
.mnav:not(.open) a{visibility:hidden}

/* Secciones */
.sec{padding-top:clamp(44px,7vw,88px);padding-bottom:clamp(44px,7vw,88px);scroll-margin-top:calc(var(--hh) + 8px)}
.sec-alt{background:var(--brand-tint);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.sec-head{display:flex;flex-direction:column;gap:10px;max-width:680px;margin-bottom:clamp(22px,4vw,36px)}
.eyebrow{font-size:.8125rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--brand)}
.sec-head h2,.h2{font-size:clamp(1.65rem,3.4vw,2.35rem);font-weight:800;letter-spacing:-.03em;line-height:1.12}
.sub{color:var(--muted);font-size:1.0625rem;max-width:62ch}
.arrive .sec-head{animation:rise .6s var(--ease)}

/* Hero */
.hero{padding-top:clamp(28px,5vw,64px);padding-bottom:clamp(20px,4vw,40px);scroll-margin-top:calc(var(--hh) + 8px)}
.hero-in{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:clamp(24px,4vw,56px);align-items:center}
.hero h1{font-size:clamp(2.15rem,5.2vw,3.7rem);font-weight:800;letter-spacing:-.04em;line-height:1.04;margin:14px 0 18px}
.mark{background:linear-gradient(transparent 60%,var(--butter) 60%);padding:0 .08em}
.lead{font-size:clamp(1.0625rem,1.6vw,1.25rem);color:var(--muted);max-width:52ch}
.cta{display:flex;flex-wrap:wrap;gap:12px;margin:28px 0 22px}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chips li{background:#fff;border:1px solid var(--line);border-radius:999px;padding:6px 14px;font-size:.875rem;font-weight:600;color:var(--brand-ink)}
.rise{animation:rise .7s var(--ease) both}
.hero-art{position:relative;max-width:520px;width:100%;justify-self:center}
.hero-art svg{width:100%;height:auto;filter:drop-shadow(0 18px 30px rgba(37,48,43,.10))}
.float{position:absolute;display:flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:9px 14px;font-weight:700;font-size:.8125rem;box-shadow:var(--shadow);animation:float 6s ease-in-out infinite}
.float svg{width:18px;height:18px;color:var(--brand)}
.float.f1{left:-2%;bottom:14%}
.float.f2{right:0;top:8%;animation-delay:-3s}

/* Banners */
.bn{position:relative;border-radius:26px;overflow:hidden;border:1px solid var(--line)}
.bn-track{display:grid}
.bn-slide{grid-area:1/1;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:center;padding:clamp(22px,4vw,40px) clamp(20px,4vw,44px) 68px;background:var(--bgc);opacity:0;visibility:hidden;transition:opacity .6s var(--ease),visibility .6s}
.bn-slide.on{opacity:1;visibility:visible}
.bn-slide h3{font-size:clamp(1.35rem,3vw,2rem);font-weight:800;letter-spacing:-.03em;line-height:1.12;margin:6px 0 8px}
.bn-slide p.t{color:var(--ink);opacity:.8;max-width:46ch;margin-bottom:18px}
.bn-k{font-size:.75rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--brand-ink)}
.bn-art{width:clamp(96px,16vw,170px);transform:rotate(-6deg);transition:transform .8s var(--ease)}
.bn-slide.on .bn-art{transform:rotate(4deg)}
.bn-ctl{position:absolute;left:clamp(20px,4vw,44px);right:clamp(20px,4vw,44px);bottom:16px;display:flex;align-items:center;gap:6px}
.bn-ctl button{display:grid;place-items:center;width:36px;height:36px;border-radius:10px;border:1.5px solid rgba(37,48,43,.22);background:rgba(255,255,255,.7);transition:background-color .2s}
.bn-ctl button:hover{background:#fff}
.dots{display:flex;gap:4px;margin:0 6px}
.dots button{width:36px;height:36px;border:0;background:transparent;display:grid;place-items:center}
.dots button::after{content:"";width:10px;height:10px;border-radius:999px;background:rgba(37,48,43,.28);transition:width .3s var(--ease),background-color .3s}
.dots button[aria-current="true"]::after{width:26px;background:var(--brand-deep)}

/* Propuesta de valor */
.vals{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;background:#fff;border:1px solid var(--line);border-radius:22px;padding:clamp(18px,3vw,28px);margin-top:clamp(22px,4vw,36px)}
.val{display:flex;flex-direction:column;gap:10px;min-width:0}
.val-ic{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:var(--brand-soft);color:var(--brand-deep);transition:transform .3s var(--ease)}
.val:hover .val-ic{transform:translateY(-3px) rotate(-4deg)}
.val strong{font-size:1.0625rem;letter-spacing:-.01em}
.val span.d{color:var(--muted);font-size:.9375rem}

/* Catálogo */
.cat-top{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap}
.cat-top .sec-head{margin-bottom:0}
.count{font-weight:700;color:var(--brand-deep);background:var(--brand-soft);padding:6px 14px;border-radius:999px;font-size:.875rem;font-variant-numeric:tabular-nums}
.tabs{display:flex;gap:8px;overflow-x:auto;padding:22px 2px 14px;scrollbar-width:thin}
.tab{white-space:nowrap;display:inline-flex;align-items:center;gap:8px;padding:8px 16px 8px 10px;border-radius:999px;border:1.5px solid var(--line-strong);background:#fff;font-weight:700;color:var(--ink);transition:background-color .2s,border-color .2s,color .2s,transform .2s var(--ease)}
.tab .ti{width:26px;height:26px;border-radius:50%;background:var(--brand-tint);display:grid;place-items:center;padding:3px}
.tab:hover{border-color:var(--brand);transform:translateY(-1px)}
.tab[aria-selected="true"]{background:var(--brand);border-color:var(--brand);color:#fff}
.tab[aria-selected="true"] .ti{background:rgba(255,255,255,.9)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:18px}
.card{position:relative;display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;transition:transform .3s var(--ease),box-shadow .3s var(--ease),border-color .3s;animation:pop .5s var(--ease) both;animation-delay:calc(var(--i) * 24ms)}
.card:hover{transform:translateY(-4px);box-shadow:var(--shadow);border-color:var(--line-strong)}
.card.flash{outline:3px solid var(--brand);outline-offset:3px}
.thumb{position:relative;aspect-ratio:4/3;background:var(--bgt);display:grid;place-items:center}
.thumb svg{width:58%;height:auto;transition:transform .45s var(--ease)}
.card:hover .thumb svg{transform:scale(1.07) rotate(-3deg)}
.inbag{position:absolute;top:10px;right:10px;background:var(--brand-deep);color:#fff;border-radius:999px;padding:3px 10px;font-size:.75rem;font-weight:800}
.catlabel{position:absolute;left:10px;top:10px;background:rgba(255,255,255,.85);border-radius:999px;padding:3px 10px;font-size:.6875rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--brand-ink)}
.card-b{display:flex;flex-direction:column;gap:6px;padding:16px;flex:1}
.card h3{font-size:1rem;line-height:1.3;letter-spacing:-.01em}
.card .desc{font-size:.875rem;color:var(--muted);flex:1}
.card-f{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px}
.price{font-weight:800;font-size:1.125rem;font-variant-numeric:tabular-nums;letter-spacing:-.02em}
.btn-add{padding:8px 14px;font-size:.9375rem}

/* Encuadernaciones */
.bind-grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:24px;align-items:start}
.panel{background:#fff;border:1px solid var(--line);border-radius:22px;padding:clamp(16px,3vw,26px)}
.stack{display:flex;flex-direction:column;gap:20px}
.panel h3{font-size:1.125rem;font-weight:800;letter-spacing:-.02em;margin-bottom:4px}
fieldset{border:0;padding:0;margin:0;min-width:0}
legend{font-weight:700;padding:0;margin-bottom:10px}
.hint{font-size:.875rem;color:var(--muted)}
.opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:10px}
.opt{position:relative;display:block}
.opt input{position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0;cursor:pointer}
.opt .box{display:flex;flex-direction:column;gap:2px;height:100%;padding:12px 14px;border:1.5px solid var(--line-strong);border-radius:14px;background:#fff;transition:border-color .2s,background-color .2s,box-shadow .2s,transform .2s var(--ease)}
.opt .box b{font-weight:700}
.opt .box small{color:var(--muted);font-size:.8125rem;line-height:1.35}
.opt:hover .box{border-color:var(--brand);transform:translateY(-1px)}
.opt input:checked+.box{border-color:var(--brand);background:var(--brand-tint);box-shadow:0 0 0 1px var(--brand) inset}
.opt input:focus-visible+.box{outline:3px solid var(--brand-deep);outline-offset:3px}
.drop{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:26px 16px;border:2px dashed var(--line-strong);border-radius:18px;background:var(--bg);transition:border-color .2s,background-color .2s,transform .2s var(--ease)}
.drop:hover,.drop.drag{border-color:var(--brand);background:var(--brand-tint)}
.drop.drag{transform:scale(1.01)}
.drop:focus-within{outline:3px solid var(--brand-deep);outline-offset:3px}
.drop-ic{width:48px;height:48px;border-radius:14px;background:var(--brand-soft);color:var(--brand-deep);display:grid;place-items:center}
.drop input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.drop input:focus{outline:none}
.fileok{display:flex;align-items:center;gap:12px;margin-top:12px;padding:12px 14px;background:var(--brand-tint);border:1px solid var(--brand-soft);border-radius:14px}
.fileok>div{flex:1;min-width:0}
.fileok strong{display:block;overflow-wrap:anywhere}
.fileok span{font-size:.8125rem;color:var(--muted)}
.fileok svg{color:var(--ok)}
.num-row{display:flex;flex-wrap:wrap;gap:20px}
.num-row .field{flex:1 1 200px}
.step{display:inline-flex;border:1.5px solid var(--line-strong);border-radius:12px;overflow:hidden;background:#fff}
.step button{width:44px;height:44px;border:0;background:var(--brand-tint);display:grid;place-items:center;transition:background-color .2s}
.step button:hover{background:var(--brand-soft)}
.step input{width:76px;height:44px;border:0;text-align:center;font-weight:700;font-variant-numeric:tabular-nums;background:#fff}
.step input:focus{outline:3px solid var(--brand-deep);outline-offset:-3px}
.sum{position:sticky;top:calc(var(--hh) + 16px)}
.sum-rows{margin:12px 0}
.row{display:flex;justify-content:space-between;gap:14px;padding:9px 0;border-bottom:1px dashed var(--line-strong);font-size:.9375rem}
.row span:first-child{color:var(--muted)}
.row b{font-variant-numeric:tabular-nums;text-align:right}
.total{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:14px 0}
.total span{font-weight:700}
.total strong{font-size:1.9rem;font-weight:800;letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:var(--brand-deep)}
.note{font-size:.8125rem;color:var(--muted);margin-top:12px}
.errs{display:flex;flex-direction:column;gap:6px;margin:10px 0}
.errs li{display:flex;gap:8px;align-items:flex-start;background:var(--danger-soft);color:var(--danger);border-radius:10px;padding:8px 12px;font-size:.875rem;font-weight:600}
.errs li svg{margin-top:2px}

/* Formularios */
.field{display:flex;flex-direction:column;gap:6px;margin-bottom:18px}
.field label{font-weight:700}
.opt-t{font-weight:500;color:var(--muted)}
.field input[type=text],.field input[type=tel]{height:48px;border:1.5px solid var(--line-strong);border-radius:12px;padding:0 14px;background:#fff;transition:border-color .2s,box-shadow .2s,background-color .2s}
.field input:focus{border-color:var(--brand);box-shadow:0 0 0 4px rgba(74,111,92,.14);outline:none}
.field input:focus-visible{outline:3px solid var(--brand-deep);outline-offset:2px;box-shadow:none}
.field input[aria-invalid="true"]{border-color:var(--danger);background:var(--danger-soft)}
.err{color:var(--danger);font-size:.875rem;font-weight:600}
.err:empty{display:none}

/* Cita */
.book-grid{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:24px;align-items:start}
.days{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 12px;margin-bottom:6px;scrollbar-width:thin}
.day{flex:0 0 auto;min-width:92px;display:flex;flex-direction:column;align-items:center;gap:1px;padding:10px 12px;border:1.5px solid var(--line-strong);border-radius:14px;background:#fff;transition:border-color .2s,background-color .2s,transform .2s var(--ease)}
.day b{font-size:1.25rem;letter-spacing:-.02em;line-height:1.15}
.day span{font-size:.75rem;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;font-weight:700}
.day small{font-size:.75rem;color:var(--brand-deep);font-weight:700}
.day:hover:not([disabled]){border-color:var(--brand);transform:translateY(-2px)}
.day[aria-pressed="true"]{background:var(--brand);border-color:var(--brand);color:#fff}
.day[aria-pressed="true"] span,.day[aria-pressed="true"] small{color:#fff}
.day[disabled]{opacity:.55;cursor:not-allowed}
.part{font-size:.8125rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin:14px 0 8px}
.slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}
.slot{min-height:46px;border-radius:12px;border:1.5px solid var(--line-strong);background:#fff;font-weight:700;font-variant-numeric:tabular-nums;display:flex;align-items:center;justify-content:center;gap:6px;transition:border-color .2s,background-color .2s,transform .2s var(--ease),color .2s}
.slot:hover:not([disabled]){border-color:var(--brand);background:var(--brand-tint);transform:translateY(-2px)}
.slot[aria-pressed="true"]{background:var(--brand);border-color:var(--brand);color:#fff;transform:scale(1.04)}
.slot[disabled]{cursor:not-allowed;border-style:dashed;color:#6F6D61;background:repeating-linear-gradient(135deg,#F3F1E8 0 6px,#E9E6DA 6px 12px)}
.slot[disabled] s{text-decoration-thickness:1.5px}
.legend{display:flex;flex-wrap:wrap;gap:14px;font-size:.8125rem;color:var(--muted);margin:6px 0 2px}
.legend i{display:inline-block;width:14px;height:14px;border-radius:5px;border:1.5px solid var(--line-strong);vertical-align:-2px;margin-right:6px;background:#fff}
.legend i.l-sel{background:var(--brand);border-color:var(--brand)}
.legend i.l-res{border-style:dashed;background:repeating-linear-gradient(135deg,#F3F1E8 0 3px,#E4E1D3 3px 6px)}
.lines{display:flex;flex-direction:column;margin:10px 0}
.line{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 0;border-bottom:1px dashed var(--line-strong)}
.line .lt{width:40px;height:40px;border-radius:10px;padding:5px;background:var(--bgt)}
.line .ln{min-width:0;font-weight:600;font-size:.9375rem;line-height:1.3}
.line .ln small{display:block;font-weight:500;color:var(--muted);font-size:.8125rem;overflow-wrap:anywhere}
.line b{font-variant-numeric:tabular-nums;font-size:.9375rem}
.empty{text-align:center;padding:22px 10px;color:var(--muted)}
.empty strong{display:block;color:var(--ink);margin-bottom:4px}
.empty .btn{margin-top:12px}
.contact{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:24px}
.contact div{display:flex;gap:12px;align-items:flex-start;background:#fff;border:1px solid var(--line);border-radius:18px;padding:16px}
.contact svg{color:var(--brand);margin-top:2px}
.contact strong{display:block}
.contact span{color:var(--muted);font-size:.9375rem;user-select:all;overflow-wrap:anywhere}

/* Ticket */
.ticket-wrap{max-width:440px;margin:0 auto;display:flex;flex-direction:column;gap:18px;align-items:stretch}
.done{display:flex;align-items:center;gap:12px}
.done .ok{width:44px;height:44px;border-radius:50%;background:var(--brand);color:#fff;display:grid;place-items:center;animation:pop .5s var(--ease)}
.done h3{font-size:1.375rem;font-weight:800;letter-spacing:-.02em}
.done h3:focus{outline:none}
.ticket{position:relative;background:#fff;padding:26px 24px 22px;margin:8px 0 10px;filter:drop-shadow(0 12px 20px rgba(37,48,43,.14));animation:ticketIn .7s var(--ease)}
.ticket::before,.ticket::after{content:"";position:absolute;left:0;right:0;height:8px}
.ticket::before{bottom:calc(100% - 1px);background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='8' viewBox='0 0 16 8'%3E%3Cpath d='M0 8h16L8 0z' fill='%23fff'/%3E%3C/svg%3E") repeat-x}
.ticket::after{top:calc(100% - 1px);background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='8' viewBox='0 0 16 8'%3E%3Cpath d='M0 0h16L8 8z' fill='%23fff'/%3E%3C/svg%3E") repeat-x}
.tk-head{display:flex;align-items:center;gap:10px;padding-bottom:14px;border-bottom:2px dashed var(--line-strong)}
.tk-head strong{display:block;line-height:1.1}
.tk-head span{font-size:.75rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);font-weight:700}
.tk-lbl{margin-top:16px;font-size:.75rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);font-weight:700;text-align:center}
.tk-code{font-family:ui-monospace,'SF Mono',Menlo,Consolas,monospace;font-size:clamp(2rem,9vw,2.6rem);font-weight:800;letter-spacing:.08em;text-align:center;color:var(--brand-ink);user-select:all}
.tk-bars{display:block;margin:6px auto 14px;width:min(240px,100%);height:44px}
.tk-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px;padding:14px 0;border-top:2px dashed var(--line-strong);border-bottom:2px dashed var(--line-strong)}
.tk-grid dt{font-size:.6875rem;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);font-weight:700}
.tk-grid dd{font-weight:700;overflow-wrap:anywhere}
.tk-items{margin:12px 0;display:flex;flex-direction:column;gap:6px;font-size:.9375rem}
.tk-items li{display:flex;justify-content:space-between;gap:12px}
.tk-items li small{display:block;color:var(--muted);font-size:.8125rem}
.tk-items b{font-variant-numeric:tabular-nums;white-space:nowrap}
.tk-total{display:flex;justify-content:space-between;align-items:baseline;border-top:2px solid var(--ink);padding-top:12px;margin-top:4px}
.tk-total strong{font-size:1.5rem;font-weight:800;font-variant-numeric:tabular-nums}
.tk-note{font-size:.8125rem;color:var(--muted);margin-top:14px;text-align:center}
.tk-actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}

/* Reseñas, FAQ */
.reviews{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:18px}
.rev{display:flex;flex-direction:column;gap:12px;background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:22px;transition:transform .3s var(--ease),box-shadow .3s var(--ease)}
.rev:hover{transform:translateY(-3px);box-shadow:var(--shadow)}
.stars{display:flex;gap:2px;color:#C99A2E}
.stars .off{color:var(--line-strong)}
.rev p{flex:1}
.rev footer{display:flex;align-items:center;gap:12px}
.av{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-weight:800;color:var(--brand-ink);background:var(--bgt)}
.rev footer span{display:block;font-size:.8125rem;color:var(--muted)}
.fine{margin-top:16px;font-size:.8125rem;color:var(--muted)}
.faq{max-width:780px;display:flex;flex-direction:column;gap:10px}
.fq{background:#fff;border:1px solid var(--line);border-radius:16px;transition:border-color .2s,box-shadow .2s}
.fq.open{border-color:var(--brand);box-shadow:var(--shadow-sm)}
.fq h3{font-size:1rem}
.fq-b{width:100%;display:flex;align-items:center;justify-content:space-between;gap:16px;text-align:left;background:none;border:0;padding:18px 20px;font-weight:700;border-radius:16px}
.fq-b svg{transition:transform .3s var(--ease);color:var(--brand)}
.fq.open .fq-b svg{transform:rotate(180deg)}
.fq-p{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s var(--ease)}
.fq.open .fq-p{grid-template-rows:1fr}
.fq-p>div{overflow:hidden;min-height:0}
.fq-p p{padding:0 20px 18px;color:var(--muted)}

/* Footer */
.ftr{background:var(--brand-tint);border-top:1px solid var(--line);padding-top:clamp(36px,6vw,64px);padding-bottom:28px}
.ftr-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.1fr);gap:clamp(22px,4vw,44px)}
.ftr h3{font-size:.8125rem;letter-spacing:.12em;text-transform:uppercase;color:var(--brand-ink);margin-bottom:12px}
.ftr p,.ftr li{font-size:.9375rem}
.ftr .muted{color:var(--muted)}
.hours li{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px dashed var(--line-strong)}
.hours li b{text-align:right}
.status{display:inline-flex;align-items:center;gap:8px;margin-top:14px;background:#fff;border:1px solid var(--line);padding:6px 14px;border-radius:999px;font-weight:700;font-size:.875rem}
.status i{width:9px;height:9px;border-radius:50%;background:var(--danger)}
.status.open i{background:var(--ok);box-shadow:0 0 0 4px rgba(63,122,87,.18)}
.map{border-radius:16px;overflow:hidden;border:1px solid var(--line)}
.map svg{width:100%;height:auto}
.legal{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;justify-content:space-between;margin-top:32px;padding-top:18px;border-top:1px solid var(--line-strong);font-size:.8125rem;color:var(--muted)}
.reset{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
.reset .link-btn{color:var(--muted);font-weight:600;font-size:.8125rem}
.reset .btn{padding:6px 12px;font-size:.8125rem;border-radius:10px}

/* Bolsa (drawer) */
.scrim{position:fixed;inset:0;z-index:55;background:rgba(37,48,43,.4);opacity:0;visibility:hidden;transition:opacity .35s var(--ease),visibility 0s .35s}
.scrim.on{opacity:1;visibility:visible;transition-delay:0s}
.drawer{position:fixed;top:0;right:0;bottom:0;z-index:60;width:min(450px,100%);background:var(--bg);display:flex;flex-direction:column;transform:translateX(104%);visibility:hidden;transition:transform .4s var(--ease),visibility 0s .4s;box-shadow:-14px 0 44px rgba(37,48,43,.16);padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);padding-right:env(safe-area-inset-right,0px)}
.drawer.open{transform:none;visibility:visible;transition-delay:0s}
.dr-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px;border-bottom:1px solid var(--line)}
.dr-h h2{font-size:1.25rem;font-weight:800;letter-spacing:-.02em}
.dr-h p{font-size:.8125rem;color:var(--muted)}
.dr-b{flex:1;overflow-y:auto;padding:8px 20px}
.dr-item{display:grid;grid-template-columns:58px minmax(0,1fr);gap:12px;padding:14px 0;border-bottom:1px dashed var(--line-strong);animation:pop .35s var(--ease)}
.dr-item .lt{width:58px;height:58px;border-radius:12px;padding:7px;background:var(--bgt)}
.dr-nm{font-weight:700;line-height:1.3;font-size:.9375rem}
.dr-nm small{display:block;font-weight:500;color:var(--muted);font-size:.8125rem;margin-top:2px;overflow-wrap:anywhere}
.dr-ctl{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px}
.qty{display:inline-flex;align-items:center;border:1.5px solid var(--line-strong);border-radius:10px;background:#fff;overflow:hidden}
.qty button{width:34px;height:34px;border:0;background:var(--brand-tint);display:grid;place-items:center}
.qty button:hover{background:var(--brand-soft)}
.qty span{min-width:34px;text-align:center;font-weight:700;font-variant-numeric:tabular-nums}
.rm{background:none;border:0;color:var(--muted);display:inline-flex;align-items:center;gap:4px;font-size:.8125rem;font-weight:600;padding:6px;border-radius:8px}
.rm:hover{color:var(--danger)}
.dr-f{padding:16px 20px;border-top:1px solid var(--line);background:#fff;display:flex;flex-direction:column;gap:12px}
.dr-f .total{margin:0}

/* Toasts */
.toasts{position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:100;display:flex;flex-direction:column;gap:10px;align-items:flex-end;pointer-events:none}
.toast{pointer-events:auto;display:flex;gap:10px;align-items:flex-start;background:var(--brand-ink);color:#fff;border-radius:14px;padding:12px 16px;box-shadow:var(--shadow);max-width:min(360px,calc(100vw - 32px));font-size:.9375rem;font-weight:600;animation:toastIn .4s var(--ease)}
.toast.err{background:var(--danger)}
.toast.out{animation:toastOut .3s var(--ease) forwards}
.toast svg{margin-top:2px}

/* Animaciones */
@keyframes rise{from{transform:translateY(14px)}to{transform:none}}
@keyframes pop{from{transform:translateY(10px) scale(.98)}to{transform:none}}
@keyframes fadeIn{from{opacity:.2;transform:translateY(4px)}to{opacity:1;transform:none}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes bump{0%{transform:scale(1)}35%{transform:scale(1.18) rotate(-6deg)}100%{transform:scale(1)}}
@keyframes toastIn{from{transform:translateX(24px) scale(.97);opacity:0}to{transform:none;opacity:1}}
@keyframes toastOut{to{transform:translateX(24px);opacity:0}}
@keyframes ticketIn{from{transform:translateY(-14px) rotate(-1.2deg)}to{transform:none}}
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
}

/* Responsive */
@media (max-width:1040px){
  .bind-grid,.book-grid{grid-template-columns:minmax(0,1fr)}
  .sum{position:static}
  .vals{grid-template-columns:repeat(2,minmax(0,1fr))}
  .ftr-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
  .ftr-grid>:last-child{grid-column:1/-1}
}
@media (max-width:900px){
  .nav{display:none}
  .burger{display:inline-grid}
  .brand{margin-right:auto}
  .search{order:5;flex:1 1 100%;max-width:none;margin-left:0}
  .s-res{width:100%}
  .hero-in{grid-template-columns:minmax(0,1fr)}
  .hero-art{order:-1;max-width:400px}
  .contact{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:620px){
  .bn-slide{grid-template-columns:minmax(0,1fr);padding-bottom:70px}
  .bn-art{display:none}
  .vals{grid-template-columns:minmax(0,1fr)}
  .ftr-grid{grid-template-columns:minmax(0,1fr)}
  .notif-n{display:none}
  .toasts{left:max(16px,env(safe-area-inset-left,0px));align-items:stretch}
  .toast{max-width:none}
  .float.f1{left:0}
  .cta .btn{flex:1 1 100%}
}
`;

  /* =================== 3. UTILIDADES =================== */

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function r2(n) { return Math.round(n * 100) / 100; }
  var eurFmt = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });
  function money(n) { return eurFmt.format(r2(n)); }
  function norm(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function rep(n, f) { var o = ''; for (var i = 0; i < n; i++) o += f(i); return o; }
  function reduceMotion() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function fmtSize(b) { return b > 1048576 ? (b / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  // Envuelve una función para que un fallo nunca rompa la vista
  function safe(fn) {
    return function () {
      try { return fn.apply(this, arguments); }
      catch (e) { try { toast('Algo no ha ido bien. Inténtalo de nuevo.', 'err'); } catch (_) { /* sin más */ } }
    };
  }

  // Almacenamiento con respaldo en memoria si localStorage no está disponible
  var mem = {};
  var store = {
    get: function (k, def) {
      try { var v = window.localStorage.getItem(k); if (v !== null) return JSON.parse(v); } catch (e) { /* usa memoria */ }
      return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : def;
    },
    set: function (k, v) {
      mem[k] = v;
      try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* solo memoria */ }
    },
    del: function (k) {
      delete mem[k];
      try { window.localStorage.removeItem(k); } catch (e) { /* nada */ }
    }
  };

  /* =================== 4. ICONOS E ILUSTRACIONES SVG =================== */

  var UIP = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    left: '<path d="m15 6-6 6 6 6"/>',
    right: '<path d="m9 6 6 6-6 6"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',
    bell: '<path d="M6 17v-6a6 6 0 0 1 12 0v6l1.5 2h-15z"/><path d="M10 21h4"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.01"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
    news: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 9h8M8 13h4M8 16h8"/>',
    spiral: '<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M3 8h4M3 12h4M3 16h4"/>',
    heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.500-7 10-7 10z"/>',
    gift: '<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M12 9v11M3 9h18M12 9c-3 0-4-4-1.5-4S12 9 12 9zM12 9c3 0 4-4 1.5-4S12 9 12 9z"/>',
    phone: '<path d="M6 4h3l1.500 4-2 1.500a11 11 0 0 0 5 5l1.500-2 4 1.500v3a2 2 0 0 1-2 2A15 15 0 0 1 4 6a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    ticket: '<path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>'
  };
  function ui(n, s) {
    s = s || 20;
    return '<svg class="ic" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (UIP[n] || '') + '</svg>';
  }
  function starSvg(on) {
    return '<svg class="ic' + (on ? '' : ' off') + '" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="m12 3 2.700 5.600 6.100.8-4.500 4.300 1.100 6.100L12 16.800 6.600 19.800l1.100-6.100L3.200 9.400l6.100-.8z"/></svg>';
  }

  // Isotipo: P de trazo con un lápiz
  function logo(s) {
    s = s || 40;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><rect width="40" height="40" rx="11" fill="#4A6F5C"/><path d="M13 30V11h8.500a5.600 5.600 0 0 1 0 11.200H13" fill="none" stroke="#fff" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/><path d="M23.500 27.500 29 22l3 3-5.500 5.500-3.800.8z" fill="#F4E7B8"/><path d="m29 22 3 3" stroke="#36564A" stroke-width="1.500"/></svg>';
  }

  // Ilustraciones de producto (viewBox 96×96)
  function svgArt(inner) {
    return '<svg viewBox="0 0 96 96" aria-hidden="true" focusable="false"><g fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + inner + '</g></svg>';
  }
  var ART = {
    planner: function (t) { return '<rect x="24" y="12" width="52" height="72" rx="7" fill="' + t + '"/><path d="M38 12v72M46 32h22M46 42h22M46 52h22M46 62h14"/>' + rep(5, function (i) { return '<circle cx="31" cy="' + (24 + i * 13) + '" r="1.8" fill="' + INK + '"/>'; }); },
    agenda: function (t) { return '<rect x="22" y="12" width="54" height="72" rx="6" fill="' + t + '"/><path d="M58 12v30l-6-5-6 5V12" fill="' + W + '"/><path d="M32 58h34M32 68h22"/>'; },
    wallcal: function (t) { return '<rect x="16" y="22" width="64" height="58" rx="7" fill="' + W + '"/><path d="M16 29a7 7 0 0 1 7-7h50a7 7 0 0 1 7 7v10H16z" fill="' + t + '"/><path d="M34 15v12M62 15v12"/>' + rep(3, function (r) { return rep(4, function (c) { return '<circle cx="' + (28 + c * 14) + '" cy="' + (50 + r * 10) + '" r="1.700" fill="' + INK + '"/>'; }); }); },
    dotted: function (t) { return '<rect x="22" y="12" width="52" height="72" rx="6" fill="' + t + '"/><rect x="30" y="22" width="36" height="52" rx="3" fill="' + W + '"/>' + rep(4, function (r) { return rep(3, function (c) { return '<circle cx="' + (38 + c * 10) + '" cy="' + (32 + r * 12) + '" r="1.400" fill="' + INK + '"/>'; }); }); },
    spiral: function (t) { return rep(8, function (i) { var x = 20 + i * 8.6; return '<ellipse cx="' + x + '" cy="48" rx="4" ry="17" fill="' + (i % 2 ? t : W) + '" transform="rotate(12 ' + x + ' 48)"/>'; }); },
    covers: function (t) { return '<rect x="20" y="24" width="46" height="62" rx="4" fill="' + W + '"/><rect x="28" y="16" width="46" height="62" rx="4" fill="' + t + '" fill-opacity=".55"/><rect x="36" y="8" width="46" height="62" rx="4" fill="' + W + '" fill-opacity=".7"/>'; },
    combs: function (t) { return '<rect x="14" y="26" width="68" height="14" rx="5" fill="' + t + '"/>' + rep(9, function (i) { return '<path d="M' + (20 + i * 7) + ' 40v14a3 3 0 0 0 6 0V44"/>'; }); },
    notebook: function (t) { return '<rect x="22" y="12" width="52" height="72" rx="6" fill="' + t + '"/><rect x="30" y="22" width="36" height="16" rx="3" fill="' + W + '"/><path d="M30 52h36M30 62h36M30 72h22"/>'; },
    graph: function (t) { return '<rect x="20" y="12" width="56" height="72" rx="5" fill="' + W + '"/><g stroke="#9DB7A8" stroke-width="1">' + rep(9, function (i) { return '<path d="M' + (26 + i * 5) + ' 22v58"/>'; }) + rep(11, function (i) { return '<path d="M24 ' + (24 + i * 5.2) + 'h48"/>'; }) + '</g><rect x="20" y="12" width="56" height="10" rx="5" fill="' + t + '"/>'; },
    ream: function (t) { return '<rect x="16" y="52" width="64" height="26" rx="3" fill="' + W + '"/><rect x="16" y="42" width="64" height="26" rx="3" fill="' + W + '"/><rect x="16" y="32" width="64" height="26" rx="3" fill="' + t + '"/><path d="M26 45h26M26 52h14"/>'; },
    pad: function (t) { return '<rect x="24" y="14" width="48" height="68" rx="4" fill="' + W + '"/><rect x="24" y="14" width="48" height="12" rx="4" fill="' + t + '"/>' + rep(5, function (i) { return '<circle cx="' + (32 + i * 8) + '" cy="20" r="1.600" fill="' + INK + '"/>'; }) + '<path d="M32 40h32M32 50h32M32 60h32M32 70h18"/>'; },
    hardbook: function (t) { return '<rect x="20" y="12" width="56" height="72" rx="6" fill="' + t + '"/><rect x="20" y="12" width="10" height="72" rx="4" fill="' + INK + '" stroke="none"/><path d="M62 12v72" stroke-width="3"/><rect x="38" y="28" width="16" height="22" rx="3" fill="' + W + '"/>'; },
    sketch: function (t) { return '<rect x="20" y="12" width="56" height="72" rx="6" fill="' + t + '"/><rect x="28" y="22" width="40" height="46" rx="3" fill="' + W + '"/><circle cx="42" cy="38" r="6"/><path d="M32 62l12-12 8 8 6-6 10 10"/>'; },
    pen: function (t) { return '<g transform="rotate(35 48 48)"><rect x="41" y="8" width="14" height="58" rx="4" fill="' + W + '"/><rect x="41" y="8" width="14" height="14" rx="4" fill="' + t + '"/><path d="M41 66h14l-7 16z" fill="' + t + '"/><path d="M48 72v4M45 28v28"/></g>'; },
    pens4: function (t) { var cs = [t, '#F3D9D4', '#F4E7B8', '#D8E6EE']; return [-24, -8, 8, 24].map(function (a, i) { return '<g transform="rotate(' + a + ' 48 86)"><rect x="43" y="14" width="10" height="56" rx="3" fill="' + cs[i] + '"/><path d="M43 70h10l-5 10z" fill="' + W + '"/></g>'; }).join(''); },
    pencils: function (t) { return [[24, '#F4E7B8'], [42, '#F3D9D4'], [60, t]].map(function (p) { var x = p[0]; return '<rect x="' + x + '" y="14" width="14" height="56" fill="' + p[1] + '"/><path d="M' + x + ' 70h14l-7 14z" fill="' + W + '"/><path d="M' + (x + 3.5) + ' 78.500h7l-3.500 5.500z" fill="' + INK + '"/><path d="M' + x + ' 24h14"/>'; }).join(''); },
    eraser: function (t) { return '<rect x="16" y="34" width="64" height="30" rx="9" fill="' + W + '"/><path d="M50 34h21a9 9 0 0 1 9 9v12a9 9 0 0 1-9 9H50z" fill="' + t + '"/><path d="M26 46h14M26 54h8"/>'; },
    markers: function (t) { return ['#F3D9D4', '#F4E7B8', t, '#D8E6EE', '#E3DDF0'].map(function (c, i) { return '<g transform="rotate(' + ((i - 2) * 7) + ' ' + (20 + i * 14) + ' 80)"><rect x="' + (14 + i * 14) + '" y="26" width="12" height="52" rx="3" fill="' + W + '"/><rect x="' + (14 + i * 14) + '" y="26" width="12" height="22" rx="3" fill="' + c + '"/><path d="M' + (15 + i * 14) + ' 26l5-10h2l5 10" fill="' + c + '"/></g>'; }).join(''); },
    folder: function (t) { return '<path d="M14 32a6 6 0 0 1 6-6h18l6 8h32a6 6 0 0 1 6 6v34a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z" fill="' + t + '"/><path d="M14 44h68"/><circle cx="48" cy="60" r="4" fill="' + W + '"/>'; },
    gift: function (t) { return '<rect x="18" y="40" width="60" height="40" rx="4" fill="' + W + '"/><rect x="14" y="28" width="68" height="16" rx="4" fill="' + t + '"/><path d="M48 28v52"/><path d="M48 28c-4-12-18-12-18-4s12 6 18 4zM48 28c4-12 18-12 18-4s-12 6-18 4z" fill="' + W + '"/>'; },
    crayons: function (t) { return '<rect x="14" y="44" width="68" height="36" rx="5" fill="' + W + '"/>' + ['#F3D9D4', '#F4E7B8', t, '#D8E6EE', '#E3DDF0', '#F6DEC8'].map(function (c, i) { return '<path d="M' + (18 + i * 10.5) + ' 44V26l4-8 4 8v18z" fill="' + c + '"/>'; }).join('') + '<path d="M14 58h68"/>'; },
    stamp: function (t) { return '<rect x="30" y="14" width="36" height="14" rx="7" fill="' + t + '"/><rect x="40" y="28" width="16" height="22" rx="3" fill="' + W + '"/><rect x="22" y="50" width="52" height="12" rx="4" fill="' + t + '"/><path d="M18 78h60"/><path d="M30 70h36" stroke-dasharray="3 4"/>'; },
    news: function (t) { return '<rect x="14" y="20" width="68" height="56" rx="5" fill="' + W + '"/><rect x="22" y="28" width="52" height="12" rx="2" fill="' + t + '"/><path d="M22 48h24M22 56h24M22 64h16M54 48h20M54 56h20M54 64h20"/>'; },
    magazine: function (t) { return '<rect x="22" y="12" width="52" height="72" rx="5" fill="' + t + '"/><rect x="22" y="12" width="52" height="14" rx="5" fill="' + W + '"/><circle cx="48" cy="48" r="14" fill="' + W + '"/><path d="M34 70h28M38 77h20"/>'; },
    puzzle: function (t) { var tx = function (x, y, n) { return '<text x="' + x + '" y="' + y + '" font-size="13" text-anchor="middle" fill="' + INK + '" stroke="none" font-family="sans-serif" font-weight="700">' + n + '</text>'; }; return '<rect x="18" y="18" width="60" height="60" rx="5" fill="' + W + '"/><rect x="38" y="38" width="20" height="20" fill="' + t + '"/><path d="M38 18v60M58 18v60M18 38h60M18 58h60"/>' + tx(28, 33, 5) + tx(68, 53, 3) + tx(48, 73, 8); }
  };
  function art(kind, tint) { var f = ART[kind] || ART.notebook; return svgArt(f(tint || TINTS[0])); }

  // Ilustración principal del hero
  function heroSvg() {
    var coilV = rep(10, function (i) { return '<circle cx="212" cy="' + (90 + i * 22) + '" r="7" fill="#FAF8F3"/>'; });
    var loops = rep(8, function (i) { return '<rect x="' + (350 + i * 14) + '" y="238" width="6" height="22" rx="3" fill="#FAF8F3"/>'; });
    return '<svg viewBox="0 0 520 440" role="img" aria-label="Escritorio de papelería con un cuaderno, un libro encuadernado en espiral, lápices, un periódico y una planta">' +
      '<circle cx="262" cy="208" r="188" fill="#E3ECE6"/><circle cx="430" cy="82" r="32" fill="#F4E7B8"/><circle cx="70" cy="132" r="20" fill="#F3D9D4"/>' +
      '<ellipse cx="262" cy="396" rx="222" ry="15" fill="#CCDBD1"/>' +
      '<g stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">' +
      '<g transform="rotate(-7 130 330)"><rect x="46" y="272" width="176" height="112" rx="9" fill="#fff"/><rect x="60" y="286" width="148" height="22" rx="5" fill="#F4E7B8"/><path d="M60 322h66M60 336h66M60 350h44M142 322h66M142 336h66M142 350h66" fill="none"/></g>' +
      '<g transform="rotate(5 300 190)"><rect x="212" y="66" width="178" height="244" rx="16" fill="#4A6F5C"/><rect x="236" y="104" width="130" height="92" rx="9" fill="#FAF8F3"/><path d="M252 130h98M252 148h98M252 166h60" fill="none"/><rect x="236" y="214" width="62" height="14" rx="7" fill="#F3D9D4"/>' + coilV + '</g>' +
      '<g transform="rotate(-5 410 310)"><rect x="340" y="246" width="136" height="124" rx="8" fill="#D8E6EE"/><rect x="352" y="262" width="112" height="96" rx="4" fill="#fff"/><path d="M366 284h84M366 300h84M366 316h54" fill="none"/>' + loops + '</g>' +
      '<rect x="372" y="150" width="58" height="58" rx="4" fill="#F4E7B8" transform="rotate(8 400 180)"/><path d="M384 172h34M384 186h24" fill="none" transform="rotate(8 400 180)"/>' +
      '<g><path d="M86 148l-6-46M100 148l4-54M114 148l16-48" fill="none" stroke-width="9" stroke="#F3D9D4"/><path d="M86 148l-6-46M100 148l4-54M114 148l16-48" fill="none" stroke-width="3"/><rect x="66" y="152" width="64" height="86" rx="12" fill="#F6DEC8"/><path d="M66 184h64" fill="none"/></g>' +
      '<g><path d="M452 232v-36" fill="none"/><path d="M452 196c-26-4-34-28-30-44 22 2 34 18 30 44zM452 204c20-8 32-26 28-46-20 4-30 22-28 46z" fill="#9DC0AA"/><path d="M432 232h40l-4 24h-32z" fill="#F3D9D4"/></g>' +
      '</g></svg>';
  }

  // Mapa esquemático de la tienda
  function mapSvg() {
    return '<svg viewBox="0 0 320 200" role="img" aria-label="Mapa esquemático: la tienda está en la esquina de la calle del Lápiz con la calle del Cuaderno, junto a la plaza del Barrio y la parada del autobús">' +
      '<rect width="320" height="200" fill="#E6EEE8"/>' +
      '<rect x="214" y="14" width="92" height="66" rx="12" fill="#CFE2D5"/><text x="260" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#36564A" font-family="inherit">Plaza del Barrio</text>' +
      '<path d="M0 112h320M0 164h320" stroke="#fff" stroke-width="18"/><path d="M92 0v200M200 0v200" stroke="#fff" stroke-width="14"/>' +
      '<path d="M0 112h320M0 164h320M92 0v200M200 0v200" stroke="#D8D5C6" stroke-width="1.500" stroke-dasharray="6 6" fill="none"/>' +
      '<rect x="110" y="126" width="74" height="26" rx="5" fill="#F4F0E4"/><rect x="14" y="126" width="64" height="26" rx="5" fill="#F4F0E4"/><rect x="14" y="30" width="64" height="66" rx="5" fill="#F4F0E4"/><rect x="110" y="30" width="74" height="66" rx="5" fill="#F4F0E4"/><rect x="216" y="126" width="90" height="26" rx="5" fill="#F4F0E4"/>' +
      '<text x="24" y="170" font-size="9" fill="#5B6860" font-family="inherit">C/ del Cuaderno</text><text x="206" y="108" font-size="9" fill="#5B6860" font-family="inherit" transform="rotate(-90 206 108)">C/ del Lápiz</text>' +
      '<circle cx="92" cy="112" r="11" fill="#D8E6EE" stroke="#36564A" stroke-width="2"/><text x="92" y="116" text-anchor="middle" font-size="10" font-weight="800" fill="#36564A" font-family="inherit">21</text>' +
      '<g transform="translate(200 70)"><path d="M0 0c-10 0-16 7-16 16 0 12 16 26 16 26s16-14 16-26C16 7 10 0 0 0z" fill="#4A6F5C" stroke="#fff" stroke-width="2"/><circle cx="0" cy="16" r="6" fill="#fff"/></g>' +
      '</svg>';
  }

  /* =================== 5. ESTADO =================== */

  function clampInt(v, lo, hi) { v = parseInt(v, 10); if (isNaN(v)) v = lo; return Math.min(hi, Math.max(lo, v)); }

  function loadBag() {
    var raw = store.get(KEYS.bag, []);
    if (!Array.isArray(raw)) return [];
    return raw.map(function (it) {
      if (!it) return null;
      if (it.kind === 'prod') {
        var p = PRODUCTS.filter(function (x) { return x.id === it.id; })[0];
        return p ? { kind: 'prod', key: p.id, id: p.id, qty: clampInt(it.qty, 1, 99) } : null;
      }
      if (it.kind === 'bind' && typeof it.price === 'number' && it.key) {
        return { kind: 'bind', key: String(it.key), name: String(it.name || 'Encuadernación'), detail: String(it.detail || ''), price: r2(it.price), qty: clampInt(it.qty, 1, 50) };
      }
      return null;
    }).filter(Boolean);
  }
  function loadNotif() {
    var n = store.get(KEYS.notif, null);
    if (!n || typeof n !== 'object') n = {};
    return { closed: !!n.closed, index: clampInt(n.index || 0, 0, NOTICES.length - 1) };
  }
  function loadTicket() {
    var t = store.get(KEYS.ticket, null);
    return t && typeof t === 'object' && t.code && Array.isArray(t.items) ? t : null;
  }

  var state = {
    bag: [],
    cat: 'todo',
    notif: { closed: false, index: 0 },
    bind: { file: null, fileError: '', pages: '60', copies: '1', size: 'A4', color: 'bn', sides: 'doble', type: 'espiral', cover: 'transparente' },
    booking: { name: '', phone: '', day: null, slot: null },
    ticket: null,
    bn: { i: 0, playing: true, hover: false, timer: null },
    bookMode: ''
  };

  /* =================== 6. ESTRUCTURA HTML =================== */

  function buildShell() {
    var navItems = [['inicio', 'Inicio'], ['catalogo', 'Catálogo'], ['encuadernacion', 'Encuadernaciones'], ['cita', 'Contacto / Recogida']];
    var navLinks = navItems.map(function (n) { return '<a href="#' + n[0] + '" data-nav="' + n[0] + '">' + n[1] + '</a>'; }).join('');
    var mnavLinks = navItems.map(function (n) { return '<li><a href="#' + n[0] + '" data-nav="' + n[0] + '">' + n[1] + '</a></li>'; }).join('');

    var tabs = [{ id: 'todo', name: 'Todo', icon: 'notebook' }].concat(CATS).map(function (c, i) {
      return '<button class="tab" role="tab" id="tab-' + c.id + '" data-action="cat" data-id="' + c.id + '" aria-selected="' + (i === 0) + '" aria-controls="panel-cat" tabindex="' + (i === 0 ? 0 : -1) + '"><span class="ti">' + art(c.icon, TINTS[0]) + '</span>' + c.name + '</button>';
    }).join('');

    var vals = [
      ['spiral', 'Encuadernación económica', 'Desde 0,50 € la grapa y 2,20 € el espiral, con tapas incluidas en el precio final.'],
      ['clock', 'Recogida sin colas', 'Eliges franja de 30 minutos y tu pedido te espera preparado en el mostrador.'],
      ['news', 'Prensa a diario', 'Reservamos tu periódico con tu nombre hasta las 14:00, todos los días.'],
      ['heart', 'Trato de barrio', 'Te atendemos de tú a tú, con paciencia y sin prisas, como siempre.']
    ].map(function (v) {
      return '<li class="val"><span class="val-ic">' + ui(v[0], 24) + '</span><strong>' + v[1] + '</strong><span class="d">' + v[2] + '</span></li>';
    }).join('');

    var bnSlides = BANNERS.map(function (b, i) {
      return '<div class="bn-slide' + (i === 0 ? ' on' : '') + '" role="group" aria-roledescription="diapositiva" aria-label="' + (i + 1) + ' de ' + BANNERS.length + '" style="--bgc:' + TINTS_BG[b.tint] + '"' + (i === 0 ? '' : ' aria-hidden="true"') + '>' +
        '<div><span class="bn-k">' + b.kicker + '</span><h3>' + b.title + '</h3><p class="t">' + b.text + '</p>' +
        '<button class="btn btn-primary" data-action="banner-cta" data-go="' + b.go + '"' + (i === 0 ? '' : ' tabindex="-1"') + '>' + b.cta + '</button></div>' +
        '<div class="bn-art">' + art(b.art, TINTS[b.tint]) + '</div></div>';
    }).join('');
    var bnDots = BANNERS.map(function (b, i) {
      return '<button data-action="banner-dot" data-i="' + i + '" aria-label="Ir al banner ' + (i + 1) + '"' + (i === 0 ? ' aria-current="true"' : '') + '></button>';
    }).join('');

    var sizeOpts = Object.keys(BIND.sizes).map(function (k, i) {
      var s = BIND.sizes[k];
      return '<label class="opt"><input type="radio" name="size" value="' + k + '"' + (i === 0 ? ' checked' : '') + '><span class="box"><b>' + s.label + '</b><small>' + s.dim + '</small></span></label>';
    }).join('');
    var colorOpts = '<label class="opt"><input type="radio" name="color" value="bn" checked><span class="box"><b>Blanco y negro</b><small>Económico, ideal para apuntes</small></span></label><label class="opt"><input type="radio" name="color" value="color"><span class="box"><b>Color</b><small>Gráficos, láminas e imágenes</small></span></label>';
    var sidesOpts = '<label class="opt"><input type="radio" name="sides" value="una"><span class="box"><b>Una cara</b><small>Una página por hoja</small></span></label><label class="opt"><input type="radio" name="sides" value="doble" checked><span class="box"><b>Doble cara</b><small>Ahorra papel y un 10 % de impresión</small></span></label>';
    var typeOpts = Object.keys(BIND.types).map(function (k, i) {
      var t = BIND.types[k];
      return '<label class="opt"><input type="radio" name="type" value="' + k + '"' + (i === 0 ? ' checked' : '') + '><span class="box"><b>' + t.label + '</b><small>' + t.note + '</small></span></label>';
    }).join('');
    var coverOpts = Object.keys(BIND.covers).map(function (k, i) {
      var c = BIND.covers[k];
      return '<label class="opt"><input type="radio" name="cover" value="' + k + '"' + (i === 0 ? ' checked' : '') + '><span class="box"><b>' + c.label + '</b><small>' + c.note + '</small></span></label>';
    }).join('');

    var reviews = REVIEWS.map(function (r, i) {
      return '<li class="rev"><div class="stars" role="img" aria-label="' + r.stars + ' de 5 estrellas">' + rep(5, function (k) { return starSvg(k < r.stars); }) + '</div><p>«' + esc(r.text) + '»</p><footer><span class="av" style="--bgt:' + TINTS[i % TINTS.length] + '" aria-hidden="true">' + esc(r.name.charAt(0)) + '</span><div><strong>' + esc(r.name) + '</strong><span>' + esc(r.tag) + '</span></div></footer></li>';
    }).join('');

    var faqs = FAQS.map(function (f, i) {
      return '<div class="fq" id="fq-' + i + '"><h3><button class="fq-b" data-action="faq" data-i="' + i + '" aria-expanded="false" aria-controls="fqp-' + i + '" id="fqb-' + i + '"><span>' + f.q + '</span>' + ui('chevron', 22) + '</button></h3><div class="fq-p" id="fqp-' + i + '" role="region" aria-labelledby="fqb-' + i + '"><div><p>' + f.a + '</p></div></div></div>';
    }).join('');

    $('#app').innerHTML =
      '<a class="skip" href="#main" data-action="skip">Saltar al contenido</a>' +
      '<div class="notif" id="notif" role="region" aria-label="Avisos de la tienda" hidden></div>' +
      '<header class="hdr" id="hdr"><div class="wrap">' +
        '<div class="hdr-in">' +
          '<a class="brand" href="#inicio" data-nav="inicio" aria-label="Papelería Picasso, ir al inicio">' + logo(40) + '<span class="wm"><span class="wm1">Papelería</span><span class="wm2">Picasso</span></span></a>' +
          '<nav class="nav" aria-label="Principal">' + navLinks + '</nav>' +
          '<div class="search" id="search"><label class="sr-only" for="q">Buscar productos</label><span class="s-ico">' + ui('search', 20) + '</span>' +
            '<input id="q" type="search" autocomplete="off" placeholder="Busca «cuaderno», «BIC», «periódico»…" aria-controls="s-res" aria-expanded="false">' +
            '<div class="s-res" id="s-res" role="region" aria-label="Resultados de búsqueda" hidden></div>' +
            '<div class="sr-only" id="s-live" aria-live="polite"></div></div>' +
          '<button class="icon-btn bagbtn" id="bagbtn" data-action="open-bag" aria-haspopup="dialog" aria-expanded="false" aria-label="Abrir bolsa de recogida, 0 artículos">' + ui('bag', 22) + '<span class="badge" id="badge" data-n="0" aria-hidden="true">0</span></button>' +
          '<button class="icon-btn burger" id="burger" data-action="toggle-menu" aria-expanded="false" aria-controls="mnav" aria-label="Abrir menú">' + ui('menu', 22) + '</button>' +
        '</div>' +
        '<nav class="mnav" id="mnav" aria-label="Menú móvil"><div class="mnav-in"><ul>' + mnavLinks + '</ul></div></nav>' +
      '</div></header>' +

      '<main id="main" tabindex="-1">' +
        '<section id="inicio" class="hero" aria-labelledby="h-hero"><div class="wrap">' +
          '<div class="hero-in">' +
            '<div class="hero-copy">' +
              '<p class="eyebrow rise">Papelería de barrio · trato cercano</p>' +
              '<h1 id="h-hero" class="rise" style="animation-delay:.06s">Tu papelería de siempre, <span class="mark">sin colas</span>.</h1>' +
              '<p class="lead rise" style="animation-delay:.12s">Encuadernamos tus apuntes a buen precio, guardamos tu periódico del día y te dejamos el pedido listo para recoger a la hora que elijas.</p>' +
              '<div class="cta rise" style="animation-delay:.18s"><button class="btn btn-primary btn-lg" data-action="goto" data-id="encuadernacion">Pedir encuadernación</button><button class="btn btn-secondary btn-lg" data-action="goto" data-id="catalogo">Ver catálogo</button></div>' +
              '<ul class="chips rise" style="animation-delay:.24s"><li>Grapa desde 0,50 €</li><li>Franjas de 30 minutos</li><li>Prensa a diario</li></ul>' +
            '</div>' +
            '<div class="hero-art">' + heroSvg() +
              '<div class="float f1">' + ui('clock', 18) + 'Tu pedido listo a las 16:00</div>' +
              '<div class="float f2">' + ui('news', 18) + 'Prensa del día reservada</div>' +
            '</div>' +
          '</div>' +
          '<div class="bn" style="margin-top:clamp(28px,5vw,56px)" role="region" aria-roledescription="carrusel" aria-label="Ofertas de temporada" id="bn">' +
            '<div class="bn-track" id="bn-track" aria-live="off">' + bnSlides + '</div>' +
            '<div class="bn-ctl"><button data-action="banner-prev" aria-label="Banner anterior">' + ui('left', 18) + '</button><div class="dots" id="bn-dots">' + bnDots + '</div><button data-action="banner-next" aria-label="Banner siguiente">' + ui('right', 18) + '</button><button data-action="banner-play" id="bn-play" aria-label="Pausar rotación de banners" style="margin-left:auto"></button></div>' +
          '</div>' +
          '<ul class="vals" aria-label="Por qué elegirnos">' + vals + '</ul>' +
        '</div></section>' +

        '<section id="catalogo" class="sec" aria-labelledby="h-cat"><div class="wrap">' +
          '<div class="cat-top"><div class="sec-head"><p class="eyebrow">Catálogo</p><h2 id="h-cat">Todo lo que necesitas, a un paso de casa</h2><p class="sub">Planners bonitos, cuadernos de siempre, material escolar, regalos y la prensa del día. Añade a tu bolsa y recoge cuando te venga bien.</p></div><span class="count" id="count" aria-live="polite"></span></div>' +
          '<div class="tabs" role="tablist" aria-label="Categorías del catálogo" id="tabs">' + tabs + '</div>' +
          '<div id="panel-cat" role="tabpanel" aria-labelledby="tab-todo"><div class="grid" id="grid"></div></div>' +
        '</div></section>' +

        '<section id="encuadernacion" class="sec sec-alt" aria-labelledby="h-bind"><div class="wrap">' +
          '<div class="sec-head"><p class="eyebrow">Encuadernaciones</p><h2 id="h-bind">Encuadernación barata, a tu medida</h2><p class="sub">Sube tu documento, elige cómo quieres imprimirlo y encuadernarlo y mira el precio aproximado al instante.</p></div>' +
          '<div class="bind-grid">' +
            '<form class="stack" id="bind-form" novalidate>' +
              '<div class="panel"><h3>1. Tu documento</h3><p class="hint" style="margin-bottom:14px">Subida simulada: estimamos las páginas por el tamaño del archivo y puedes corregirlas a mano.</p>' +
                '<label class="drop" id="drop"><span class="drop-ic">' + ui('upload', 24) + '</span><strong>Arrastra tu archivo aquí o pulsa para elegirlo</strong><span class="hint">PDF, Word, ODT, TXT, JPG o PNG · hasta 40 MB</span><input type="file" id="bf-file" accept=".pdf,.doc,.docx,.odt,.txt,.jpg,.jpeg,.png" aria-describedby="bf-ferr"></label>' +
                '<p class="err" id="bf-ferr" role="alert" style="margin-top:8px"></p><div id="bf-fileinfo"></div>' +
                '<div class="num-row" style="margin-top:18px">' +
                  '<div class="field" style="margin-bottom:0"><label for="bf-pages">Número de páginas</label><div class="step"><button type="button" data-action="step" data-target="pages" data-delta="-1" aria-label="Una página menos">' + ui('minus', 18) + '</button><input id="bf-pages" type="text" inputmode="numeric" autocomplete="off" value="60" aria-describedby="bf-errs"><button type="button" data-action="step" data-target="pages" data-delta="1" aria-label="Una página más">' + ui('plus', 18) + '</button></div></div>' +
                  '<div class="field" style="margin-bottom:0"><label for="bf-copies">Copias</label><div class="step"><button type="button" data-action="step" data-target="copies" data-delta="-1" aria-label="Una copia menos">' + ui('minus', 18) + '</button><input id="bf-copies" type="text" inputmode="numeric" autocomplete="off" value="1" aria-describedby="bf-errs"><button type="button" data-action="step" data-target="copies" data-delta="1" aria-label="Una copia más">' + ui('plus', 18) + '</button></div></div>' +
                '</div></div>' +
              '<div class="panel"><fieldset><legend>2. Tamaño de papel</legend><div class="opts">' + sizeOpts + '</div></fieldset></div>' +
              '<div class="panel"><div class="stack" style="gap:22px"><fieldset><legend>3. Color</legend><div class="opts">' + colorOpts + '</div></fieldset><fieldset><legend>4. Caras</legend><div class="opts">' + sidesOpts + '</div></fieldset></div></div>' +
              '<div class="panel"><div class="stack" style="gap:22px"><fieldset><legend>5. Tipo de encuadernación</legend><div class="opts">' + typeOpts + '</div></fieldset><fieldset><legend>6. Tapas</legend><div class="opts">' + coverOpts + '</div></fieldset></div></div>' +
            '</form>' +
            '<aside class="panel sum" aria-labelledby="h-sum"><h3 id="h-sum">Resumen y precio</h3><div id="bf-sum"></div></aside>' +
          '</div>' +
        '</div></section>' +

        '<section id="cita" class="sec" aria-labelledby="h-cita"><div class="wrap">' +
          '<div class="sec-head"><p class="eyebrow">Contacto y recogida</p><h2 id="h-cita">Reserva tu hora y recoge sin colas</h2><p class="sub">Elige día y franja. Las horas ya reservadas aparecen bloqueadas para otros vecinos. Pagas en tienda al recoger.</p></div>' +
          '<div id="book"></div>' +
          '<div class="contact"><div>' + ui('pin', 22) + '<p><strong>Dónde estamos</strong><span>C/ del Lápiz, 12, bajo · Barrio Centro (dirección ficticia)</span></p></div><div>' + ui('phone', 22) + '<p><strong>Teléfono</strong><span>900 000 000 (ficticio)</span></p></div><div>' + ui('mail', 22) + '<p><strong>Correo</strong><span>hola@papeleriapicasso.example</span></p></div></div>' +
        '</div></section>' +

        '<section id="resenas" class="sec sec-alt" aria-labelledby="h-rev"><div class="wrap">' +
          '<div class="sec-head"><p class="eyebrow">Vecinos y opositores</p><h2 id="h-rev">Lo que dicen quienes nos visitan</h2></div>' +
          '<ul class="reviews">' + reviews + '</ul>' +
          '<p class="fine">Reseñas ficticias creadas para esta demo.</p>' +
        '</div></section>' +

        '<section id="faq" class="sec" aria-labelledby="h-faq"><div class="wrap">' +
          '<div class="sec-head"><p class="eyebrow">Preguntas frecuentes</p><h2 id="h-faq">Antes de venir, por si acaso</h2></div>' +
          '<div class="faq">' + faqs + '</div>' +
        '</div></section>' +
      '</main>' +

      '<footer class="ftr" id="contacto"><div class="wrap">' +
        '<div class="ftr-grid">' +
          '<div><h3>Papelería Picasso</h3><p>C/ del Lápiz, 12, bajo<br>Barrio Centro · 28000</p><p class="muted" style="margin-top:8px">Dirección y teléfono ficticios para la demo.</p><span class="status" id="status" aria-live="off"><i></i><span></span></span></div>' +
          '<div><h3>Horario</h3><ul class="hours"><li><span>Lunes a viernes</span><b>9:00–13:30 y 16:00–20:00</b></li><li><span>Sábados</span><b>9:30–13:30</b></li><li><span>Domingos y festivos</span><b>Cerrado</b></li></ul></div>' +
          '<div><h3>Cómo llegar</h3><div class="map">' + mapSvg() + '</div></div>' +
        '</div>' +
        '<div class="legal"><span>© 2026 Papelería Picasso · Demo de portafolio con datos ficticios</span><div class="reset" id="reset"></div></div>' +
      '</div></footer>' +

      '<div class="scrim" id="scrim" data-action="close-bag"></div>' +
      '<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="dr-title" aria-hidden="true">' +
        '<div class="dr-h"><div><h2 id="dr-title">Bolsa de recogida</h2><p id="dr-sub">Vacía</p></div><button class="icon-btn" id="bag-close" data-action="close-bag" aria-label="Cerrar la bolsa">' + ui('close', 22) + '</button></div>' +
        '<div class="dr-b" id="dr-body"></div>' +
        '<div class="dr-f" id="dr-foot"></div>' +
      '</aside>' +
      '<div class="toasts" id="toasts" role="status" aria-live="polite"></div>';
  }

  /* =================== 7. AVISOS Y CABECERA =================== */

  function toast(msg, type) {
    var box = $('#toasts'); if (!box) return;
    var el = document.createElement('div');
    el.className = 'toast' + (type === 'err' ? ' err' : '');
    el.innerHTML = ui(type === 'err' ? 'alert' : (type === 'info' ? 'bell' : 'check'), 18) + '<span>' + esc(msg) + '</span>';
    box.appendChild(el);
    while (box.children.length > 4) box.removeChild(box.firstChild);
    setTimeout(function () { el.classList.add('out'); setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 320); }, 3800);
  }

  function renderNotif() {
    var el = $('#notif'); if (!el) return;
    var n = state.notif;
    if (n.closed) { el.hidden = true; return; }
    el.hidden = false;
    if (!el.firstChild) {
      el.innerHTML = '<div class="wrap notif-in"><span id="nf-ico"></span><p class="notif-txt" id="nf-txt"></p>' +
        '<div class="notif-ctl"><button data-action="notif-prev" aria-label="Aviso anterior">' + ui('left', 18) + '</button><span class="notif-n" id="nf-n" aria-hidden="true"></span><button data-action="notif-next" aria-label="Aviso siguiente">' + ui('right', 18) + '</button><button data-action="notif-close" aria-label="Cerrar avisos">' + ui('close', 18) + '</button></div></div>';
    }
    var m = NOTICES[n.index];
    $('#nf-ico').innerHTML = ui(m.ico, 18);
    var t = $('#nf-txt'); t.textContent = m.txt;
    t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
    $('#nf-n').textContent = (n.index + 1) + '/' + NOTICES.length;
  }
  function saveNotif() { store.set(KEYS.notif, state.notif); }

  function setHeaderVar() {
    var h = $('#hdr'); if (!h) return;
    document.documentElement.style.setProperty('--hh', h.offsetHeight + 'px');
  }

  function setActiveNav(id) {
    $$('[data-nav]').forEach(function (a) {
      if (a.closest('.brand')) return;
      if (a.getAttribute('data-nav') === id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  function initSpy() {
    var ids = ['inicio', 'catalogo', 'encuadernacion', 'cita'];
    var ticking = false;
    function check() {
      ticking = false;
      var line = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hh')) || 84) + 60;
      var cur = ids[0];
      ids.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) cur = id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = 'cita';
      setActiveNav(cur);
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; window.requestAnimationFrame(check); } }, { passive: true });
    check();
  }

  function goTo(id) {
    var el = document.getElementById(id); if (!el) return;
    closeMenu(); closeSearch();
    el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    try { window.history.replaceState(null, '', '#' + id); } catch (e) { /* sin historial */ }
    el.classList.remove('arrive'); void el.offsetWidth; el.classList.add('arrive');
  }

  function closeMenu() {
    var m = $('#mnav'), b = $('#burger'); if (!m) return;
    m.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Abrir menú');
    b.innerHTML = ui('menu', 22);
    setTimeout(setHeaderVar, 380);
  }
  function toggleMenu() {
    var m = $('#mnav'), b = $('#burger');
    var open = !m.classList.contains('open');
    m.classList.toggle('open', open);
    b.setAttribute('aria-expanded', String(open)); b.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    b.innerHTML = ui(open ? 'close' : 'menu', 22);
    setTimeout(setHeaderVar, 380);
  }

  /* =================== 8. BUSCADOR EN VIVO =================== */

  function catName(id) { var c = CATS.filter(function (x) { return x.id === id; })[0]; return c ? c.name : ''; }
  function findProduct(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }

  function closeSearch() {
    var r = $('#s-res'); if (!r) return;
    r.hidden = true; $('#q').setAttribute('aria-expanded', 'false');
  }
  function runSearch(q) {
    var box = $('#s-res'), live = $('#s-live');
    var query = norm(q).trim();
    if (!query) { closeSearch(); live.textContent = ''; return; }
    var terms = query.split(/\s+/);
    var hits = PRODUCTS.map(function (p) {
      var name = norm(p.name), hay = name + ' ' + norm(p.desc) + ' ' + norm(catName(p.cat));
      var score = 0;
      terms.forEach(function (t) { if (name.indexOf(t) > -1) score += 3; else if (hay.indexOf(t) > -1) score += 1; else score -= 100; });
      return { p: p, score: score };
    }).filter(function (x) { return x.score > 0; }).sort(function (a, b) { return b.score - a.score; }).slice(0, 6);

    var html = '';
    if (/encuadern|espiral|canutillo|imprim|tapas|termic|grapa/.test(query)) {
      html += '<p class="s-head">Servicios</p><div class="s-row"><button class="s-go" data-action="goto" data-id="encuadernacion"><span class="s-th" style="--tint:#DCE8E0">' + art('spiral', TINTS[0]) + '</span><span class="s-nm"><strong>Configurar una encuadernación</strong><span>Precio en vivo según tamaño, caras y tapas</span></span></button></div>';
    }
    if (hits.length) {
      html += '<p class="s-head">Productos</p>' + hits.map(function (h) {
        var p = h.p;
        return '<div class="s-row"><button class="s-go" data-action="go-product" data-id="' + p.id + '"><span class="s-th" style="--tint:' + TINTS_BG[p.tint] + '">' + art(p.art, TINTS[p.tint]) + '</span><span class="s-nm"><strong>' + esc(p.name) + '</strong><span>' + esc(catName(p.cat)) + '</span></span></button><span class="s-price">' + money(p.price) + '</span><button class="s-add" data-action="add" data-id="' + p.id + '" aria-label="Añadir ' + esc(p.name) + ' a la bolsa">' + ui('plus', 18) + '</button></div>';
      }).join('');
    } else if (!html) {
      html = '<p class="s-empty">No encontramos «' + esc(q.trim()) + '». Prueba con «cuaderno», «BIC» o «periódico».</p>';
    }
    box.innerHTML = html; box.hidden = false; $('#q').setAttribute('aria-expanded', 'true');
    live.textContent = hits.length ? plural(hits.length, 'resultado', 'resultados') : 'Sin resultados';
  }

  /* =================== 9. BANNERS DE TEMPORADA =================== */

  function bannerShow(i) {
    var n = BANNERS.length;
    state.bn.i = (i + n) % n;
    $$('.bn-slide').forEach(function (s, k) {
      var on = k === state.bn.i;
      s.classList.toggle('on', on);
      if (on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
      var b = $('button', s); if (b) b.tabIndex = on ? 0 : -1;
    });
    $$('#bn-dots button').forEach(function (d, k) { if (k === state.bn.i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
  }
  function bannerPlayUi() {
    var b = $('#bn-play'); if (!b) return;
    b.innerHTML = ui(state.bn.playing ? 'minus' : 'right', 18);
    b.setAttribute('aria-label', state.bn.playing ? 'Pausar rotación de banners' : 'Reanudar rotación de banners');
    $('#bn-track').setAttribute('aria-live', state.bn.playing ? 'off' : 'polite');
  }
  function bannerTick() {
    clearInterval(state.bn.timer);
    if (!state.bn.playing || state.bn.hover) return;
    state.bn.timer = setInterval(function () { bannerShow(state.bn.i + 1); }, 6500);
  }
  function initBanners() {
    state.bn.playing = !reduceMotion();
    bannerPlayUi(); bannerTick();
    var bn = $('#bn');
    bn.addEventListener('mouseenter', function () { state.bn.hover = true; bannerTick(); });
    bn.addEventListener('mouseleave', function () { state.bn.hover = false; bannerTick(); });
    bn.addEventListener('focusin', function () { state.bn.hover = true; bannerTick(); });
    bn.addEventListener('focusout', function () { state.bn.hover = false; bannerTick(); });
  }

  /* =================== 10. CATÁLOGO =================== */

  function cardHtml(p, i) {
    return '<article class="card" id="p-' + p.id + '" tabindex="-1" style="--i:' + i + ';--bgt:' + TINTS_BG[p.tint] + '" aria-label="' + esc(p.name) + '">' +
      '<div class="thumb"><span class="catlabel">' + esc(catName(p.cat)) + '</span><span class="inbag" data-bagid="' + p.id + '" hidden></span>' + art(p.art, TINTS[p.tint]) + '</div>' +
      '<div class="card-b"><h3>' + esc(p.name) + '</h3><p class="desc">' + esc(p.desc) + '</p>' +
      '<div class="card-f"><span class="price">' + money(p.price) + '</span><button class="btn btn-soft btn-add" data-action="add" data-id="' + p.id + '" aria-label="Añadir ' + esc(p.name) + ' a la bolsa">' + ui('plus', 18) + '<span>Añadir</span></button></div></div></article>';
  }
  function renderCatalog() {
    var list = state.cat === 'todo' ? PRODUCTS : PRODUCTS.filter(function (p) { return p.cat === state.cat; });
    $('#grid').innerHTML = list.map(cardHtml).join('');
    $('#count').textContent = plural(list.length, 'producto', 'productos');
    $('#panel-cat').setAttribute('aria-labelledby', 'tab-' + state.cat);
    updateCardBadges();
  }
  function selectCat(id, focusTab) {
    state.cat = id;
    $$('.tab').forEach(function (t) {
      var on = t.getAttribute('data-id') === id;
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      if (on && focusTab) t.focus();
    });
    renderCatalog();
  }
  function updateCardBadges() {
    $$('.inbag').forEach(function (b) {
      var q = qtyInBag(b.getAttribute('data-bagid'));
      b.hidden = q === 0; b.textContent = q ? 'En bolsa ×' + q : '';
    });
  }
  function goToProduct(id) {
    var p = findProduct(id); if (!p) return;
    closeSearch();
    if (state.cat !== 'todo' && state.cat !== p.cat) selectCat('todo');
    var el = document.getElementById('p-' + id); if (!el) return;
    el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
    el.classList.add('flash');
    try { el.focus({ preventScroll: true }); } catch (e) { /* sin foco */ }
    setTimeout(function () { el.classList.remove('flash'); }, 2200);
  }

  /* =================== 11. BOLSA DE RECOGIDA =================== */

  function saveBag() { store.set(KEYS.bag, state.bag); }
  function qtyInBag(id) {
    var it = state.bag.filter(function (x) { return x.key === id; })[0];
    return it ? it.qty : 0;
  }
  function bagCount() { return state.bag.reduce(function (s, x) { return s + x.qty; }, 0); }
  function bagLines() {
    return state.bag.map(function (it) {
      if (it.kind === 'prod') {
        var p = findProduct(it.id);
        return { key: it.key, name: p.name, detail: '', price: p.price, qty: it.qty, art: p.art, tint: p.tint, max: 99 };
      }
      return { key: it.key, name: it.name, detail: it.detail, price: it.price, qty: it.qty, art: 'spiral', tint: 0, max: 50 };
    });
  }
  function bagTotal() { return r2(bagLines().reduce(function (s, l) { return s + l.price * l.qty; }, 0)); }

  function addProduct(id) {
    var p = findProduct(id); if (!p) return;
    var it = state.bag.filter(function (x) { return x.key === id; })[0];
    if (it) it.qty = Math.min(99, it.qty + 1); else state.bag.push({ kind: 'prod', key: id, id: id, qty: 1 });
    saveBag(); renderBag(true);
    toast('«' + p.name + '» añadido a tu bolsa.');
  }
  function changeQty(key, d) {
    var it = state.bag.filter(function (x) { return x.key === key; })[0]; if (!it) return;
    it.qty = clampInt(it.qty + d, 1, it.kind === 'bind' ? 50 : 99);
    saveBag(); renderBag();
  }
  function removeItem(key) {
    state.bag = state.bag.filter(function (x) { return x.key !== key; });
    saveBag(); renderBag();
    toast('Artículo quitado de la bolsa.', 'info');
  }

  function renderBag(bump) {
    var n = bagCount();
    var badge = $('#badge'), btn = $('#bagbtn');
    badge.textContent = n > 99 ? '99+' : String(n); badge.setAttribute('data-n', String(n));
    btn.setAttribute('aria-label', 'Abrir bolsa de recogida, ' + plural(n, 'artículo', 'artículos'));
    if (bump) { btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump'); }

    var lines = bagLines();
    $('#dr-sub').textContent = n ? plural(n, 'artículo', 'artículos') + ' · ' + money(bagTotal()) : 'Vacía';
    var body = $('#dr-body'), foot = $('#dr-foot');
    if (!lines.length) {
      body.innerHTML = '<div class="empty">' + ui('bag', 36) + '<strong>Tu bolsa está vacía</strong>Añade productos del catálogo o configura una encuadernación.<br><button class="btn btn-soft" data-action="goto-close" data-id="catalogo">Ver catálogo</button></div>';
      foot.innerHTML = '<button class="btn btn-primary btn-block" disabled>Reservar hora de recogida</button>';
    } else {
      body.innerHTML = lines.map(function (l) {
        return '<div class="dr-item" style="--bgt:' + TINTS_BG[l.tint] + '"><span class="lt">' + art(l.art, TINTS[l.tint]) + '</span><div><p class="dr-nm">' + esc(l.name) + (l.detail ? '<small>' + esc(l.detail) + '</small>' : '') + '</p>' +
          '<div class="dr-ctl"><div class="qty" role="group" aria-label="Cantidad de ' + esc(l.name) + '"><button data-action="qty-dec" data-key="' + esc(l.key) + '" aria-label="Quitar una unidad">' + ui('minus', 16) + '</button><span aria-live="polite">' + l.qty + '</span><button data-action="qty-inc" data-key="' + esc(l.key) + '" aria-label="Añadir una unidad">' + ui('plus', 16) + '</button></div><b class="price">' + money(l.price * l.qty) + '</b></div>' +
          '<button class="rm" data-action="remove-item" data-key="' + esc(l.key) + '" aria-label="Quitar ' + esc(l.name) + ' de la bolsa">' + ui('trash', 15) + 'Quitar</button></div></div>';
      }).join('');
      foot.innerHTML = '<div class="total"><span>Total aproximado</span><strong>' + money(bagTotal()) + '</strong></div><button class="btn btn-primary btn-block btn-lg" data-action="book-from-bag">' + ui('clock', 20) + 'Reservar hora de recogida</button><button class="link-btn" style="align-self:center" data-action="clear-bag">Vaciar la bolsa</button>';
    }
    updateCardBadges();
    renderBookSummary();
  }

  var lastFocus = null;
  function openBag() {
    lastFocus = document.activeElement;
    var d = $('#drawer');
    d.classList.add('open'); d.setAttribute('aria-hidden', 'false');
    $('#scrim').classList.add('on'); document.body.classList.add('noscroll');
    $('#bagbtn').setAttribute('aria-expanded', 'true');
    setTimeout(function () { $('#bag-close').focus(); }, 60);
  }
  function closeBag(restore) {
    var d = $('#drawer'); if (!d.classList.contains('open')) return;
    d.classList.remove('open'); d.setAttribute('aria-hidden', 'true');
    $('#scrim').classList.remove('on'); document.body.classList.remove('noscroll');
    $('#bagbtn').setAttribute('aria-expanded', 'false');
    if (restore !== false && lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) { /* nada */ } }
  }
  function trapFocus(e) {
    var d = $('#drawer'); if (!d.classList.contains('open') || e.key !== 'Tab') return;
    var f = $$('button:not([disabled]),a[href],input', d).filter(function (x) { return x.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* =================== 12. ENCUADERNACIONES =================== */

  function calcBind(c) {
    var sz = BIND.sizes[c.size], ty = BIND.types[c.type], cv = BIND.covers[c.cover];
    var errors = [];
    var pagesOk = /^\d{1,4}$/.test(String(c.pages).trim());
    var pages = pagesOk ? parseInt(c.pages, 10) : 0;
    var copiesOk = /^\d{1,3}$/.test(String(c.copies).trim());
    var copies = copiesOk ? parseInt(c.copies, 10) : 0;
    if (!pagesOk) errors.push('Indica cuántas páginas tiene tu documento (un número entero).');
    else if (pages < 1) errors.push('El documento debe tener al menos 1 página.');
    else if (pages > 1000) errors.push('El máximo es de 1000 páginas por encargo. Para más, escríbenos.');
    if (!copiesOk || copies < 1) errors.push('Indica cuántas copias quieres (mínimo 1).');
    else if (copies > 50) errors.push('El máximo es de 50 copias por encargo.');
    var sheets = pages ? Math.ceil(pages / (c.sides === 'doble' ? 2 : 1)) : 0;
    if (pages >= 1 && sheets > ty.max) errors.push('La encuadernación ' + ty.label.toLowerCase() + ' admite hasta ' + ty.max + ' hojas y tu trabajo tiene ' + sheets + '. Elige otro tipo o reduce las páginas.');
    if (c.type === 'grapa' && c.cover === 'dura') errors.push('La tapa dura no se puede grapar. Elige espiral o térmica, o cambia la tapa.');
    var perPage = sz[c.color === 'color' ? 'color' : 'bn'] * (c.sides === 'doble' ? 0.9 : 1);
    var print = pages * perPage;
    var binding = ty.base * sz.mult + sheets * ty.perSheet;
    var cover = cv.price * sz.mult;
    var unit = r2(print + binding + cover);
    return { pages: pages, copies: copies, sheets: sheets, perPage: perPage, print: r2(print), binding: r2(binding), cover: r2(cover), unit: unit, total: r2(unit * copies), errors: errors };
  }

  function renderBind() {
    var b = state.bind, c = calcBind(b);
    var sz = BIND.sizes[b.size], ty = BIND.types[b.type], cv = BIND.covers[b.cover];
    var info = $('#bf-fileinfo');
    info.innerHTML = b.file
      ? '<div class="fileok">' + ui('check', 22) + '<div><strong>' + esc(b.file.name) + '</strong><span>' + fmtSize(b.file.size) + ' · estimación simulada: ≈ ' + b.file.est + ' páginas. Puedes ajustarlo abajo.</span></div><button type="button" class="link-btn" data-action="remove-file">Quitar</button></div>'
      : '';
    $('#bf-ferr').textContent = b.fileError || '';

    var pi = $('#bf-pages'), ci = $('#bf-copies');
    if (document.activeElement !== pi) pi.value = b.pages;
    if (document.activeElement !== ci) ci.value = b.copies;
    var bad = c.errors.length > 0;
    pi.setAttribute('aria-invalid', String(!/^\d{1,4}$/.test(String(b.pages).trim()) || c.pages < 1 || c.pages > 1000));
    ci.setAttribute('aria-invalid', String(!c.copies || c.copies > 50));

    var rows = '<div class="row"><span>Papel</span><b>' + sz.label + ' · ' + (b.color === 'bn' ? 'B/N' : 'Color') + ' · ' + (b.sides === 'doble' ? 'doble cara' : 'una cara') + '</b></div>' +
      '<div class="row"><span>Páginas</span><b>' + (c.pages || '—') + (c.sheets ? ' (' + plural(c.sheets, 'hoja', 'hojas') + ')' : '') + '</b></div>' +
      '<div class="row"><span>Encuadernación</span><b>' + ty.label + '</b></div>' +
      '<div class="row"><span>Tapas</span><b>' + cv.label + '</b></div>';
    if (!bad) {
      rows += '<div class="row"><span>Impresión</span><b>' + money(c.print) + '</b></div><div class="row"><span>Encuadernación</span><b>' + money(c.binding) + '</b></div><div class="row"><span>Tapas</span><b>' + money(c.cover) + '</b></div><div class="row"><span>Precio por copia</span><b>' + money(c.unit) + '</b></div><div class="row"><span>Copias</span><b>× ' + c.copies + '</b></div>';
    }
    var errs = '<ul class="errs" id="bf-errs" role="alert">' + c.errors.map(function (e) { return '<li>' + ui('alert', 18) + '<span>' + esc(e) + '</span></li>'; }).join('') + '</ul>';
    $('#bf-sum').innerHTML = '<div class="sum-rows">' + rows + '</div>' + errs +
      '<div class="total"><span>Total aproximado</span><strong>' + (bad ? '—' : money(c.total)) + '</strong></div>' +
      '<button type="button" class="btn btn-primary btn-block btn-lg" data-action="add-bind"' + (bad ? ' disabled' : '') + '>' + ui('bag', 20) + 'Añadir a la bolsa</button>' +
      '<p class="note">Precio aproximado de impresión y encuadernación. Lo confirmamos en tienda al preparar tu pedido.</p>';
    if (!c.errors.length) $('#bf-errs').remove();
  }

  function handleFile(file) {
    var b = state.bind;
    if (!file) return;
    var ext = (file.name.split('.').pop() || '').toLowerCase();
    var allowed = ['pdf', 'doc', 'docx', 'odt', 'txt', 'jpg', 'jpeg', 'png'];
    if (allowed.indexOf(ext) < 0) { b.fileError = 'Formato no admitido. Usa PDF, Word, ODT, TXT, JPG o PNG.'; b.file = null; renderBind(); return; }
    if (file.size > 40 * 1024 * 1024) { b.fileError = 'El archivo supera los 40 MB. Prueba a comprimirlo o tráelo en tienda.'; b.file = null; renderBind(); return; }
    var div = ext === 'pdf' ? 75000 : (ext === 'docx' || ext === 'doc' || ext === 'odt') ? 28000 : ext === 'txt' ? 3000 : 400000;
    var est = Math.min(600, Math.max(1, Math.round(file.size / div)));
    b.fileError = ''; b.file = { name: file.name, size: file.size, ext: ext, est: est };
    b.pages = String(est);
    renderBind();
    toast('Archivo cargado: estimamos ≈ ' + est + ' páginas.', 'info');
  }

  function addBind() {
    var b = state.bind, c = calcBind(b);
    if (c.errors.length) { toast(c.errors[0], 'err'); return; }
    var sz = BIND.sizes[b.size], ty = BIND.types[b.type], cv = BIND.covers[b.cover];
    var key = 'b' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    var detail = sz.label + ' · ' + (b.color === 'bn' ? 'B/N' : 'color') + ' · ' + (b.sides === 'doble' ? 'doble cara' : 'una cara') + ' · ' + c.pages + ' págs. · tapas ' + cv.label.toLowerCase() + (b.file ? ' · ' + b.file.name : '');
    state.bag.push({ kind: 'bind', key: key, name: 'Encuadernación ' + ty.label.toLowerCase(), detail: detail, price: c.unit, qty: c.copies });
    saveBag(); renderBag(true);
    toast('Encuadernación añadida: ' + money(c.total) + ' en total.');
  }

  /* =================== 13. CITA, FRANJAS Y TICKET =================== */

  function hm(m) { return Math.floor(m / 60) + ':' + pad(m % 60); }
  function hm2(m) { return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }
  function dayKey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

  // Bloques de apertura de un día, en minutos
  function hoursFor(d) {
    var dow = d.getDay(), key = pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    if (dow === 0 || CLOSED_DAYS.indexOf(key) > -1) return [];
    if (dow === 6) return [[570, 810]];
    var b = [[540, 810], [960, 1200]];
    return MORNING_ONLY.indexOf(key) > -1 ? [b[0]] : b;
  }
  function slotTimes(d) {
    var out = [];
    hoursFor(d).forEach(function (blk) {
      for (var m = blk[0]; m + 30 <= blk[1]; m += 30) out.push({ m: m, t: hm2(m), part: m < 900 ? 'Mañana' : 'Tarde' });
    });
    return out;
  }
  // Próximos días con alguna franja aún por delante
  function openDays() {
    var now = new Date(), out = [];
    for (var i = 0; i < 30 && out.length < 7; i++) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      var times = slotTimes(d).filter(function (s) {
        return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, s.m).getTime() > now.getTime() + 15 * 60000;
      });
      if (times.length) out.push({ key: dayKey(d), date: d, slots: times });
    }
    return out;
  }
  function longDay(d) { return DOWL[d.getDay()] + ' ' + d.getDate() + ' de ' + MONL[d.getMonth()]; }

  function getSlots() {
    var s = store.get(KEYS.slots, {});
    return s && typeof s === 'object' && !Array.isArray(s) ? s : {};
  }
  function isReserved(slots, day, t) { return !!(slots[day] && slots[day][t]); }

  // Datos de ejemplo: algunas franjas ya ocupadas (por ejemplo, las 16:00)
  function seedSlots() {
    var slots = getSlots(), today = dayKey(new Date());
    Object.keys(slots).forEach(function (k) { if (k < today) delete slots[k]; });
    if (!store.get(KEYS.seeded, false)) {
      var days = openDays(), w = 0, codes = ['PIC-7K2Q', 'PIC-3MX9', 'PIC-H4DE', 'PIC-9RTB', 'PIC-2WNA'], ci = 0;
      var put = function (key, t, days0) {
        var d = days0.filter(function (x) { return x.key === key; })[0];
        if (!d || !d.slots.some(function (s) { return s.t === t; })) return;
        slots[key] = slots[key] || {};
        if (!slots[key][t]) slots[key][t] = { code: codes[ci++ % codes.length], name: 'Vecino', seed: true };
      };
      days.forEach(function (d) {
        var wd = d.date.getDay();
        if (wd >= 1 && wd <= 5 && w < 3) { put(d.key, '16:00', days); put(d.key, '18:30', days); w++; }
      });
      if (days[0]) put(days[0].key, '10:30', days);
      if (days[1]) put(days[1].key, '12:00', days);
      store.set(KEYS.seeded, true);
    }
    store.set(KEYS.slots, slots);
  }

  function genCode(slots) {
    var al = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', code, tries = 0;
    var used = {};
    Object.keys(slots).forEach(function (d) { Object.keys(slots[d]).forEach(function (t) { used[slots[d][t].code] = 1; }); });
    do {
      code = 'PIC-' + rep(4, function () { return al.charAt(Math.floor(Math.random() * al.length)); });
      tries++;
    } while (used[code] && tries < 50);
    return code;
  }

  function bookShell() {
    return '<div class="book-grid">' +
      '<form class="panel" id="bk-form" novalidate>' +
        '<h3>Tus datos</h3><p class="hint" style="margin-bottom:16px">Solo necesitamos tu nombre para etiquetar el pedido.</p>' +
        '<div class="field"><label for="bk-name">Nombre</label><input type="text" id="bk-name" autocomplete="given-name" maxlength="40" aria-describedby="bk-name-err" placeholder="Por ejemplo, Marta"><p class="err" id="bk-name-err" role="alert"></p></div>' +
        '<div class="field"><label for="bk-phone">Teléfono <span class="opt-t">(opcional, por si hay cambios)</span></label><input type="tel" id="bk-phone" autocomplete="tel" inputmode="tel" maxlength="16" aria-describedby="bk-phone-err" placeholder="600 123 456"><p class="err" id="bk-phone-err" role="alert"></p></div>' +
        '<h3 id="bk-day-h" style="margin-top:6px">Elige el día</h3><div class="days" id="bk-days" role="group" aria-labelledby="bk-day-h"></div>' +
        '<h3 id="bk-slot-h" style="margin-top:10px">Elige la franja</h3>' +
        '<div class="legend" aria-hidden="true"><span><i></i>Libre</span><span><i class="l-sel"></i>Tu elección</span><span><i class="l-res"></i>Reservada</span></div>' +
        '<div id="bk-slots" role="group" aria-labelledby="bk-slot-h"></div><p class="err" id="bk-slot-err" role="alert" style="margin-top:10px"></p>' +
      '</form>' +
      '<aside class="panel sum" aria-labelledby="bk-sum-h"><h3 id="bk-sum-h">Resumen de tu recogida</h3><div id="bk-sum"></div><p class="err" id="bk-items-err" role="alert" style="margin-bottom:10px"></p>' +
        '<button type="button" class="btn btn-primary btn-block btn-lg" data-action="confirm-booking">' + ui('ticket', 20) + 'Confirmar reserva</button><p class="note">Pagas en tienda al recoger. Te guardamos el pedido 15 minutos desde tu hora.</p></aside>' +
      '</div>';
  }

  function renderBooking() {
    var host = $('#book'); if (!host) return;
    if (state.ticket) { host.dataset.mode = 'ticket'; host.innerHTML = ticketHtml(state.ticket); return; }
    if (host.dataset.mode !== 'form') {
      host.dataset.mode = 'form'; host.innerHTML = bookShell();
      $('#bk-name').value = state.booking.name; $('#bk-phone').value = state.booking.phone;
    }
    renderDays(); renderSlotGrid(); renderBookSummary();
  }

  function renderDays() {
    var el = $('#bk-days'); if (!el) return;
    var days = openDays(), slots = getSlots();
    if (!days.some(function (d) { return d.key === state.booking.day; })) {
      var firstFree = days.filter(function (d) { return d.slots.some(function (s) { return !isReserved(slots, d.key, s.t); }); })[0];
      state.booking.day = firstFree ? firstFree.key : (days[0] ? days[0].key : null);
      state.booking.slot = null;
    }
    el.innerHTML = days.map(function (d) {
      var free = d.slots.filter(function (s) { return !isReserved(slots, d.key, s.t); }).length;
      return '<button type="button" class="day" data-action="pick-day" data-day="' + d.key + '" aria-pressed="' + (d.key === state.booking.day) + '"' + (free ? '' : ' disabled') + ' aria-label="' + longDay(d.date) + ', ' + (free ? plural(free, 'franja libre', 'franjas libres') : 'completo') + '"><span>' + DOW[d.date.getDay()] + '</span><b>' + d.date.getDate() + '</b><span>' + MON[d.date.getMonth()] + '</span><small>' + (free ? plural(free, 'libre', 'libres') : 'Completo') + '</small></button>';
    }).join('');
  }

  function renderSlotGrid() {
    var el = $('#bk-slots'); if (!el) return;
    var days = openDays(), slots = getSlots();
    var day = days.filter(function (d) { return d.key === state.booking.day; })[0];
    if (!day) { el.innerHTML = '<p class="hint">No hay franjas disponibles ahora mismo. Llámanos y lo vemos.</p>'; return; }
    if (state.booking.slot && (isReserved(slots, day.key, state.booking.slot) || !day.slots.some(function (s) { return s.t === state.booking.slot; }))) state.booking.slot = null;
    var parts = {};
    day.slots.forEach(function (s) { (parts[s.part] = parts[s.part] || []).push(s); });
    el.innerHTML = Object.keys(parts).map(function (name) {
      return '<p class="part">' + name + '</p><div class="slots">' + parts[name].map(function (s) {
        var res = isReserved(slots, day.key, s.t), sel = state.booking.slot === s.t;
        if (res) return '<button type="button" class="slot" disabled aria-label="' + s.t + ', reservada, no disponible">' + ui('lock', 15) + '<s>' + s.t + '</s></button>';
        return '<button type="button" class="slot" data-action="pick-slot" data-t="' + s.t + '" aria-pressed="' + sel + '" aria-label="' + s.t + (sel ? ', seleccionada' : ', libre') + '">' + s.t + '</button>';
      }).join('') + '</div>';
    }).join('');
  }

  function renderBookSummary() {
    var el = $('#bk-sum'); if (!el) return;
    var lines = bagLines();
    if (!lines.length) {
      el.innerHTML = '<div class="empty"><strong>Aún no hay artículos</strong>Añade algo a tu bolsa para poder reservar la recogida.<br><button type="button" class="btn btn-soft" data-action="load-example">Cargar un ejemplo</button> <button type="button" class="btn btn-secondary" data-action="goto" data-id="catalogo">Ver catálogo</button></div>';
      return;
    }
    el.innerHTML = '<div class="lines">' + lines.map(function (l) {
      return '<div class="line" style="--bgt:' + TINTS_BG[l.tint] + '"><span class="lt">' + art(l.art, TINTS[l.tint]) + '</span><span class="ln">' + esc(l.name) + ' × ' + l.qty + (l.detail ? '<small>' + esc(l.detail) + '</small>' : '') + '</span><b>' + money(l.price * l.qty) + '</b></div>';
    }).join('') + '</div><div class="total"><span>Total a pagar en tienda</span><strong>' + money(bagTotal()) + '</strong></div><button type="button" class="link-btn" data-action="open-bag">Cambiar artículos</button>';
    var e = $('#bk-items-err'); if (e) e.textContent = '';
  }

  function setErr(inputId, errId, msg) {
    var e = $('#' + errId); if (e) e.textContent = msg || '';
    var i = inputId ? $('#' + inputId) : null; if (i) i.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  function validName(v) { return /^[\p{L}][\p{L}\s'.\-]{1,39}$/u.test(v.trim()); }
  function validPhone(v) { var t = v.replace(/[\s.\-]/g, ''); return t === '' || /^(\+34)?[6-9]\d{8}$/.test(t); }

  function confirmBooking() {
    var bk = state.booking, ok = true, first = null;
    bk.name = ($('#bk-name').value || '').trim(); bk.phone = ($('#bk-phone').value || '').trim();
    if (!validName(bk.name)) { setErr('bk-name', 'bk-name-err', 'Escribe tu nombre (mínimo 2 letras, sin números).'); ok = false; first = first || $('#bk-name'); } else setErr('bk-name', 'bk-name-err', '');
    if (!validPhone(bk.phone)) { setErr('bk-phone', 'bk-phone-err', 'Revisa el teléfono: 9 cifras que empiecen por 6, 7, 8 o 9.'); ok = false; first = first || $('#bk-phone'); } else setErr('bk-phone', 'bk-phone-err', '');
    if (!bk.day || !bk.slot) { setErr(null, 'bk-slot-err', 'Elige un día y una franja libre para tu recogida.'); ok = false; first = first || $('#bk-days'); } else setErr(null, 'bk-slot-err', '');
    if (!state.bag.length) { setErr(null, 'bk-items-err', 'Tu bolsa está vacía. Añade al menos un artículo.'); ok = false; } else setErr(null, 'bk-items-err', '');
    if (!ok) { if (first && first.focus) first.focus(); toast('Revisa los campos marcados.', 'err'); return; }

    var slots = getSlots();
    if (isReserved(slots, bk.day, bk.slot)) {
      bk.slot = null; renderDays(); renderSlotGrid();
      setErr(null, 'bk-slot-err', 'Esa franja se acaba de reservar. Elige otra, por favor.');
      toast('Esa franja ya no está disponible.', 'err'); return;
    }
    var code = genCode(slots);
    slots[bk.day] = slots[bk.day] || {};
    slots[bk.day][bk.slot] = { code: code, name: bk.name };
    store.set(KEYS.slots, slots);

    var date = openDays().filter(function (d) { return d.key === bk.day; })[0];
    var parts = bk.day.split('-');
    var d0 = date ? date.date : new Date(+parts[0], +parts[1] - 1, +parts[2]);
    var ticket = {
      code: code, name: bk.name, day: bk.day, dayLabel: longDay(d0), time: bk.slot,
      items: bagLines().map(function (l) { return { name: l.name, detail: l.detail, qty: l.qty, total: r2(l.price * l.qty) }; }),
      total: bagTotal(), createdAt: Date.now()
    };
    store.set(KEYS.ticket, ticket); state.ticket = ticket;
    state.bag = []; saveBag();
    state.booking.slot = null;
    renderBag(); renderBooking();
    var h = $('#tk-h'); if (h) { h.focus({ preventScroll: true }); }
    var sec = document.getElementById('cita'); if (sec) sec.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    toast('Reserva confirmada: ' + code + '.');
  }

  function barcode(code) {
    var x = 0, out = '';
    var seq = code + code.split('').reverse().join('');
    for (var i = 0; i < seq.length; i++) {
      var c = seq.charCodeAt(i);
      var w = 1 + ((c * (i + 3)) % 3);
      if (i % 1 === 0) { out += '<rect x="' + x + '" y="0" width="' + w + '" height="44" fill="' + INK + '"/>'; }
      x += w + 1 + ((c + i) % 2);
    }
    return '<svg class="tk-bars" viewBox="0 0 ' + x + ' 44" preserveAspectRatio="none" role="img" aria-label="Código de barras decorativo">' + out + '</svg>';
  }

  function ticketHtml(t) {
    var items = t.items.map(function (i) {
      return '<li><span>' + esc(i.name) + ' × ' + i.qty + (i.detail ? '<small>' + esc(i.detail) + '</small>' : '') + '</span><b>' + money(i.total) + '</b></li>';
    }).join('');
    var qty = t.items.reduce(function (s, i) { return s + i.qty; }, 0);
    return '<div class="ticket-wrap">' +
      '<div class="done"><span class="ok">' + ui('check', 24) + '</span><h3 id="tk-h" tabindex="-1">¡Reserva confirmada, ' + esc(t.name) + '!</h3></div>' +
      '<div class="ticket" role="group" aria-label="Ticket de recogida ' + esc(t.code) + '">' +
        '<div class="tk-head">' + logo(30) + '<div><strong>Papelería Picasso</strong><span>Ticket de recogida</span></div></div>' +
        '<p class="tk-lbl">Código de reserva</p><p class="tk-code" id="tk-code">' + esc(t.code) + '</p>' + barcode(t.code) +
        '<dl class="tk-grid"><div><dt>Día</dt><dd>' + esc(t.dayLabel) + '</dd></div><div><dt>Hora</dt><dd>' + esc(t.time) + '</dd></div><div><dt>Nombre</dt><dd>' + esc(t.name) + '</dd></div><div><dt>Artículos</dt><dd>' + qty + '</dd></div></dl>' +
        '<ul class="tk-items">' + items + '</ul>' +
        '<div class="tk-total"><span>A pagar en tienda</span><strong>' + money(t.total) + '</strong></div>' +
        '<p class="tk-note">Presenta este código en el mostrador. Guardamos tu pedido 15 minutos desde la hora reservada.</p>' +
      '</div>' +
      '<div class="tk-actions"><button type="button" class="btn btn-primary" data-action="copy-code">' + ui('copy', 18) + 'Copiar código</button><button type="button" class="btn btn-secondary" data-action="new-booking">Hacer otra reserva</button></div>' +
    '</div>';
  }

  function copyCode() {
    var t = state.ticket; if (!t) return;
    var fallback = function () {
      var el = $('#tk-code');
      if (el && window.getSelection) { var r = document.createRange(); r.selectNodeContents(el); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }
      toast('Copia el código seleccionado con Ctrl+C.', 'info');
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t.code).then(function () { toast('Código ' + t.code + ' copiado.'); }, fallback);
      } else fallback();
    } catch (e) { fallback(); }
  }

  /* =================== 14. FOOTER, FAQ Y REINICIO =================== */

  function renderStatus() {
    var el = $('#status'); if (!el) return;
    var now = new Date(), m = now.getHours() * 60 + now.getMinutes();
    var blocks = hoursFor(now), txt = '', open = false, i;
    for (i = 0; i < blocks.length; i++) {
      if (m >= blocks[i][0] && m < blocks[i][1]) { open = true; txt = 'Abierto ahora · cierra a las ' + hm(blocks[i][1]); break; }
      if (m < blocks[i][0]) { txt = 'Cerrado · abre hoy a las ' + hm(blocks[i][0]); break; }
    }
    if (!txt) {
      for (var k = 1; k <= 8; k++) {
        var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + k), b = hoursFor(d);
        if (b.length) { txt = 'Cerrado · abre ' + (k === 1 ? 'mañana' : 'el ' + DOWL[d.getDay()]) + ' a las ' + hm(b[0][0]); break; }
      }
    }
    el.classList.toggle('open', open);
    el.lastChild.textContent = txt;
  }

  function renderReset(confirming) {
    var el = $('#reset'); if (!el) return;
    var showBar = state.notif.closed ? '<button class="link-btn" data-action="notif-show">Mostrar avisos</button>' : '';
    el.innerHTML = showBar + (confirming
      ? '<span>¿Borrar bolsa, reservas y avisos de este navegador?</span><button class="btn btn-primary" data-action="reset-yes">Sí, restablecer</button><button class="btn btn-secondary" data-action="reset-no">Cancelar</button>'
      : '<button class="link-btn" data-action="reset-ask">Restablecer datos de la demo</button>');
  }
  function resetDemo() {
    [KEYS.bag, KEYS.slots, KEYS.notif, KEYS.ticket, KEYS.seeded].forEach(function (k) { store.del(k); });
    state.bag = []; state.ticket = null; state.notif = loadNotif();
    state.booking = { name: '', phone: '', day: null, slot: null };
    state.bind = { file: null, fileError: '', pages: '60', copies: '1', size: 'A4', color: 'bn', sides: 'doble', type: 'espiral', cover: 'transparente' };
    $$('#bind-form input[type=radio]').forEach(function (r) {
      var d = { size: 'A4', color: 'bn', sides: 'doble', type: 'espiral', cover: 'transparente' };
      r.checked = d[r.name] === r.value;
    });
    var fi = $('#bf-file'); if (fi) fi.value = '';
    seedSlots(); renderNotif(); renderBag(); renderBind(); renderBooking(); renderReset(false);
    toast('Datos de la demo restablecidos.', 'info');
  }

  function toggleFaq(i) {
    var box = document.getElementById('fq-' + i), btn = document.getElementById('fqb-' + i);
    var open = !box.classList.contains('open');
    box.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open));
  }

  /* =================== 15. EVENTOS =================== */

  var actions = {
    skip: function (t, e) { e.preventDefault(); var m = $('#main'); m.focus({ preventScroll: true }); m.scrollIntoView({ behavior: 'auto', block: 'start' }); },
    goto: function (t) { goTo(t.getAttribute('data-id')); },
    'goto-close': function (t) { closeBag(false); goTo(t.getAttribute('data-id')); },
    add: function (t) { addProduct(t.getAttribute('data-id')); },
    'go-product': function (t) { goToProduct(t.getAttribute('data-id')); },
    'open-bag': function () { openBag(); },
    'close-bag': function () { closeBag(); },
    'toggle-menu': function () { toggleMenu(); },
    'qty-inc': function (t) { changeQty(t.getAttribute('data-key'), 1); },
    'qty-dec': function (t) { changeQty(t.getAttribute('data-key'), -1); },
    'remove-item': function (t) { removeItem(t.getAttribute('data-key')); },
    'clear-bag': function () { state.bag = []; saveBag(); renderBag(); toast('Bolsa vaciada.', 'info'); },
    'book-from-bag': function () { closeBag(false); goTo('cita'); },
    'notif-prev': function () { state.notif.index = (state.notif.index + NOTICES.length - 1) % NOTICES.length; saveNotif(); renderNotif(); },
    'notif-next': function () { state.notif.index = (state.notif.index + 1) % NOTICES.length; saveNotif(); renderNotif(); },
    'notif-close': function () { state.notif.closed = true; saveNotif(); renderNotif(); renderReset(false); setTimeout(setHeaderVar, 50); toast('Avisos ocultos. Puedes volver a mostrarlos desde el pie de página.', 'info'); },
    'notif-show': function () { state.notif.closed = false; saveNotif(); renderNotif(); renderReset(false); setTimeout(setHeaderVar, 50); },
    'banner-prev': function () { bannerShow(state.bn.i - 1); bannerTick(); },
    'banner-next': function () { bannerShow(state.bn.i + 1); bannerTick(); },
    'banner-dot': function (t) { bannerShow(parseInt(t.getAttribute('data-i'), 10)); bannerTick(); },
    'banner-play': function () { state.bn.playing = !state.bn.playing; bannerPlayUi(); bannerTick(); },
    'banner-cta': function (t) {
      var go = t.getAttribute('data-go').split(':');
      if (go[0] === 'cat') { selectCat(go[1]); goTo('catalogo'); } else goTo(go[1]);
    },
    cat: function (t) { selectCat(t.getAttribute('data-id')); },
    step: function (t) {
      var key = t.getAttribute('data-target'), d = parseInt(t.getAttribute('data-delta'), 10);
      var cur = parseInt(state.bind[key], 10); if (isNaN(cur)) cur = key === 'pages' ? 0 : 1;
      var lo = 1, hi = key === 'pages' ? 1000 : 50;
      state.bind[key] = String(Math.min(hi, Math.max(lo, cur + d)));
      renderBind();
    },
    'remove-file': function () { state.bind.file = null; state.bind.fileError = ''; var f = $('#bf-file'); if (f) f.value = ''; renderBind(); },
    'add-bind': function () { addBind(); },
    'pick-day': function (t) { state.booking.day = t.getAttribute('data-day'); state.booking.slot = null; setErr(null, 'bk-slot-err', ''); renderDays(); renderSlotGrid(); },
    'pick-slot': function (t) { state.booking.slot = t.getAttribute('data-t'); setErr(null, 'bk-slot-err', ''); renderSlotGrid(); },
    'confirm-booking': function () { confirmBooking(); },
    'copy-code': function () { copyCode(); },
    'new-booking': function () { state.ticket = null; store.del(KEYS.ticket); state.booking.slot = null; renderBooking(); var n = $('#bk-name'); if (n) n.focus({ preventScroll: true }); },
    'load-example': function () {
      ['p23', 'p09'].forEach(function (id) { var it = state.bag.filter(function (x) { return x.key === id; })[0]; if (!it) state.bag.push({ kind: 'prod', key: id, id: id, qty: 1 }); });
      saveBag(); renderBag(true); toast('Ejemplo cargado: prensa del día y cuaderno milimetrado.', 'info');
    },
    faq: function (t) { toggleFaq(t.getAttribute('data-i')); },
    'reset-ask': function () { renderReset(true); var b = $('[data-action="reset-yes"]'); if (b) b.focus(); },
    'reset-no': function () { renderReset(false); },
    'reset-yes': function () { resetDemo(); }
  };

  function bindEvents() {
    // Clics delegados con data-action
    document.addEventListener('click', safe(function (e) {
      var nav = e.target.closest('a[data-nav]');
      if (nav) { e.preventDefault(); goTo(nav.getAttribute('data-nav')); return; }
      var t = e.target.closest('[data-action]');
      if (t) { var fn = actions[t.getAttribute('data-action')]; if (fn) fn(t, e); }
      if (!e.target.closest('#search')) closeSearch();
    }));

    // Teclado global: Escape y atrapar foco en la bolsa
    document.addEventListener('keydown', safe(function (e) {
      if (e.key === 'Escape') {
        if ($('#drawer').classList.contains('open')) { closeBag(); return; }
        var r = $('#s-res');
        if (r && !r.hidden) { closeSearch(); $('#q').focus(); return; }
        if ($('#mnav').classList.contains('open')) { closeMenu(); $('#burger').focus(); }
      }
      trapFocus(e);
    }));

    // Buscador
    var q = $('#q');
    q.addEventListener('input', safe(function () { runSearch(q.value); }));
    q.addEventListener('focus', safe(function () { if (q.value.trim()) runSearch(q.value); }));
    q.addEventListener('keydown', safe(function (e) {
      if (e.key === 'ArrowDown') { var b = $('#s-res button'); if (b) { e.preventDefault(); b.focus(); } }
      if (e.key === 'Enter') { var g = $('#s-res .s-go[data-action="go-product"]'); if (g) { e.preventDefault(); goToProduct(g.getAttribute('data-id')); } }
    }));
    $('#s-res').addEventListener('keydown', safe(function (e) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      var bs = $$('#s-res button'), i = bs.indexOf(document.activeElement);
      e.preventDefault();
      if (e.key === 'ArrowUp' && i <= 0) { q.focus(); return; }
      var n = bs[e.key === 'ArrowDown' ? Math.min(bs.length - 1, i + 1) : i - 1]; if (n) n.focus();
    }));

    // Pestañas del catálogo con flechas
    $('#tabs').addEventListener('keydown', safe(function (e) {
      var tabs = $$('.tab'), i = tabs.indexOf(document.activeElement); if (i < 0) return;
      var n = -1;
      if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = tabs.length - 1;
      if (n > -1) { e.preventDefault(); selectCat(tabs[n].getAttribute('data-id'), true); }
    }));

    // Formulario de encuadernación
    var bf = $('#bind-form');
    bf.addEventListener('change', safe(function (e) {
      var t = e.target;
      if (t.type === 'radio' && state.bind.hasOwnProperty(t.name)) { state.bind[t.name] = t.value; renderBind(); }
      if (t.id === 'bf-file') handleFile(t.files && t.files[0]);
    }));
    bf.addEventListener('input', safe(function (e) {
      if (e.target.id === 'bf-pages') { state.bind.pages = e.target.value; if (state.bind.file) state.bind.file.manual = true; renderBind(); }
      if (e.target.id === 'bf-copies') { state.bind.copies = e.target.value; renderBind(); }
    }));
    bf.addEventListener('submit', function (e) { e.preventDefault(); });
    var drop = $('#drop');
    ['dragenter', 'dragover'].forEach(function (n) { drop.addEventListener(n, function (e) { e.preventDefault(); drop.classList.add('drag'); }); });
    ['dragleave', 'drop'].forEach(function (n) { drop.addEventListener(n, function (e) { e.preventDefault(); drop.classList.remove('drag'); }); });
    drop.addEventListener('drop', safe(function (e) { var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; if (f) handleFile(f); }));

    // Formulario de cita (los campos se recrean, por eso se delega en #book)
    var book = $('#book');
    book.addEventListener('input', safe(function (e) {
      if (e.target.id === 'bk-name') { state.booking.name = e.target.value; if (validName(e.target.value)) setErr('bk-name', 'bk-name-err', ''); }
      if (e.target.id === 'bk-phone') { state.booking.phone = e.target.value; if (validPhone(e.target.value)) setErr('bk-phone', 'bk-phone-err', ''); }
    }));
    book.addEventListener('focusout', safe(function (e) {
      if (e.target.id === 'bk-name' && e.target.value.trim() && !validName(e.target.value)) setErr('bk-name', 'bk-name-err', 'Escribe tu nombre (mínimo 2 letras, sin números).');
      if (e.target.id === 'bk-phone' && !validPhone(e.target.value)) setErr('bk-phone', 'bk-phone-err', 'Revisa el teléfono: 9 cifras que empiecen por 6, 7, 8 o 9.');
    }));
    book.addEventListener('submit', safe(function (e) { e.preventDefault(); confirmBooking(); }));

    // Cambios hechos desde otra pestaña
    window.addEventListener('storage', safe(function (e) {
      if (e.key === KEYS.slots) { renderDays(); renderSlotGrid(); }
      if (e.key === KEYS.bag) { state.bag = loadBag(); renderBag(); }
      if (e.key === KEYS.notif) { state.notif = loadNotif(); renderNotif(); renderReset(false); }
    }));
    window.addEventListener('resize', safe(setHeaderVar));
  }

  /* =================== 16. ARRANQUE =================== */

  function init() {
    // Fuente Plus Jakarta Sans (si no carga, se usa Inter o la sans-serif del sistema)
    try {
      var lk = document.createElement('link');
      lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(lk);
    } catch (e) { /* sin fuente externa */ }
    if (!document.title) document.title = 'Papelería Picasso';
    document.documentElement.lang = 'es';
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    var app = document.getElementById('app');
    if (!app) { app = document.createElement('div'); app.id = 'app'; document.body.appendChild(app); }

    buildShell();
    state.bag = loadBag();
    state.notif = loadNotif();
    state.ticket = loadTicket();

    var steps = [seedSlots, renderNotif, renderCatalog, renderBind, renderBag, renderBooking, renderReset, renderStatus, bindEvents, initBanners, initSpy, setHeaderVar];
    steps.forEach(function (fn) {
      try { fn(); } catch (e) { /* un fallo aislado no debe romper el resto de la página */ }
    });
    try { renderReset(false); } catch (e) { /* nada */ }
    setInterval(safe(renderStatus), 60000);
    setInterval(safe(function () { if ($('#book').dataset.mode === 'form') { renderDays(); renderSlotGrid(); } }), 120000);

    if (window.ResizeObserver) { try { new ResizeObserver(setHeaderVar).observe($('#hdr')); } catch (e) { /* nada */ } }
    var h = (window.location.hash || '').replace('#', '');
    if (h && document.getElementById(h) && ['inicio', 'catalogo', 'encuadernacion', 'cita'].indexOf(h) > -1) {
      setTimeout(function () { goTo(h); }, 120);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();