window.CT_FLOW_BUILDER=(()=>{
let selected="society";
const gates={
secret:["¿Registro válido y consentimiento?","¿Sigue siendo elegible antes del envío?"],
arrival:["¿Suscriptor elegible sin comunicación equivalente?","¿Ya recibió el mismo hito?"],
tour:["¿Contacto identificado y consentimiento?","¿House Tour sigue incompleto después de 24 h?"],
society:["¿Alta válida y consentimiento?","¿Founding confirmado?"],
founding:["¿Alta Society válida y número único confirmado?","¿Se ha habilitado el acceso o completado el cupo?"],
mexwait:["¿Registro válido para Drop 001?","¿Sigue en prelanzamiento y sin compra?"],
mexnews:["¿Interés en México y consentimiento?","¿Recibió comunicación equivalente?"],
love:["¿Afinidad joyería y consentimiento?","¿Contenido equivalente recibido?"],
launch:["¿Ventana de acceso y segmento elegible?","¿Ya compró?"],
browse:["¿Visita identificada y consentimiento?","¿Sin bolsa, checkout ni compra?"],
cart:["¿Bolsa identificada y consentimiento?","¿Sin checkout ni compra y con stock?"],
checkout:["¿Checkout identificado y consentimiento?","¿Sin pedido y con stock?"],
post:["¿Pedido confirmado?","¿Evento de entrega o elegibilidad confirmado?"],
voices:["¿Consentimiento y contenido validado?","¿Comunicación equivalente enviada?"],
collect:["¿Pedido elegible y order_id único?","¿Hito de sello, nivel o inactividad confirmado?"],
gift:["¿Interés y consentimiento?","¿Entrega viable y stock?"],
spring:["¿Afinidad y consentimiento?","¿Sin duplicidad con transición?"],
wish:["¿Wishlist identificada y consentimiento?","¿Sin compra, checkout ni bolsa activa?"],
stock:["¿Aviso solicitado y permiso aplicable?","¿Reposición real confirmada?"],
cross:["¿Entrega confirmada y consentimiento?","¿Complementos disponibles y frecuencia válida?"],
maint:["¿Interés activo y consentimiento?","¿Piezas disponibles?"],
nextnews:["¿Consentimiento y afinidad?","¿Sin duplicidad con Spring Edit?"],
nextwait:["¿Registro válido por edición y consentimiento?","¿Asociación única contacto / drop?"]
};
function render(fs,by,campaigns,state,E){
if(!fs.length)return "";
if(!fs.some(f=>f.id===selected))selected=fs[0].id;
const arrow='<div class="ctfb-wire" aria-hidden="true"></div>';
const end=(t)=>'<div class="ctfb-end">'+E(t)+'</div>';
const node=(kind,title,desc,extra="")=>'<div class="ctfb-node '+kind+'"><div class="ctfb-node-top"><span class="ctfb-icon">'+({trigger:"⚡",split:"⑂",delay:"◷",email:"✉",action:"✓"}[kind]||"•")+'</span><span>'+E(({trigger:"Trigger",split:"Conditional split",delay:"Timing",email:"Email",action:"Acción / evento"}[kind]||kind).toUpperCase())+'</span></div><strong>'+E(title)+'</strong><p>'+E(desc)+'</p>'+extra+'</div>';
const email=(id)=>{const e=by[id];if(!e)return "";const creative=/^(SECRET|ARRIVAL|TOUR|SOCIETY|FOUNDING)-/.test(id);return node("email",e.subject,id+" · "+(e.duplicate?"Referencia compartida → "+e.duplicate:state(e)),'<div class="ctfb-actions"><button class="btn" data-email="'+E(id)+'">Ver ficha</button>'+(creative?'<a class="btn" target="_blank" rel="noopener" href="studios/email/creative-01.html?id='+encodeURIComponent(id)+'">Ver diseño ↗</a>':'')+'</div>')};
const seq=(ids)=>ids.map(id=>{const e=by[id];return e?arrow+node(e.date?"delay":(/día|\+\d|24 h|inmediato/i.test(e.when)?"delay":"action"),e.when,e.date||"Según evento o condición indicada")+arrow+email(id):""}).join("");
const branch=(question,yes,no)=>node("split",question,"Evaluar antes de continuar")+'<div class="ctfb-branches"><div><div class="ctfb-branch-label yes">SÍ</div>'+arrow+yes+'</div><div><div class="ctfb-branch-label no">NO</div>'+arrow+no+'</div></div>';
const show=(f)=>{let g=gates[f.id]||["¿Cumple las condiciones de entrada?","¿Sigue siendo elegible?"];let body="";
if(f.id==="society"){body=branch(g[0],branch(g[1],node("action","Ruta Founding","Sustituye comunicaciones equivalentes; requiere número confirmado",'<button class="btn" data-flow-jump="founding">Abrir flujo Founding</button>')+seq(["FOUNDING-01","FOUNDING-02","FOUNDING-03","SOCIETY-04","SOCIETY-05"])+arrow+end("Fin de bienvenida"),node("action","Ruta Society estándar","5 emails / 10 días")+seq(f.emails)+arrow+end("Fin de bienvenida")),end("No entrar / suprimir"))}
else if(f.id==="tour"){body=branch(g[0],node("delay","+24 h","Desde el inicio del recorrido")+arrow+branch(g[1],email("TOUR-01")+arrow+end("Fin · máximo un recordatorio"),end("Recorrido completado / no enviar")),end("No entrar"))}
else if(f.id==="founding"){body=branch(g[0],node("action","Asignación centralizada","Número único 1–500; no duplicar")+seq(f.emails.slice(0,3))+arrow+node("split","Hitos independientes","No son retrasos consecutivos")+'<div class="ctfb-branches"><div><div class="ctfb-branch-label yes">ACCESO</div>'+seq(["FOUNDING-04"])+arrow+end("Referencia de apertura")+'</div><div><div class="ctfb-branch-label yes">CUPO COMPLETO</div>'+seq(["FOUNDING-05"])+arrow+end("Cerrar reconocimiento")+'</div></div>',node("action","Sin plaza / sin número","Mantener Society estándar")+arrow+end("No enviar Founding"))}
else if(["launch","post","collect"].includes(f.id)){body=branch(g[0],node("action","Comunicaciones por hito","Cada bloque se activa únicamente por su evento, fecha o segmento; no es una secuencia lineal.")+'<div class="ctfb-hits">'+f.emails.map(id=>'<div>'+node("action",by[id].when,"Hito independiente")+arrow+email(id)+'</div>').join("")+'</div>',end("No activar"))}
else {let content=seq(f.emails);if(["arrival","mexnews","love","voices","gift","spring","maint","nextnews"].includes(f.id)){content=node("action","Calendario editorial","Cada envío se evalúa por separado en su fecha.")+'<div class="ctfb-hits">'+f.emails.map(id=>'<div>'+node("delay",by[id].when,by[id].date||"Fecha prevista")+arrow+branch(g[1],end("Suprimir si ya no es elegible"),email(id))+'</div>').join("")+'</div>';if(!["arrival","mexnews","love","voices","nextnews"].includes(f.id))content=seq(f.emails);}
body=branch(g[0],node("action","Reglas de continuidad",f.rule)+content+arrow+end("Fin del recorrido"),end("No entrar / suprimir"))}
return node("trigger",f.title,f.event)+arrow+node("action","Filtros de entrada",f.trigger)+arrow+body};
const options=fs.map(f=>'<button class="ctfb-select '+(f.id===selected?"active":"")+'" data-flow-select="'+E(f.id)+'"><strong>'+E(f.title)+'</strong><small>'+E(campaigns[f.campaign].title)+' · '+f.emails.length+' referencias</small></button>').join("");
const f=fs.find(x=>x.id===selected);
const out='<div class="ctfb-shell"><aside class="ctfb-menu"><h3>Flow Builder</h3><p>Q1 · '+fs.length+' secuencias</p>'+options+'</aside><div class="ctfb-work"><div class="ctfb-toolbar"><div><strong>'+E(f.title)+'</strong><small>'+E(f.type)+' · '+E(campaigns[f.campaign].title)+'</small></div><span class="ctfb-draft">BORRADOR</span><button class="btn" data-flow-zoom="-">−</button><button class="btn" data-flow-zoom="+">+</button></div><div class="ctfb-rule"><b>Audiencia:</b> '+E(f.audience)+'<br><b>Regla:</b> '+E(f.rule)+'</div><div class="ctfb-canvas"><div class="ctfb-diagram">'+show(f)+'</div></div><p class="note">Simulación conceptual inspirada en Klaviyo. Los tiempos se expresan respecto al evento original cuando así constan; validar configuración real. Los nodos de hitos independientes no implican envíos consecutivos.</p></div></div>';
queueMicrotask(()=>{const root=document.querySelector(".ctfb-shell");if(!root)return;root.querySelectorAll("[data-flow-select],[data-flow-jump]").forEach(x=>x.onclick=()=>{const id=x.dataset.flowSelect||x.dataset.flowJump;if(!fs.some(f=>f.id===id)){document.getElementById("month").value="";document.getElementById("campaign").value="";document.getElementById("type").value="";document.getElementById("search").value="";selected=id;document.getElementById("month").dispatchEvent(new Event("input"));return}selected=id;document.getElementById("view").innerHTML=render(fs,by,campaigns,state,E)});let z=1;root.querySelectorAll("[data-flow-zoom]").forEach(x=>x.onclick=()=>{z=Math.max(.65,Math.min(1.3,z+(x.dataset.flowZoom==="+"?.1:-.1)));root.querySelector(".ctfb-diagram").style.zoom=z})});
return out}
return {render}
})();