const companies = [
    {
      symbol: "AAP", name: "Advance Auto Parts",
      financials: {
        years: [2019,2018,2017], revenue: [5163000,4914000,4472000],
      }
    },
    {
      symbol: "ADBE", name: "Adobe",
      financials: {
        years: [2019,2018,2017], revenue: [11171297,9030008,7301505],
      }
    },
    {
      symbol: "ALXN", name: "Alexion Pharmaceuticals",
      financials: {
        years: [2019,2018,2017], revenue: [6731000,6475000,5253000],
      }
    }
];

    
/* ----- Exercise 1 -----
	Use a .forEach function to loop through the companies and add a new property
	named threeYearRevenue to each company object in the array. It should be equal 
	to the sum of the revenue values.  Use a loop to calculate the revenue. 
    Verify it is correct by using console.dir(companies)  
*/
companies.forEach((c) => {
  let rev = 0;
  c.financials.revenue.forEach((r) => {
    rev +=r;
  });
  c.threeYearRevenue = rev;
});
console.dir(companies);

/* ----- Exercise 2+3 -----
   Find the first company whose name is Adobe. Do this with for…of loop and the find method
*/
let match;
for (let comp of companies) {
  if (comp.name == 'Adobe') {
    match = comp;
    break;
  }
}
console.log(match);

const match2 = companies.find(  c => c.name =="Adobe");
console.log(match2);

/* ----- Exercise 4+5 -----
   Find all the company objects whose threeYearRevenue is less than 40 million. 
   That is, you should have an array of company objects when finished. 
   Use a for…of loop and then the filter method 
*/

let smallFish = [];

for (let comp of companies) {
  if (comp.threeYearRevenue < 40000000) smallFish.push(comp);
}
console.log(smallFish);

const smallFish2 = companies.filter(comp => comp.threeYearRevenue < 40000000);
console.log(smallFish2);

/* ----- Exercise 6+7 -----
   Populate the existing <select> element with option elements whose label 
   is the company name and the value is the company symbol, e.g. 
   <option value=ALXN>Alexion Pharmaceuticals</option>.

   Don't forget DOM timing needs to be accomodated for exercises 6-9
*/

document.addEventListener("DOMContentLoaded")

const select = document.querySelector("#companies");
for (let comp of companies) {
  const opt = document.createElement('option');
  opt.value = comp.symbol;
  opt.textContent = comp.name;
  select.appendChild(opt);
}

//exercise 7

const options = companies.map( c=> {
  const opt = document.createElement('option');
  opt.value = c.symbol;
  opt.textContent = c.name;
  return opt;
})

options.forEach(opt => {select.appendChild(opt);});


/* ----- Exercise 8+9 -----
   Use fetch() to retrieve an array of gallery objects. Once retrieved, populate <ul id="listGalleries"> with <li> items containing the gallery name.
*/
const url = "http://www.randyconnolly.com/funwebdev/3rd/api/art/galleries.php";

fetch (url)
  .then(resp => resp.json())
  .then(data => {
    // do something with the received data
    const ul = document.querySelector('#listGalleries');
    for (let d of data) {
      const li = document.createElement('li');
      li.textContent = d.GalleryName;
    }
  })
