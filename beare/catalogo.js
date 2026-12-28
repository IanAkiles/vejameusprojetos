const photos={
  "1": "imagens/be-04.webp",
  "2": "imagens/be-10.webp",
  "5": "imagens/be-01.webp",
  "7": "imagens/be-06.webp",
  "8": "imagens/be-08.webp",
  "9": "imagens/be-02.webp",
  "10": "imagens/be-05.webp",
  "11": "imagens/be-11.webp",
  "12": "imagens/be-03.webp",
  "13": "imagens/be-09.webp",
  "14": "imagens/be-17.webp",
  "15": "imagens/be-19.webp",
  "16": "imagens/be-20.webp",
  "18": "imagens/be-18.webp",
  "21": "imagens/be-07.webp",
  "22": "imagens/be-12.webp",
  "23": "imagens/be-13.webp",
  "24": "imagens/be-16.webp",
  "26": "imagens/personalizado.webp",
  "29": "imagens/be-14.webp",
  "30": "imagens/be-15.webp"
};
const PHONE = '5592985010063';
const product = (num, name, group, kind, photo, info) => ({ code: 'BE-'+String(num).padStart(2,'0'), name, group, kind, photo, info });
const products = [
 product(1,'Ursinho na Lua','Bebê','Painel',5,'Lua, nuvens e um ursinho de coroa em tons de azul. Uma ideia para o primeiro aninho ou o chá de bebê.'),
 product(2,'Safári ao Sol','Infantil','Cenário',9,'Leão e girafa com folhagens e cores quentes. Peça as medidas do painel e das figuras.'),
 product(3,'Jardim Encantado','Infantil','Cenário',12,'Flores e borboletas em rosa e lilás. Consulte as peças para montar o jardim atrás da mesa do bolo.'),
 product(4,'Brilho da Virada','Réveillon','Painel',1,'Uma ideia em dourado e marfim para a chegada de 2027. Consulte o prazo e os acabamentos.'),
 product(5,'Fundo do Mar','Infantil','Cenário',10,'Uma onda azul, uma concha rosa e os bichinhos do mar para inspirar uma festa em tons suaves.'),
 product(6,'Voo de Balão','Bebê','Painel',7,'Ursinho no balão em tons de pêssego e creme. Consulte a opção de personalizar o tema para o seu chá.'),
 product(7,'Noite de Gala','Celebrações','Painel',21,'Uma composição em vinho e dourado, com laço em destaque, para um aniversário ou jantar.'),
 product(8,'Turma do Ursinho','Figuras','Peças de mesa',8,'Inspiração com ursinho, presente e estrela. Consulte as medidas e a quantidade de peças para sua mesa.'),
 product(9,'Pequeno Astronauta','Infantil','Cenário',13,'Foguete e astronauta em um céu estrelado. Consulte as figuras que podem acompanhar o painel.'),
 product(10,'Estrela de Prata','Réveillon','Painel',2,'Um painel de linhas onduladas com uma estrela central para as fotos da virada. Consulte os modelos disponíveis.'),
 product(11,'Festa dos Dinos','Infantil','Cenário',11,'Dinossauro e vulcão em tons de verde e terracota. Pergunte sobre as opções de tamanho.'),
 product(12,'Quinze em Lilás','Celebrações','Painel',22,'Uma proposta em lilás e dourado para os 15 anos. Consulte as opções de números e outros detalhes.'),
 product(13,'O Dia do Sim','Celebrações','Cenário',23,'Arcos, coração e flores em uma inspiração para noivado. Informe o espaço disponível.'),
 product(14,'Nuvens e Sonhos','Bebê','Kit decorativo',29,'Uma ideia de céu azul e estrelas para o chá de bebê. Consulte o que está incluído no kit.'),
 product(15,'Bosque de Coelhos','Figuras','Figuras decorativas',30,'Coelhinho, margaridas e cogumelo de jardim. Consulte as figuras separadas e os conjuntos.'),
 product(16,'Formatura','Celebrações','Painel',24,'Capelo e diploma sobre um painel verde com detalhes dourados. Diga a cor da sua turma.'),
 product(17,'Dia de Corrida','Infantil','Cenário',14,'O carrinho vermelho e a bandeira quadriculada dão a largada para um aniversário na pista.'),
 product(18,'Arco-íris Suave','Bebê','Painel',18,'Arco-íris em tons suaves e nuvens para inspirar uma festa de bebê. Informe a largura da sua parede.'),
 product(19,'Dia de Jogo','Infantil','Cenário',15,'Campo, bola e troféu em uma inspiração para uma festa de futebol. Conte as cores do seu time.'),
 product(20,'Circo em Festa','Figuras','Figuras decorativas',16,'Elefantinho e estrela para a mesa do bolo. Consulte o tamanho das peças e a disponibilidade do painel.')
];
const $=q=>document.querySelector(q);
const once=(el,fn)=>$(el).addEventListener('click',fn);
const custom={name:'Tema personalizado',photo:26,info:'Conte o tema, as cores ou os detalhes que imaginou. Se tiver uma foto de referência, envie junto na conversa.'};
let group='Todos', favOnly=false, shown=8, current=null;
const chosen=new Set();
const session={city:'',date:'',action:'Consultar',detail:''};
const datestr=dt=>dt?dt.split('-').reverse().join('/'):'';
function message(p,q){
 let text='Oi, Beare! Vi o catálogo e gostaria de um orçamento';
 if(!p) return text+' para a minha festa. Vocês podem me ajudar a escolher o tema?';
 if(p===custom)text+=' para uma decoração personalizada.';
 else{
 const verb={Alugar:' para alugar',Comprar:' para comprar',Personalizar:' para personalizar',Consultar:' para'};
 text+=(verb[q.action]||verb.Consultar)+' o modelo '+p.name+' ('+p.code+').';
 }
 if(q.date)text+='\nData da festa: '+datestr(q.date);
 if(q.city)text+='\nCidade: '+q.city;
 if(q.detail)text+='\nDetalhes: '+q.detail;
 return text+'\nPodem confirmar o valor, o que está incluído e a disponibilidade'+(q.date?' para essa data':'')+'?';
}
const link=(p,a)=>'https://wa.me/'+PHONE+'?text='+encodeURIComponent(message(p,a));
const ico=s=>'<svg aria-hidden="true"><use href="#'+s+'"/></svg>';
const simpleText=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const groups=['Todos','Infantil','Bebê','Celebrações','Figuras','Réveillon'];
function scrollShop(){document.getElementById('catalogo').scrollIntoView({block:'start'})}
function clear(){group='Todos';favOnly=false;shown=8;$('#query').value='';render()}
function favstate(){
 const n=chosen.size;
 $('#hearts').setAttribute('aria-pressed',String(favOnly));$('#nFav').hidden=n===0;$('#nFav').textContent=n;
 $('#hearts').setAttribute('aria-label',(favOnly?'Voltar ao catálogo':'Ver favoritos')+' ('+n+')');
}
function addCategories(){
 for(const key of groups){
  const chip=document.createElement('button');chip.textContent=key;
  chip.onclick=()=>{group=key;favOnly=false;shown=8;render()};$('#tags').append(chip);
 }
}
function render(){
 favstate();
 for(const chip of $('#tags').children)chip.setAttribute('aria-pressed',String(!favOnly&&chip.textContent===group));
 const search=simpleText($('#query').value);
 const items=products.filter(p=>(favOnly?chosen.has(p.code):group==='Todos'||group===p.group)&&simpleText([p.name,p.kind,p.group,p.code,p.info].join(' ')).includes(search));
 $('#result').textContent=items.length===1?'1 tema encontrado.':items.length+' temas encontrados.';
 $('#blank').hidden=!!items.length;$('#hint').textContent=favOnly&&!chosen.size?'Toque no coração de um tema para guardar seus favoritos durante esta visita.':'Nenhum tema encontrado. Tente outro nome ou veja o catálogo completo.';
 $('#moreWrap').hidden=shown>=items.length;
 const container=$('#grid');container.replaceChildren();
 for(const p of items.slice(0,shown)){
  const el=document.createElement('article');el.className='card';
  el.innerHTML='<button class="photo" aria-label="Ver detalhes de '+p.name+'"><img alt=""></button><button class="icon" aria-label="Favoritar '+p.name+'" aria-pressed="'+chosen.has(p.code)+'">'+ico('heart')+'</button><p class="meta">'+p.kind+' · '+p.code+'</p><h3><button>'+p.name+'</button></h3><a class="talk" rel="noopener noreferrer" target="_blank" aria-label="Pedir '+p.name+' no WhatsApp">'+ico('wa')+'Pedir no WhatsApp</a>';
  el.querySelector('img').src=photos[p.photo];
  el.querySelector('img').alt=p.name+' — imagem ilustrativa';
  el.querySelector('a').href=link(p,session);
  for(const btn of el.querySelectorAll('.photo,h3 button'))btn.onclick=()=>openSheet(p);
  let heart=el.querySelector('.icon');
  heart.onclick=()=>{
   if(chosen.has(p.code))chosen.delete(p.code);else chosen.add(p.code);
   if(favOnly){render();return}
   heart.setAttribute('aria-pressed',String(chosen.has(p.code)));favstate()
  };
  container.append(el);
 }
 const data=[session.action==='Consultar'?'':session.action,datestr(session.date),session.city].filter(Boolean);
 $('#summary').hidden=!data.length;$('#selection').textContent='Minha festa · '+data.join(' · ');
}
function values(){
 return {city:$('#city').value.trim(),date:$('#day').value,detail:$('#note').value.trim(),action:document.querySelector('input[name="way"]:checked').value}
}
const sheet=$('#sheet');
function sync(){
 const q=values();let err='';
 if(!$('#day').validity.valid)err='Confira a data da festa. Escolha hoje ou uma data futura.';
 $('#warning').textContent=err;$('#day').setAttribute('aria-invalid',String(!!err));
 $('#msg').textContent=message(current,q);
 $('#clip span').textContent='Copiar';
 if(err){$('#send').removeAttribute('href');$('#send').setAttribute('aria-disabled','true')}
 else{$('#send').setAttribute('href',link(current,q));$('#send').removeAttribute('aria-disabled')}
 return !err
}
function openSheet(p){
 current=p;
 const date=new Date();$('#day').min=[date.getFullYear(),('0'+(date.getMonth()+1)).slice(-2),('0'+date.getDate()).slice(-2)].join('-');
 $('#day').value=session.date;$('#city').value=session.city;$('#note').value='';
 $('#choices').elements.way.value=p===custom?'Personalizar':session.action;
 sheet.classList.toggle('simple',!p);$('#scene').hidden=!p;
 if(p){$('#big').src=photos[p.photo];$('#big').alt=p.name+' — inspiração ilustrativa'}
 $('#reference').textContent=p?(p===custom?'SOB ENCOMENDA':p.kind+' · '+p.code):'OPCIONAL';
 $('#dlgTitle').textContent=p?p.name:'Minha festa';
 $('#info').textContent=p?p.info:'Preencha o que já souber. Os dados entram nas mensagens dos modelos que você escolher nesta visita.';
 $('#choices fieldset').hidden=p===custom;
 for(const elem of ['#extra','#preview','#send'])$(elem).hidden=!p;
 $('#save').hidden=!!p;
 $('#explain').textContent=p?'Imagem ilustrativa. Você revisa e envia a mensagem no WhatsApp. A loja confirma o pedido.':'Para remover os dados, deixe a data e a cidade em branco e escolha Consultar.';
 sync();sheet.showModal();sheet.scrollTop=0;
}
$('#choices').oninput=sync;
$('#choices').onsubmit=e=>{
 e.preventDefault();
 if(!current&&sync()){Object.assign(session,values());render();sheet.close();scrollShop()}
};
$('#send').onclick=e=>{if(!sync()){e.preventDefault();$('#day').reportValidity()}};
once('#clip',async()=>{
 if(!sync())return;const msg=$('#msg').textContent;
 try{await navigator.clipboard.writeText(msg);$('#clip span').textContent='Copiado'}
 catch{const range=document.createRange();range.selectNodeContents($('#msg'));const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);let copied=false;try{copied=document.execCommand('copy')}catch{}$('#clip span').textContent=copied?'Copiado':'Selecione e copie'}
});
once('#hearts',()=>{favOnly=!favOnly;group='Todos';$('#query').value='';shown=8;render();scrollShop()});
once('#reset',clear);
once('#more',()=>{shown+=8;render()});
once('#event',()=>openSheet(null));once('#edit',()=>openSheet(null));once('#custom',()=>openSheet(custom));
once('#close',()=>sheet.close());
sheet.addEventListener('click',e=>{if(e.target!==sheet)return;const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close()});
$('#query').oninput=()=>{shown=8;render()};
$('#customPic').src=photos[26];$('#contact').href=link(null,session);
addCategories();render();
