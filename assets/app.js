
function convertUnits(){
 const v=parseFloat(document.getElementById('value').value);
 const from=document.getElementById('from').value, to=document.getElementById('to').value;
 const factors={m:1,km:1000,cm:.01,mm:.001,mi:1609.344,ft:.3048,in:.0254};
 const out=document.getElementById('result');
 if(!Number.isFinite(v)){out.textContent='Please enter a valid number.';return}
 out.textContent=(v*factors[from]/factors[to]).toLocaleString(undefined,{maximumFractionDigits:8})+' '+to;
}
function calcPercent(){
 const v=parseFloat(document.getElementById('base').value), p=parseFloat(document.getElementById('percent').value);
 document.getElementById('percentResult').textContent=Number.isFinite(v)&&Number.isFinite(p)?(v*p/100).toLocaleString(undefined,{maximumFractionDigits:6}):'Enter valid numbers.';
}
function calcDate(){
 const d=document.getElementById('date').value, n=parseInt(document.getElementById('days').value,10);
 const out=document.getElementById('dateResult');
 if(!d||!Number.isFinite(n)){out.textContent='Enter a date and number of days.';return}
 const dt=new Date(d+'T12:00:00');dt.setDate(dt.getDate()+n);
 out.textContent=dt.toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'});
}
