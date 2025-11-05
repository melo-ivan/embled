// Script to initialize fallback editor (CodeMirror) and preview logic
document.getElementById('year').textContent = new Date().getFullYear();

const htmlArea = document.getElementById('html-code');
const cssArea = document.getElementById('css-code');
const jsArea = document.getElementById('js-code');
const runBtn = document.getElementById('run-btn');
const resetBtn = document.getElementById('reset-btn');
const preview = document.getElementById('preview');
const autoRun = document.getElementById('auto-run');

let htmlEditor, cssEditor, jsEditor;

function initCodeMirror() {
  htmlEditor = CodeMirror.fromTextArea(htmlArea, { mode: 'htmlmixed', lineNumbers: true, tabSize:2, indentWithTabs:false });
  cssEditor  = CodeMirror.fromTextArea(cssArea,  { mode: 'css', lineNumbers: true, tabSize:2 });
  jsEditor   = CodeMirror.fromTextArea(jsArea,   { mode: 'javascript', lineNumbers: true, tabSize:2 });
  [htmlEditor, cssEditor, jsEditor].forEach(ed => {
    ed.on('change', () => {
      if (autoRun.checked) {
        debounce(renderPreview, 450)();
      }
    });
  });
}

function renderPreview() {
  const html = htmlEditor.getValue();
  const css = '<style>' + cssEditor.getValue() + '</style>';
  const js  = '<script>' + jsEditor.getValue() + '<\/script>';
  const blob = new Blob([html + css + js], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  preview.src = url;

  // revoke the old object URL after a short time to free memory
  setTimeout(() => { try { URL.revokeObjectURL(url); } catch(e){} }, 2000);
}

function debounce(fn, delay) {
  let t;
  return function() {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, arguments), delay);
  }
}

runBtn.addEventListener('click', () => {
  renderPreview();
  runBtn.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-6px)' }, { transform: 'translateY(0)' }], { duration: 320, easing: 'cubic-bezier(.2,.9,.3,1)' });
});

resetBtn.addEventListener('click', () => {
  htmlEditor.setValue('<!doctype html>\n<html>\n  <head><meta charset="utf-8"><title>Mini Preview</title></head>\n  <body>\n    <h1>Olá, mundo!</h1>\n    <p>Edite este código e clique em Executar.</p>\n  </body>\n</html>');
  cssEditor.setValue('body { font-family: Inter, system-ui, sans-serif; padding: 1rem; color: #222; background: #fff; }');
  jsEditor.setValue("console.log('Olá do JS!');");
  renderPreview();
});

window.addEventListener('load', () => {
  initCodeMirror();
  // initial render
  renderPreview();

  // minor animation to the embedded frame to hint interactivity
  const spck = document.getElementById('spck-frame');
  spck.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-4px)' }, { transform: 'translateY(0)' }], { duration: 8000, iterations: Infinity, easing: 'ease-in-out' });
});
