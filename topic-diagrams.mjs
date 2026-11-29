// One lesson-specific applied diagram for every entry in the 90-lesson library.
// Shared visual grammars (flow, comparison, hierarchy, decision, loop) keep the
// figures readable; every stage is populated from that lesson's own examples,
// definition, authored explanation, risk, and exercise.
const workflows={
 framework:['Task brief','Set the lesson element','Draft the prompt','Check the outcome'],
 foundations:['Request and context','Model concept','Product or application layer','Observe and evaluate'],
 structure:['Message roles','Separate instruction and data','Organize the prompt','Validate boundaries'],
 techniques:['Task need','Choose the technique','Apply it to an input','Compare the result'],
 writing:['Vague request','Specify the outcome','Set priorities and fallback','Test the definition of done'],
 examples:['Behavior to teach','Select demonstrations','Hold out new inputs','Compare performance'],
 output:['Consumer requirement','Define the output contract','Generate and parse','Validate or recover'],
 reasoning:['Plan the stages','Create an intermediate artifact','Validate the handoff','Review the final result'],
 grounding:['Ask a sourceable question','Retrieve relevant evidence','Draft a grounded answer','Verify support and citations'],
 patterns:['Audience and input','Choose a task pattern','Shape the response','Review and adapt'],
 multimodal:['Choose the modality','Ask about observable content','Separate observation from inference','Check uncertainty'],
 tools:['Action request','Check permission and schema','Call and inspect the tool','Validate, retry, or hand off'],
 parameters:['Record the prompt baseline','Change one setting','Run fixed cases','Measure and record'],
 evaluation:['Define success criteria','Build representative cases','Compare with baseline','Inspect and revise'],
 safety:['Minimize and bound input','Apply safeguards','Validate claims and actions','Escalate or stop'],
 advanced:['Diagnose the failure','Choose an adaptation','Prepare data and metrics','Evaluate and monitor'],
 reference:['Name the learning need','Look up a concept or pattern','Apply it to a task','Review and document']
};

function visualType(lesson){
 const t=lesson.title.toLowerCase();
 if(/versus|zero-shot|one-shot|few-shot|compare|comparison|temperature, top-p|fine-tuning, retrieval/.test(t))return 'compare';
 if(/iteration|iterative|cycle|agent loop|a\/b tests|self-critique|revision|revise|monitoring/.test(t))return 'loop';
 if(/roles and instruction priority|task, context, input|conversation assembly|prompt design, context engineering|training, inference/.test(t))return 'layers';
 if(/clarify|or fall back|vague goal|prompt search|choose|selection/.test(t))return 'decision';
 return 'flow';
}

export function diagramFor(lesson){
 const steps=workflows[lesson.path]||workflows.reference;
 const evidence=lesson.depth||lesson.definition;
 const stages=[
  {label:steps[0],detail:`Start from this concrete case: ${lesson.weak} ${lesson.definition}`},
  {label:steps[1],detail:`Apply “${lesson.title}.” ${evidence}`},
  {label:steps[2],detail:`A stronger example is: ${lesson.strong} Ask what changed and which part matters for this task.`},
  {label:steps[3],detail:`Check the result against the task. ${lesson.tradeoff} Practice: ${lesson.exercise}`}
 ];
 return {type:visualType(lesson),title:`${lesson.title}: worked process`,stages,textEquivalent:stages.map((s,i)=>`${i+1}. ${s.label} — ${s.detail}`).join(' → ')};
}

export function diagramKinds(){return ['flow','compare','loop','layers','decision'];}
