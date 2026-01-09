const list = document.getElementById("productList");
products.forEach((p,i)=>{
  list.innerHTML += `
    <div class="card">
      <span class="cat">${p.category}</span>
      <input type="checkbox" data-i="${i}">
      <img src="${p.image}">
      <h4>${p.name}</h4>
      <div class="benefit">${p.benefit}</div>
      <div class="price">$${p.price}</div>
    </div>`;
});

/* COMPARE FUNCTION */
function compare(){
  const selected = document.querySelectorAll("input[type='checkbox']:checked");
  if(selected.length < 2){
    alert("Select at least 2 products to compare");
    return;
  }
  let table = `
    <tr>
      <th>Feature</th>
      ${[...selected].map(s=>`<th>${products[s.dataset.i].name}</th>`).join("")}
    </tr>
    <tr>
      <td>Category</td>
      ${[...selected].map(s=>`<td>${products[s.dataset.i].category}</td>`).join("")}
    </tr>
    <tr>
      <td>Benefit</td>
      ${[...selected].map(s=>`<td>${products[s.dataset.i].benefit}</td>`).join("")}
    </tr>
    <tr>
      <td>Price</td>
      ${[...selected].map(s=>`<td>$${products[s.dataset.i].price}</td>`).join("")}
    </tr>`;
  document.getElementById("compareTable").innerHTML = table;
  document.getElementById("compareBox").style.display="block";
  window.scrollTo({top:document.body.scrollHeight,behavior:"smooth"});
}