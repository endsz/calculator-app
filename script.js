const calculators = [
  { name:'BMI Calculator', link:'calculators/bmi.html' },
  { name:'Body Fat Calculator', link:'calculators/bodyfat.html' },
  { name:'BMR Calculator', link:'calculators/bmr.html' },
  { name:'Macro Calculator', link:'calculators/macro.html' },
  { name:'TDEE Calculator', link:'calculators/tdee.html' },
  { name:'Protein Calculator', link:'calculators/protein.html' },
  { name:'Fat Intake Calculator', link:'calculators/fat.html' },
  { name:'Carb Calculator', link:'calculators/carb.html' },
  { name:'Calorie Calculator', link:'calculators/calorie.html' },
  { name:'Ideal Weight Calculator', link:'calculators/idealweight.html' }
];

const favoritesKey = 'favCalculators';
let favorites = JSON.parse(localStorage.getItem(favoritesKey)) || [];

function renderFavorites(){
  const favList = document.getElementById('favoritesList');
  favList.innerHTML='';
  favorites.forEach(calc=>{
    const li=document.createElement('li');
    li.innerHTML=`<a href="${calc.link}">${calc.name}</a> <button onclick="toggleFavorite('${calc.name}')">★</button>`;
    favList.appendChild(li);
  });
}

function renderMenu(){
  const menuList = document.getElementById('calculatorList');
  menuList.innerHTML='';
  calculators.forEach(calc=>{
    const isFav = favorites.find(f=>f.name===calc.name);
    const li=document.createElement('li');
    li.innerHTML=`<a href="${calc.link}">${calc.name}</a> <button onclick="toggleFavorite('${calc.name}')">${isFav?'★':'☆'}</button>`;
    menuList.appendChild(li);
  });
}

function toggleFavorite(name){
  const index=favorites.findIndex(f=>f.name===name);
  if(index>-1) favorites.splice(index,1);
  else{
    const calc=calculators.find(c=>c.name===name);
    if(calc) favorites.push(calc);
  }
  localStorage.setItem(favoritesKey, JSON.stringify(favorites));
  renderFavorites();
  renderMenu();
}

document.getElementById('openMenu').addEventListener('click',()=>document.getElementById('menu').style.left='0');
document.getElementById('closeMenu').addEventListener('click',()=>document.getElementById('menu').style.left='-300px');

renderFavorites();
renderMenu();
