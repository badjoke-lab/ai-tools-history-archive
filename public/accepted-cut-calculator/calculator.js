'use strict';
function estimate(values) {
  const names=['attempts','rate','fee','minutes','labor'];
  const limits=[1000000,100,1000000,1000000,1000000];
  const [a,r,f,m,l]=names.map((n,i)=>{
    const v=values[n].trim();
    if (!v) return null;
    if (!(i===0?/^\d+$/:/^\d+(?:\.\d{1,2})?$/).test(v) || !Number.isFinite(Number(v)) || Number(v)>limits[i]) throw new RangeError(n);
    return Number(v);
  });
  const accepted=a===null||r===null?null:a*r/100;
  const generation=a===null||f===null?null:a*f;
  const labor=m===null?null:m===0||l===0?0:l===null?null:m*l/60;
  const combined=generation===null||labor===null?null:generation+labor;
  const per=n=>accepted===null||accepted===0||n===null?null:n/accepted;
  return {accepted,generation,labor,combined,generationPer:per(generation),combinedPer:per(combined)};
}
const inputs=['attempts','rate','fee','minutes','labor'].map(x=>document.getElementById(x));
const result=document.getElementById('result');
const fmt=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
const value=x=>x===null?'Unknown':fmt.format(x);
function render() {
  try {
    const x=estimate(Object.fromEntries(inputs.map(el=>[el.id,el.value])));
    const unit=n=>x.accepted===0?'Not applicable (zero expected accepts)':value(n);
    const summary=[
      ['Expected accepted clips',x.accepted===null?'Unknown':String(Math.round(x.accepted*10000)/10000)],
      ['Generation fees',value(x.generation)],['Editing and review labor',value(x.labor)],
      ['Generation + labor',value(x.combined)],['Generation per accepted clip',unit(x.generationPer)],
      ['Generation + labor per accepted clip',unit(x.combinedPer)]
    ];
    result.replaceChildren(...summary.map(([k,v])=>Object.assign(document.createElement('p'),{textContent:k+': '+v})));
  } catch(e) {
    result.textContent='Use a whole attempt count, a 0–100% rate and non-negative values in the displayed range (up to two decimal places).';
  }
}
for(const item of inputs)item.addEventListener('input',render);
function fill(vals){inputs.forEach((el,i)=>{el.value=vals[i];});render();}
document.getElementById('example').addEventListener('click',()=>fill(['24','25','0.50','45','60']));
document.getElementById('clear').addEventListener('click',()=>fill(['','','','','']));
render();
