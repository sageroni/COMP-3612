document.addEventListener("DOMContentLoaded", function() {

   const url = "https://www.randyconnolly.com/funwebdev/3rd/api/colors/sample-colors.php";

   const loader = document.querySelector("#loader");
   const article = document.querySelector("article.scheme-group");
   const aside = document.querySelector("aside");
   const heading = aside.querySelector("h2");
   const fieldset = aside.querySelector("fieldset");

   let schemes = [];   // saved so the click handler can search it

   // Show the loader before the fetch
   loader.style.display = "block";

   fetch(url)
      .then(response => response.json())
      .then(data => {
         schemes = data;
         displaySchemes(schemes);
      })
      .catch(err => console.error(err))
      .finally(() => {
         // Hide the loader once the data is retrieved
         loader.style.display = "none";
      });

   // Build the scheme list in <article>
   function displaySchemes(data) {
      article.innerHTML = "";

      data.forEach(item => {
         const h3 = document.createElement("h3");
         h3.textContent = item.title;
         article.appendChild(h3);

         const section = document.createElement("section");
         section.className = "scheme";

         const preview = document.createElement("div");
         preview.className = "preview";

         item.scheme.forEach(c => {
            const box = document.createElement("div");
            box.className = "color-box";
            box.style.backgroundColor = c.web;
            preview.appendChild(box);
         });

         const actions = document.createElement("div");
         actions.className = "actions";

         const button = document.createElement("button");
         button.textContent = "View";
         button.setAttribute("data-id", item.id);
         actions.appendChild(button);

         section.appendChild(preview);
         section.appendChild(actions);
         article.appendChild(section);
      });
   }

   // Event delegation: a single handler on the parent
   article.addEventListener("click", function(e) {
      if (e.target.nodeName === "BUTTON") {
         const id = e.target.getAttribute("data-id");
         const found = schemes.find(s => String(s.id) === id);
         if (found) {
            displayDetails(found);
         }
      }
   });

   // Show the clicked scheme's details in <aside>
   function displayDetails(item) {
      heading.textContent = item.title;
      fieldset.innerHTML = "";

      item.scheme.forEach(c => {
         const row = document.createElement("div");
         row.className = "colorRow";

         const box = document.createElement("div");
         box.className = "detailBox";
         box.style.backgroundColor = c.web;

         const hexSpan = document.createElement("span");
         hexSpan.textContent = c.web;

         const rgbSpan = document.createElement("span");
         rgbSpan.textContent =
            `rgb(${c.color.red},${c.color.green},${c.color.blue})`;

         const label = document.createElement("label");
         label.textContent = c.name;

         row.appendChild(box);
         row.appendChild(hexSpan);
         row.appendChild(rgbSpan);
         row.appendChild(label);
         fieldset.appendChild(row);
      });
   }

});