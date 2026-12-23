for (const quiz of document.querySelectorAll('.grade-check')){
 const result=quiz.querySelector('output'), questions=[...quiz.querySelectorAll('fieldset')];
 function resetFeedback(){
   result.textContent='';
   for(const q of questions)q.querySelector('.feedback').hidden=true;
 }
 quiz.addEventListener('change',resetFeedback);
 quiz.addEventListener('reset',resetFeedback);
 quiz.addEventListener('submit',event=>{
   event.preventDefault();
   let score=0;
   for(const q of questions){
     const choice=q.querySelector(':checked'), note=q.querySelector('.feedback');
     const right=choice.value===q.dataset.answer;
     score+=Number(right);
     note.querySelector('strong').textContent=right?'Correct. ':'Try again. ';
     note.hidden=false;
   }
   result.textContent=score+' of '+questions.length+' correct. '+(score===questions.length?'Try the tutoring challenge below.':'Review the explanations, change your answers and check again.');
   result.focus();
 });
}
