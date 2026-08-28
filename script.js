const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
document.getElementById("year").textContent=new Date().getFullYear();

const details={
 users:{title:"2L+ users impacted",body:"Use this panel to explain the specific Amazon programs and user journeys behind the figure. Keep the number only if it is verified and you can explain its source in an interview.",list:["Rewards","Cashback","Campaign operations","Merchandising"]},
 programs:{title:"14+ programs managed",body:"Frame what 'program' means in your experience and describe your contribution, stakeholders and outcomes. Avoid implying end-to-end ownership if your role was analytical or operational.",list:["Requirements / workflow structure","Cross-functional execution","Operational problem solving","Measurement"]},
 ai:{title:"1 AI product",body:"Myra is presented as a product concept / interactive simulation here. Replace this copy with the exact scope you built, your contribution and measured outcome.",list:["Query understanding","Campaign information","AI-assisted response","Workflow improvement"]},
 clients:{title:"10+ B2B clients",body:"Use the verified client count and explain your role in discovery, onboarding, product/vendor execution and feedback loops.",list:["Customer discovery","B2B opportunity","Onboarding","Feedback → iteration"]}
};
const modal=$("#modal"), modalContent=$("#modalContent");
$$(".metric").forEach(b=>b.onclick=()=>{let d=details[b.dataset.modal];modalContent.innerHTML=`<h2>${d.title}</h2><p>${d.body}</p><ul>${d.list.map(x=>`<li>${x}</li>`).join("")}</ul>`;modal.classList.add("open")});
$("#close").onclick=()=>modal.classList.remove("open");modal.onclick=e=>{if(e.target===modal)modal.classList.remove("open")};

const cases={
 amazon:{title:"Amazon — Scaling rewards & campaign operations",body:"A product-operations case study focused on turning complex rewards, cashback, advertising and merchandising workflows into clearer execution. Replace this overview with your exact project, role, constraints, decisions and verified outcomes.",steps:["Problem: operational complexity and multiple stakeholders.","My role: translate ambiguity into requirements, workflows and execution.","Approach: discover → define → prioritize → build → measure → iterate.","Impact: 2L+ users and 14+ programs, subject to your verification.","Learning: scale rewards strong execution discipline and clear ownership."]},
 druooz:{title:"Druooz — From customer pain → B2B product",body:"A 0→1 story built around customer proximity, field discovery and business execution. Replace this copy with the exact problem, product decisions, experiments and measurable results you can defend.",steps:["Discover: observe recurring customer pain.","Define: frame the B2B opportunity.","Prioritize: focus on a tractable customer/business problem.","Execute: client onboarding and product/vendor coordination.","Outcome: 10+ B2B clients and approximately ₹2L initial revenue, subject to verification."]},
 myra:{title:"Myra — AI agent for cashback campaign queries",body:"An AI product exploration that turns repetitive campaign questions into an interactive assistant experience. Replace with your actual architecture, data sources, evaluation method and measured results.",steps:["Problem: repetitive campaign queries.","Opportunity: reduce manual information retrieval.","Solution: AI assistant that explains campaign information.","Validation: test representative questions and failure modes.","Next: measure accuracy, resolution time and user satisfaction."]}
};
$$(".work-card").forEach(card=>card.onclick=()=>{let d=cases[card.dataset.case];modalContent.innerHTML=`<h2>${d.title}</h2><p>${d.body}</p><ol>${d.steps.map(x=>`<li>${x}</li>`).join("")}</ol><p><b>PM lens:</b> What was the user problem? What decision did you make? Why? What changed?</p>`;modal.classList.add("open")});

const processData={
discover:"Understand users, business context, constraints and pain points. Separate symptoms from the underlying problem.",
define:"Write a crisp problem statement and define who is affected, why it matters and what success should look like.",
prioritize:"Compare impact, confidence, effort, strategic fit and dependencies. Make the trade-off explicit.",
build:"Translate the decision into a small, testable solution and align design, engineering, operations and business stakeholders.",
measure:"Track an outcome metric plus guardrails. Ask whether behavior or business performance actually changed.",
iterate:"Use evidence and feedback to refine the solution, revisit assumptions and decide what to do next."
};
function renderProcess(k){$("#processDetail").innerHTML=`<b>${k[0].toUpperCase()+k.slice(1)}</b><br>${processData[k]}`};renderProcess("discover");
$$(".process-step").forEach(x=>x.onclick=()=>{$$(".process-step").forEach(y=>y.classList.remove("active"));x.classList.add("active");renderProcess(x.dataset.step)});

let scored=false;$$(".choice").forEach(c=>c.onclick=()=>{if(scored)return;scored=true;$$(".choice").forEach(x=>x.classList.remove("correct","wrong"));let ok=c.dataset.correct==="true";c.classList.add(ok?"correct":"wrong");$("#score").textContent=ok?"1 / 1":"0 / 1";$("#feedback").innerHTML=ok?"🎯 <b>Good PM instinct.</b> Diagnose the funnel before committing to a solution. Segment the problem, identify the break, validate the cause, then prioritize an intervention.":"⚠️ Start with diagnosis. A UI change or incentive increase may be premature until you know where and why the experience is breaking."});

const answers={
eligible:"Based on the campaign rules, eligibility depends on the configured offer criteria. In a production system, Myra would retrieve the current campaign rules and explain the result with a source.",
failed:"A production Myra flow would inspect the campaign rules, order attributes and eligibility conditions, then explain the most likely reason and what the customer can do next.",
active:"A production Myra flow would retrieve the currently active campaign for the relevant segment/channel and return the offer details with its validity window."
};
$$(".quick button").forEach(b=>b.onclick=()=>{let body=$("#chatBody");body.insertAdjacentHTML("beforeend",`<div class="bubble user">${b.textContent}</div><div class="bubble ai">${answers[b.dataset.question]}</div>`);body.scrollTop=body.scrollHeight});

const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12});$$(".reveal").forEach(x=>obs.observe(x));

const countObs=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting||e.target.dataset.done)return;e.target.dataset.done="1";let end=+e.target.dataset.count,suf=e.target.dataset.suffix||"",start=0,dur=1100,t0=performance.now();function tick(t){let p=Math.min((t-t0)/dur,1),v=Math.floor(end*(1-Math.pow(1-p,3)));e.target.textContent=end>=100000?Math.round(v/1000)+"K"+suf:v.toLocaleString("en-IN")+suf;if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}),{threshold:.5});$$("[data-count]").forEach(x=>countObs.observe(x));

const glow=$(".cursor-glow");window.addEventListener("pointermove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px"});
