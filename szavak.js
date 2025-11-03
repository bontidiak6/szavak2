const wordBank = [
  {"hu": "alma", "en": "apple"},
  {"hu": "ház", "en": "house"},
  {"hu": "kutya", "en": "dog"},
  {"hu": "macska", "en": "cat"},
  {"hu": "iskola", "en": "school"},
  {"hu": "könyv", "en": "book"},
  {"hu": "szék", "en": "chair"},
  {"hu": "asztal", "en": "table"},
  {"hu": "ablak", "en": "window"},
  {"hu": "autó", "en": "car"},
  {"hu": "bicikli", "en": "bicycle"},
  {"hu": "piros", "en": "red"},
  {"hu": "kék", "en": "blue"},
  {"hu": "zöld", "en": "green"},
  {"hu": "sárga", "en": "yellow"},
  {"hu": "fekete", "en": "black"},
  {"hu": "fehér", "en": "white"},
  {"hu": "barna", "en": "brown"},
  {"hu": "narancs", "en": "orange"},
  {"hu": "rózsaszín", "en": "pink"},
  {"hu": "fa", "en": "tree"},
  {"hu": "virág", "en": "flower"},
  {"hu": "víz", "en": "water"},
  {"hu": "kenyér", "en": "bread"},
  {"hu": "tej", "en": "milk"},
  {"hu": "hús", "en": "meat"},
  {"hu": "tojás", "en": "egg"},
  {"hu": "hal", "en": "fish"},
  {"hu": "banán", "en": "banana"},
  {"hu": "szőlő", "en": "grape"},
  {"hu": "citrom", "en": "lemon"},
  {"hu": "hétfő", "en": "Monday"},
  {"hu": "kedd", "en": "Tuesday"},
  {"hu": "szerda", "en": "Wednesday"},
  {"hu": "csütörtök", "en": "Thursday"},
  {"hu": "péntek", "en": "Friday"},
  {"hu": "szombat", "en": "Saturday"},
  {"hu": "vasárnap", "en": "Sunday"},
  {"hu": "egy", "en": "one"},
  {"hu": "kettő", "en": "two"},
  {"hu": "három", "en": "three"},
  {"hu": "négy", "en": "four"},
  {"hu": "öt", "en": "five"},
  {"hu": "hat", "en": "six"},
  {"hu": "hét", "en": "seven"},
  {"hu": "nyolc", "en": "eight"},
  {"hu": "kilenc", "en": "nine"},
  {"hu": "tíz", "en": "ten"},
  {"hu": "reggel", "en": "morning"},
  {"hu": "dél", "en": "noon"},
  {"hu": "délután", "en": "afternoon"},
  {"hu": "este", "en": "evening"},
  {"hu": "éjszaka", "en": "night"},
  {"hu": "játék", "en": "game"},
  {"hu": "labda", "en": "ball"},
  {"hu": "óra", "en": "clock"},
  {"hu": "zene", "en": "music"},
  {"hu": "film", "en": "movie"},
  {"hu": "ceruza", "en": "pencil"},
  {"hu": "toll", "en": "pen"},
  {"hu": "papír", "en": "paper"},
  {"hu": "füzet", "en": "notebook"},
  {"hu": "kalap", "en": "hat"},
  {"hu": "cipő", "en": "shoe"},
  {"hu": "kabát", "en": "coat"},
  {"hu": "póló", "en": "shirt"},
  {"hu": "nadrág", "en": "pants"},
  {"hu": "eső", "en": "rain"},
  {"hu": "hó", "en": "snow"},
  {"hu": "nap", "en": "sun"},
  {"hu": "felhő", "en": "cloud"},
  {"hu": "szél", "en": "wind"},
  {"hu": "föld", "en": "earth"},
  {"hu": "tenger", "en": "sea"},
  {"hu": "hóember", "en": "snowman"},
  {"hu": "állat", "en": "animal"},
  {"hu": "madár", "en": "bird"},
  {"hu": "ló", "en": "horse"},
  {"hu": "tehén", "en": "cow"},
  {"hu": "disznó", "en": "pig"},
  {"hu": "csirke", "en": "chicken"},
  {"hu": "elefánt", "en": "elephant"},
  {"hu": "hajó", "en": "boat"},
  {"hu": "repülő", "en": "plane"},
  {"hu": "vonat", "en": "train"},
  {"hu": "busz", "en": "bus"},
  {"hu": "park", "en": "park"},
  {"hu": "kert", "en": "garden"},
  {"hu": "erdő", "en": "forest"},
  {"hu": "hegy", "en": "mountain"},
  {"hu": "tó", "en": "lake"},
  {"hu": "barát", "en": "friend"},
  {"hu": "család", "en": "family"},
  {"hu": "testvér", "en": "sibling"},
  {"hu": "anya", "en": "mother"},
  {"hu": "apa", "en": "father"},
  {"hu": "gyerek", "en": "child"},
  {"hu": "felnőtt", "en": "adult"}
];

let selectedHu = null;
let selectedEn = null;
let matches = 0;
let success = 0;
let fail = 0;

const huList = document.getElementById('huList');
const enList = document.getElementById('enList');
const message = document.getElementById('message');
const successCounter = document.getElementById('successCounter');
const failCounter = document.getElementById('failCounter');
const generateBtn = document.getElementById('generateBtn');
const resetBtn = document.getElementById('resetBtn');

function shuffle(arr){
  for(let i=arr.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]]=[arr[j],arr[i]];
  }
}

function pickRandom10(){
  const copy = [...wordBank];
  shuffle(copy);
  return copy.slice(0,10);
}

function renderLists(pairs){
  huList.innerHTML='';
  enList.innerHTML='';
  selectedHu = null; selectedEn = null; matches=0;

  const huItems = pairs.map(p=> ({text:p.hu, id:p.en}));
  const enItems = pairs.map(p=> ({text:p.en, id:p.en}));

  shuffle(huItems);
  shuffle(enItems);

  huItems.forEach(item=>{
    const li=document.createElement('li');
    li.textContent=item.text;
    li.dataset.id=item.id;
    li.addEventListener('click', ()=> onHuClick(li));
    huList.appendChild(li);
  });

  enItems.forEach(item=>{
    const li=document.createElement('li');
    li.textContent=item.text;
    li.dataset.id=item.id;
    li.addEventListener('click', ()=> onEnClick(li));
    enList.appendChild(li);
  });
}

function onHuClick(li){
  if(li.classList.contains('matched')) return;
  if(selectedHu) selectedHu.classList.remove('selected');
  selectedHu = li;
  li.classList.add('selected');
  tryMatch();
}

function onEnClick(li){
  if(li.classList.contains('matched')) return;
  if(selectedEn) selectedEn.classList.remove('selected');
  selectedEn = li;
  li.classList.add('selected');
  tryMatch();
}

function tryMatch(){
  if(!selectedHu || !selectedEn) return;
  if(selectedHu.dataset.id === selectedEn.dataset.id){
    // correct
    selectedHu.classList.add('matched');
    selectedEn.classList.add('matched');
    selectedHu.classList.remove('selected');
    selectedEn.classList.remove('selected');
    selectedHu.removeEventListener('click', ()=> onHuClick(selectedHu));
    selectedEn.removeEventListener('click', ()=> onEnClick(selectedEn));
    success++;
    matches++;
    message.textContent = 'Helyes párosítás!';
    successCounter.textContent = success;
    if(matches===10){
      message.textContent = 'Gratulálok! Minden párosítva.';
    }
  } else {
    // incorrect
    message.textContent = 'Rossz párosítás, próbáld újra.';
    fail++;
    failCounter.textContent = fail;
    // flash selected then unselect
    selectedHu.classList.add('selected');
    selectedEn.classList.add('selected');
    setTimeout(()=>{
      if(selectedHu) selectedHu.classList.remove('selected');
      if(selectedEn) selectedEn.classList.remove('selected');
      selectedHu=null; selectedEn=null;
    },700);
  }
}

generateBtn.addEventListener('click', ()=>{
  const ten = pickRandom10();
  renderLists(ten);
  message.textContent='';
});

resetBtn.addEventListener('click', ()=>{
  success=0; fail=0; successCounter.textContent='0'; failCounter.textContent='0';
  huList.innerHTML=''; enList.innerHTML=''; message.textContent='';
});

// init empty
renderLists(pickRandom10());
