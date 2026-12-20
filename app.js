const panel = document.querySelector('#panel');
const tabs = [...document.querySelectorAll('[data-tab]')];
const demos = {
  text: `<div class="demo-card"><div class="micro">CUSTOMER INQUIRY</div><h3>A call comes in while you're busy.</h3><p>Select an example business and simulate a missed call.</p><label for="business-type">Business type</label><select id="business-type"><option>Auto repair shop</option><option>Hair salon</option><option>HVAC company</option></select><button class="button" id="run-text">Simulate missed call ↗</button><div class="demo-detail" style="margin-top:12px">No SMS is actually sent. A production workflow would require customer consent, configured business rules and human escalation.</div></div><div class="demo-card white"><div class="micro">EXAMPLE TEXT CONVERSATION</div><h3>Customer communication</h3><div id="text-output" aria-live="polite"><div class="output">Ready to simulate a missed call.</div></div></div>`,
  office: `<div class="demo-card"><div class="micro">CLIENT INTAKE</div><h3>From rough details to a clear brief.</h3><p>Edit these fictional appointment details, then create a summary.</p><label for="client-name">Client</label><input id="client-name" value="Jordan Lee" maxlength="80"><label for="client-service">Service requested</label><input id="client-service" value="Brake inspection" maxlength="100"><label for="client-notes">Notes</label><textarea id="client-notes" rows="3" maxlength="350">Squeaking when braking; prefers Thursday morning; wants a price estimate first.</textarea><button class="button" id="run-office">Create appointment brief ↗</button></div><div class="demo-card white"><div class="micro">OWNER VIEW</div><h3>Appointment summary</h3><div id="office-output" class="output" aria-live="polite">Your organized client brief will appear here.</div><p style="margin-top:14px">This demo formats inputs locally; a real system could deliver AI-generated summaries for owner review.</p><div class="micro">SPREADSHEET CLEANUP EXAMPLE</div><div class="item"><span>jordan lee / brake / thurs?</span><strong>Raw note</strong></div><div class="item"><span>Jordan Lee · Brake inspection · Thu (requested)</span><strong>Structured</strong></div></div>`,
  seo: `<div class="demo-card"><div class="micro">LOCAL SEARCH CHECKLIST</div><h3>Find your starting point.</h3><p>Select the checks your fictional business has completed. This is a checklist, not a live Google audit.</p><div id="checks"><label><input type="checkbox" data-check="Business profile" style="width:auto"> Google Business Profile is complete</label><label><input type="checkbox" data-check="Contact information" style="width:auto"> Name, address and phone are consistent</label><label><input type="checkbox" data-check="Local service pages" style="width:auto"> Location and services are clear on the website</label><label><input type="checkbox" data-check="Search measurement" style="width:auto"> Search performance is being tracked</label></div><button class="button" id="run-seo">Review checklist ↗</button></div><div class="demo-card white"><div class="micro">RECOMMENDED NEXT STEPS</div><h3>Local visibility action plan</h3><div class="output" id="seo-output" aria-live="polite">Complete your checklist to see suggested next steps.</div><p style="margin-top:14px">No ranking or traffic outcomes are guaranteed.</p></div>`
};
function setDemo(key) {
  tabs.forEach(tab => { const active = tab.dataset.tab === key; tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1; });
  panel.setAttribute('aria-labelledby', 'tab-' + key);
  panel.innerHTML = demos[key];
  if(key === 'text') {
    document.querySelector('#run-text').onclick = () => {
      const type = document.querySelector('#business-type').value;
      const service = { 'Auto repair shop':'a brake inspection', 'Hair salon':'a haircut', 'HVAC company':'an AC tune-up' }[type];
      const output = document.querySelector('#text-output'); output.replaceChildren();
      const messages = ['Missed call · simulated', 'Sorry we missed your call! Thanks for reaching out to our ' + type.toLowerCase() + '. What can we help you with today?', 'Hi! I’d like to book ' + service + '.', 'Happy to help! What day works for you? Our team will confirm availability.'];
      messages.forEach((message, i) => {const div=document.createElement('div'); div.className = i===0?'demo-detail':'bubble'+(i===2?' reply':''); div.textContent=message;output.append(div)});
    };
  } else if(key === 'office') {
    document.querySelector('#run-office').onclick = () => {
      const name = document.querySelector('#client-name').value.trim(), service = document.querySelector('#client-service').value.trim(), notes = document.querySelector('#client-notes').value.trim();
      document.querySelector('#office-output').textContent = 'CLIENT: '+(name||'Not provided')+'\nSERVICE: '+(service||'Not provided')+'\nCUSTOMER NOTES: '+(notes||'No notes provided')+'\nSTATUS: Appointment not yet confirmed\nNEXT STEP: Review the request and confirm details.';
    };
  } else {
    document.querySelector('#run-seo').onclick=()=>{
      const checks=[...document.querySelectorAll('[data-check]')], remaining=checks.filter(c=>!c.checked).map(c=>c.dataset.check);
      document.querySelector('#seo-output').textContent=(checks.length-remaining.length)+' of '+checks.length+' checks completed.\n\n'+(remaining.length?'Review these areas next:\n• '+remaining.join('\n• '):'All checklist items marked complete. Monitor real search performance and update business information as needed.');
    };
  }
}
tabs.forEach((tab,i)=>{tab.onclick=()=>setDemo(tab.dataset.tab);tab.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const target=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;setDemo(tabs[target].dataset.tab);tabs[target].focus();}}});
document.querySelectorAll('[data-demo]').forEach(a=>a.addEventListener('click',()=>setDemo(a.dataset.demo)));
setDemo('text');
const menu = document.querySelector('#menu'), nav=document.querySelector('#navlinks');
menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))};
nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')});
document.querySelector('#contact-form').addEventListener('submit',event=>{
  event.preventDefault(); const result=document.querySelector('#contact-result');
  const data=new FormData(event.currentTarget);
  result.textContent='Consultation preview (not sent)\n'+data.get('business')+' · '+data.get('interest')+'\n'+data.get('problem');
  result.hidden=false;
});
