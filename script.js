const calculators = [
  { name: 'BMI Calculator', link: 'calculators/bmi.html' },
  { name: 'Calorie Calculator', link: 'calculators/calorie.html' },
  { name: 'Body Fat Calculator', link: 'calculators/bodyfat.html' },
  { name: 'BMR Calculator', link: 'calculators/bmr.html' },
  { name: 'Macro Calculator', link: 'calculators/macro.html' },
  { name: 'Ideal Weight Calculator', link: 'calculators/idealweight.html' },
  { name: 'Pregnancy Calculator', link: 'calculators/pregnancy.html' },
  { name: 'Pregnancy Weight Gain Calculator', link: 'calculators/pregnancyweightgain.html' },
  { name: 'Pregnancy Conception Calculator', link: 'calculators/conception.html' },
  { name: 'Due Date Calculator', link: 'calculators/duedate.html' },
  { name: 'Pace Calculator', link: 'calculators/pace.html' },
  { name: 'Army Body Fat Calculator', link: 'calculators/armybodyfat.html' },
  { name: 'Carbohydrate Calculator', link: 'calculators/carb.html' },
  { name: 'Lean Body Mass Calculator', link: 'calculators/leanbodymass.html' },
  { name: 'Healthy Weight Calculator', link: 'calculators/healthyweight.html' },
  { name: 'Calories Burned Calculator', link: 'calculators/caloriesburned.html' },
  { name: 'One Rep Max Calculator', link: 'calculators/onerepmax.html' },
  { name: 'Target Heart Rate Calculator', link: 'calculators/targetheartrate.html' },
  { name: 'Protein Calculator', link: 'calculators/protein.html' },
  { name: 'Fat Intake Calculator', link: 'calculators/fatintake.html' },
  { name: 'TDEE Calculator', link: 'calculators/tdee.html' },
  { name: 'Ovulation Calculator', link: 'calculators/ovulation.html' },
  { name: 'Period Calculator', link: 'calculators/period.html' },
  { name: 'GFR Calculator', link: 'calculators/gfr.html' },
  { name: 'Body Type Calculator', link: 'calculators/bodytype.html' },
  { name: 'Body Surface Area Calculator', link: 'calculators/bsa.html' },
  { name: 'BAC Calculator', link: 'calculators/bac.html' },
  { name: 'Anorexic BMI Calculator', link: 'calculators/anorexicbmi.html' },
  { name: 'Weight Watcher Points Calculator', link: 'calculators/wwpoints.html' },
  { name: 'Overweight Calculator', link: 'calculators/overweight.html' }
];

const favoritesKey = 'favCalculators';
let favorites = JSON.parse(localStorage.getItem(favoritesKey)) || [];

function renderFavorites() {
  const favList = document.getElementById('favoritesList');
  favList.innerHTML = '';
  favorites.forEach(calc => {
    const li = document.createElement('li');
    li.innerHTML = `<a href="${calc.link}">${calc.name}</a> <button onclick="toggleFavorite('${calc.name}')">★</button>`;
    favList.appendChild(li);
  });
}

function renderMenu() {
  const menuList = document.getElementById('calculatorList');
  menuList.innerHTML = '';
  calculators.forEach(calc => {
    const isFav = favorites.find(f => f.name === calc.name);
    const li = document.createElement('li');
    li.innerHTML = `<a href="${calc.link}">${calc.name}</a> <button onclick="toggleFavorite('${calc.name}')">${isFav ? '★' : '☆'}</button>`;
    menuList.appendChild(li);
  });
}

function toggleFavorite(name) {
  const index = favorites.findIndex(f => f.name === name);
  if(index > -1) favorites.splice(index, 1);
  else {
    const calc = calculators.find(c => c.name === name);
    if(calc) favorites.push(calc);
  }
  localStorage.setItem(favoritesKey, JSON.stringify(favorites));
  renderFavorites();
  renderMenu();
}

// Menu toggle
document.getElementById('openMenu').addEventListener('click', () => {
  document.getElementById('menu').style.left = '0';
});
document.getElementById('closeMenu').addEventListener('click', () => {
  document.getElementById('menu').style.left = '-300px';
});

// Initial render
renderFavorites();
renderMenu();
