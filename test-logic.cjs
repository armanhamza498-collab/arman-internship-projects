const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
let checks=0;
function check(actual,expected){assert.equal(actual,expected);checks++;}
function harness(dir){
 const html=fs.readFileSync(dir+'/index.html','utf8'),map={},storage={};class El{
 constructor(){this.children=[];this.listeners={};this.value='';this.textContent='';this.hidden=false;this.className='';this.attributes={};this.classList={toggle:()=>true,remove:()=>{}};}
 addEventListener(n,fn){this.listeners[n]=fn;} fire(n){this.listeners[n]?.({preventDefault(){},target:this});} append(...x){this.children.push(...x);}replaceChildren(){this.children=[];} focus(){} setAttribute(k,v){this.attributes[k]=v;} reset(){for(const k of ['description','type','amount','date','name','roll','course','semester','status'])if(map[k])map[k].value=map[k].defaultValue||'';} click(){this.fire('click');}
 }
 for(const m of html.matchAll(/id="([^"]+)"/g))map[m[1]]=new El();
 for(const [k,v] of Object.entries({type:'expense',filter:'all',semester:'1',status:'Active'}))if(map[k])map[k].defaultValue=map[k].value=v;
 const ctx={document:{getElementById:id=>map[id],querySelector:s=>map[s.slice(1)],createElement:()=>new El()},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},crypto:require('node:crypto'),confirm:()=>true,Intl,Date,JSON,URL,Blob,setTimeout};
 const run=()=>vm.runInNewContext(fs.readFileSync(dir+'/app.js','utf8'),ctx);
 run();return{map,storage,run};
}
let {map:m,storage:s}=harness('expense-tracker');
m.description.value='Income';m.type.value='income';m.amount.value='1000';m.form.fire('submit');check(m.balance.textContent,'₹1,000.00');
m.description.value='Books';m.amount.value='125.50';m.form.fire('submit');check(m.balance.textContent,'₹874.50');check(JSON.parse(s['spendwise-v1']).length,2);
m.search.value='Books';m.search.fire('input');check(m.rows.children.length,1);
m.rows.children[0].children[3].children[0].click();m.amount.value='100';m.form.fire('submit');check(m.balance.textContent,'₹900.00');
m.rows.children[0].children[3].children[1].click();check(m.balance.textContent,'₹1,000.00');
({map:m,storage:s}=harness('student-manager'));
m.name.value='Demo';m.roll.value='A1';m.course.value='BCA';m.form.fire('submit');check(m.total.textContent,1);
m.name.value='Duplicate';m.roll.value='a1';m.course.value='BCA';m.form.fire('submit');check(m.feedback.textContent,'This roll number already exists.');
m.rows.children[0].children[3].children[0].click();m.status.value='Inactive';m.form.fire('submit');check(m.active.textContent,0);check(JSON.parse(s['classroom-v1'])[0].status,'Inactive');
m.filter.value='Active';m.filter.fire('change');check(m.rows.children.length,0);m.clear.click();check(m.rows.children.length,1);
m.rows.children[0].children[3].children[1].click();check(m.total.textContent,0);m.sample.click();check(m.total.textContent,3);m.sample.click();check(m.total.textContent,3);
({map:m}=harness('portfolio'));m.menu.click();check(m.menu.attributes['aria-expanded'],'true');
console.log('PASS '+checks+' logic checks using simulated DOM/storage. Real browser not tested.');
