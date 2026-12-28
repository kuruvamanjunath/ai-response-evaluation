const $ = id => document.getElementById(id);
const samples = [
  [
    ["What is artificial intelligence?", "AI enables computers to perform tasks such as recognizing speech and identifying objects in photos.", "AI is a storage device that makes every computer run faster."],
    ["How many minutes are in 2.5 hours?", "125 minutes, since half an hour is 5 minutes.", "150 minutes. Multiply 2.5 by 60."],
    ["Explain a spreadsheet in one sentence.", "A spreadsheet organizes data in rows and columns and lets you calculate results using formulas.", "Computers help people work in offices. They have many useful programs."]
  ],[
    ["నీటిని ఆదా చేయడానికి రెండు మార్గాలు చెప్పండి.", "నీరు మనకు చాలా అవసరం.", "పళ్లు తోమేటప్పుడు కుళాయి మూసేయాలి. నీరు కారే పైపులను బాగు చేయాలి."],
    ["ఒక గంటలో ఎన్ని సెకన్లు ఉంటాయి?", "ఒక గంటలో 60 నిమిషాలు. ఒక్కో నిమిషానికి 60 సెకన్లు కాబట్టి మొత్తం 3600 సెకన్లు.", "ఒక గంటలో 600 సెకన్లు ఉంటాయి."],
    ["మొక్కల వేర్లు ఏం చేస్తాయి?", "వేర్లు సూర్యరశ్మిని గ్రహించి ఆహారాన్ని తయారు చేస్తాయి.", "వేర్లు నేల నుంచి నీరు, ఖనిజాలు గ్రహిస్తాయి. మొక్కను నేలలో నిలబెడతాయి."]
  ]
];
const criteria = ["Accuracy","Relevance","Clarity","Language"];
const key = "pairwise-history-v1";
let rows = [], index = 0, scores, totals;
try { rows = JSON.parse(localStorage.getItem(key) || "[]"); } catch {}
function current(){ return samples[$("language").selectedIndex]; }
function update(){
  totals = scores.map(side => side.reduce((a,b)=>a+b,0));
  totals.forEach((n,i)=> $("total"+i).textContent = n+" / 20");
  const remaining = scores.flat().filter(n=>!n).length;
  $("save").disabled = remaining > 0;
  $("result").textContent = remaining ? remaining+" ratings left" :
    totals[0]===totals[1] ? "Tie" : "Best response "+(totals[0]>totals[1]?"A":"B");
}
function render(){
  scores = [Array(4).fill(0),Array(4).fill(0)];
  const [question,...answers] = current()[index];
  $("question").textContent = question;
  $("counter").textContent = "QUESTION 0"+(index+1)+" / 0"+current().length;
  $("past").textContent = "History ("+rows.length+")";
  $("cards").replaceChildren();
  answers.forEach((answer,i)=>{
    const card = document.createElement("article");
    const letter = i ? "B":"A";
    card.innerHTML = '<div class="line"><small>RESPONSE '+letter+'</small><b id="total'+i+'"></b></div><p></p>';
    card.querySelector("p").textContent = answer;
    criteria.forEach((name,j)=>{
      const group = document.createElement("fieldset");
      group.innerHTML = "<legend>"+name+"</legend>";
      for(let value=1; value<=5; value++){
        const button = document.createElement("button");
        button.textContent = value;
        button.setAttribute("aria-label",letter+" "+name+" "+value);
        button.setAttribute("aria-pressed",false);
        button.onclick = ()=>{
          scores[i][j] = value;
          group.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b===button));
          update();
        };
        group.append(button);
      }
      card.append(group);
    });
    $("cards").append(card);
  });
  update();
}
$("language").onchange = ()=>{ index=0; $("notice").textContent=""; render(); };
$("save").onclick = ()=>{
  rows.unshift([new Date().toISOString(),$("language").value,...current()[index],...scores.flat(),...totals,$("result").textContent]);
  index = (index+1)%current().length;
  $("notice").textContent = "Saved to history. "+(index===0?"Set complete. You can review again or switch languages.":"");
  try { localStorage.setItem(key,JSON.stringify(rows)); }
  catch { $("notice").textContent="Session only. Download CSV before closing."; }
  render();
  $("question").scrollIntoView();
};
$("past").onclick = ()=>{
  $("records").textContent = rows.length ? "" : "No saved reviews yet.";
  for(const r of rows){
    const item = document.createElement("p");
    item.textContent = r[2]+" — "+r.at(-1)+" · A "+r.at(-3)+"/20 · B "+r.at(-2)+"/20";
    $("records").append(item);
  }
  $("csv").disabled = !rows.length;
  document.querySelector("dialog").showModal();
};
$("close").onclick = ()=>document.querySelector("dialog").close();
$("csv").onclick = ()=>{
  const header = ["Time UTC","Language","Question","Answer A","Answer B",...["A","B"].flatMap(s=>criteria.map(c=>s+" "+c)),"Total A","Total B","Result"];
  const data = [header,...rows].map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(",")).join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\uFEFF",data],{type:"text/csv;charset=utf-8"}));
  a.download = "reviews.csv";
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
};
render();
