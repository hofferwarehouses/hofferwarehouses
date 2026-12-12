/*
  site.js — builds the drop and the archive on the home page from drop.js.
  You shouldn't need to edit this file.
*/

// Escape text so a stray < or & can't break the page.
function safe(text) {
  const div = document.createElement("div");
  div.textContent = text == null ? "" : String(text);
  return div.innerHTML;
}

function buyButton(item) {
  if (item.status === "available" && item.buyLink) {
    return '<a class="button" href="' + safe(item.buyLink) + '">buy · ' + safe(item.price) + '</a>';
  }
  if (item.status === "soldout") {
    return '<span class="button button-off">sold out</span>';
  }
  return '<span class="button button-off">coming soon</span>';
}

function itemHTML(item) {
  const label = item.name + ", " + item.color;
  return (
    '<article class="item">' +
      '<div class="item-image"><img src="' + safe(item.image) + '" alt="' + safe(label) + '"></div>' +
      '<div class="item-info">' +
        '<h2>' + safe(item.name) + '</h2>' +
        '<p class="item-line">' + safe(item.color) + '<span>' + safe(item.price) + '</span></p>' +
        (item.edition ? '<p class="item-small">Limited edition of ' + safe(item.edition) + '</p>' : '') +
        (item.sizes && item.sizes.length ? '<p class="item-small">' + item.sizes.map(safe).join(" / ") + '</p>' : '') +
        buyButton(item) +
      '</div>' +
    '</article>'
  );
}

// The current drop
document.getElementById("drop-label").textContent =
  "drop " + DROP.number + (DROP.title ? " · " + DROP.title.toLowerCase() : "");
document.getElementById("drop-note").textContent = DROP.note || "";

const items = document.getElementById("drop-items");
items.classList.add(DROP.items.length === 1 ? "single" : "pair");
items.innerHTML = DROP.items.map(itemHTML).join("");

// The archive (hidden until there's something in it)
if (ARCHIVE.length) {
  document.getElementById("archive").hidden = false;
  document.getElementById("archive-items").innerHTML = ARCHIVE.map(function (past) {
    return (
      '<figure class="past">' +
        '<img src="' + safe(past.image) + '" alt="' + safe(past.name) + '" loading="lazy">' +
        '<figcaption>Drop ' + safe(past.drop) + ' · ' + safe(past.name) + '<span>sold out</span></figcaption>' +
      '</figure>'
    );
  }).join("");
}
