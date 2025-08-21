// Thumbnail switching
const thumbs = document.querySelectorAll('.thumb');
const mainImage = document.getElementById('mainImage');

thumbs.forEach(btn => {
  btn.addEventListener('click', () => {
    const src = btn.getAttribute('data-src');
    if (src) {
      mainImage.src = src;
      thumbs.forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
    }
  });
});

// Quantity & Cart logic
const qtyEl = document.getElementById('qty');
const minus = document.getElementById('minus');
const plus = document.getElementById('plus');
const add = document.getElementById('addToCart');

let qty = 0;
function render(){ qtyEl.textContent = qty; }

minus.addEventListener('click', () => {
  qty = Math.max(0, qty - 1);
  render();
});
plus.addEventListener('click', () => {
  qty++;
  render();
});
add.addEventListener('click', () => {
  if(qty === 0){
    alert('Please select a quantity first.');
  } else {
    alert(`Added ${qty} item(s) to cart at $125.00 each. Total $${(qty*125).toFixed(2)}.`);
    qty = 0;
    render();
  }
});

render();
