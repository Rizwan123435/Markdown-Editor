const editor = document.getElementById("editor");
const preview = document.getElementById("preview");

/* LIVE MARKDOWN RENDER */

editor.addEventListener("input", updatePreview);

function updatePreview(){

preview.innerHTML = marked.parse(editor.value);

}

/* TOOLBAR INSERT */

document.querySelectorAll(".toolbar button").forEach(btn=>{

btn.onclick = () => {

let tag = btn.dataset.tag;
let start = editor.selectionStart;
let end = editor.selectionEnd;

let text = editor.value;

editor.value =
text.substring(0,start) +
tag +
text.substring(start,end) +
tag +
text.substring(end);

updatePreview();

};

});

/* DEFAULT CONTENT */

editor.value = `# Welcome Rizwan 😎

## Live Markdown Finder

Try:

**Bold Text**

*Italic Text*

- List Item

\`Code Block\`
`;

updatePreview();
