const menu=[['Hamburguesa',3],['Papas',2.5],['Gaseosa',0.5]];
let cart={};
const m=document.getElementById('m'),c=document.getElementById('c'),t=document.getElementById('t');
menu.forEach(([n,p])=>{let b=document.createElement('button');b.textContent=`${n} $${p}`;b.onclick=()=>{cart[n]=(cart[n]||{q:0,p});cart[n].q++;r()};m.appendChild(b)});
function r(){c.innerHTML='';let tot=0;for(let k in cart){let li=document.createElement('li');li.textContent=`${k} x${cart[k].q}`;c.appendChild(li);tot+=cart[k].q*cart[k].p;}t.textContent=tot;}
async function fin(){let items=[];for(let k in cart){items.push({producto:k,cantidad:cart[k].q,precio:cart[k].p})}
let total=+t.textContent;await fetch('/pedido',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items,total})});alert('Guardado');cart={};r();}
