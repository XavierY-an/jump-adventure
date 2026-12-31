/* 小型模板引擎：同一份代码在构建时生成首屏，在浏览器里负责交互 */
(function(g){
  class DCLogic{constructor(p){this.props=p||{}}setState(o){Object.assign(this.state,o);if(this._draw)this._draw()}}
  const get=(s,p)=>p.split('.').reduce((o,k)=>o==null?o:o[k],s);
  const esc=v=>String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
  function render(t,v,h){
    t=t.replace(/<sc-for list="\{\{ ?([\w.]+) ?\}\}" as="(\w+)"[^>]*>([\s\S]*?)<\/sc-for>/g,(_,l,a,b)=>(get(v,l)||[]).map(x=>render(b,Object.assign({},v,{[a]:x}),h)).join(''));
    t=t.replace(/<sc-if value="\{\{ ?([\w.]+) ?\}\}"[^>]*>([\s\S]*?)<\/sc-if>/g,(_,c,b)=>get(v,c)?render(b,v,h):'');
    t=t.replace(/onClick="\{\{ ?([\w.]+) ?\}\}"/gi,(_,p)=>{h.push(get(v,p));return 'data-h="'+(h.length-1)+'"'});
    return t.replace(/\{\{ ?([\w.]+) ?\}\}/g,(_,p)=>esc(get(v,p)));
  }
  g.DCLogic=DCLogic;g.HopRender=render;
  g.HopMount=function(C){
    const el=document.getElementById('app'),t=document.getElementById('app-tpl').innerHTML,c=new C({});let h=[];
    c._draw=()=>{const i=document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.h:null;h=[];el.innerHTML=render(t,c.renderVals(),h);if(i!=null){const b=el.querySelector('[data-h="'+i+'"]');if(b)b.focus({preventScroll:true})}};
    el.addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(b&&h[b.dataset.h])h[b.dataset.h](e)});c._draw();
  };
})(typeof window==='undefined'?globalThis:window);
