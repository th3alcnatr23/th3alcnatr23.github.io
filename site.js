const $ = id => document.getElementById(id);
function add(parent, tag, text){
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  parent.appendChild(el);
  return el;
}
function list(id, items){
  if (!$(id)) return;
  items.forEach(item => {
    const box = add($(id), "div");
    box.className = "item";
    add(box, "h3", item.title);
    add(box, "p", item.text);
    add(box, "div", item.date).className = "soft";
    if (item.url) add(box, "a", "See it").href = item.url;
  });
}
const text = (id, value) => { if ($(id)) $(id).textContent = value; };

text("brand", ME.name);
text("name", ME.name);
text("headline", ME.headline);
text("about", ME.about);
text("longAbout", ME.longAbout);
text("footer", "© " + new Date().getFullYear() + " " + ME.name);
if ($("photo") && ME.photo) { $("photo").src = ME.photo; $("photo").alt = ME.name; $("photo").hidden = false; }
if ($("links")) ME.links.forEach(l => {
  const el = add($("links"), l.url ? "a" : "span", l.label);
  if (l.url) el.href = l.url;
});
list("top-highlights", ME.achievements.slice(0, 3));
list("all-highlights", ME.achievements);
list("top-projects", ME.projects.slice(0, 3));
list("all-projects", ME.projects);
list("top-certifications", ME.certifications.slice(0, 3));
list("all-certifications", ME.certifications);
