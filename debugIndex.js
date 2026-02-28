const fs = require('fs');
const {JSDOM} = require('jsdom');
const html = fs.readFileSync('c:/Users/ana/Desktop/GIO/Websites/Zn2it kalb/Phase 5 (FINAL)/index.html','utf8');
const dom = new JSDOM(html,{runScripts:'dangerously',resources:'usable'});
setTimeout(()=>{
  console.log('document title:', dom.window.document.title);
  const subjSel = dom.window.document.getElementById('subjectSelect');
  console.log('subjectSelect exists', !!subjSel, 'options', subjSel?subjSel.options.length:null);
  dom.window.document.getElementById('openLoad').click();
  setTimeout(()=>{
    console.log('after openLoad subject options', subjSel.options.length, 'value', subjSel.value);
    console.log('step label', dom.window.document.getElementById('stepIndicator').textContent);
    const typeSel = dom.window.document.getElementById('typeSelect');
    console.log('typeSel display', typeSel.style.display, 'options', typeSel.options.length);
    // simulate selecting first non-placeholder type if visible
    if(typeSel.options.length>0){ typeSel.selectedIndex=0; typeSel.dispatchEvent(new dom.window.Event('change')); }
    setTimeout(()=>{
      const quizSel = dom.window.document.getElementById('quizSelect');
      console.log('quizSel display', quizSel.style.display, 'options', quizSel.options.length);
      if(quizSel.options.length>0){ quizSel.selectedIndex=0; quizSel.dispatchEvent(new dom.window.Event('change')); }
      console.log('loadBtn disabled?', dom.window.document.getElementById('loadQuizBtn').disabled);
    }, 50);
  }, 50);
}, 500);
