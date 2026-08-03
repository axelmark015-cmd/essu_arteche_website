


var myForm=document.querySelector('form');
var pop=document.querySelector('.pop-alert');
var title=pop.querySelector('h3');
var text=pop.querySelector('p');

function showAlert(head,msg,type){
    title.innerHTML=head;
    text.innerHTML=msg;
    pop.className='pop-alert open '+type;
    setTimeout(function(){pop.className='pop-alert'},3000);
}
function removeOld(){
    document.querySelectorAll('.warn').forEach(function(x){x.remove()});
    document.querySelectorAll('.wrong,.right').forEach(function(x){x.classList.remove('wrong','right')});
}
function putError(where,msg){
    where.classList.add('wrong');
    var s=document.createElement('span');
    s.className='warn';
    s.innerHTML=msg;
    where.after(s);
}
function putOk(where){where.classList.add('right')}

myForm.addEventListener('submit',function(e){
    e.preventDefault();
    removeOld();

    var input=myForm.querySelectorAll('input[type="text"],input[type="email"],textarea');
    var mail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var gender=myForm.querySelector('input[name="gender"]:checked');
    var interest=myForm.querySelectorAll('input[type="checkbox"]:checked');
    var errors=0;

    if(input[0].value.trim().length<2){putError(input[0],'Please type your name');errors++}else putOk(input[0]);
    if(!mail.test(input[1].value.trim())){putError(input[1],'Please type a correct email');errors++}else putOk(input[1]);
    if(!gender){putError(document.querySelector('.radio-group'),'Choose one gender');errors++}else putOk(document.querySelector('.radio-group'));
    if(interest.length==0){putError(document.querySelector('.checkbox-group'),'Choose one interest');errors++}else putOk(document.querySelector('.checkbox-group'));
    if(input[2].value.trim()==''){putError(input[2],'Message is required');errors++}else putOk(input[2]);

    if(errors==0){
        showAlert('Success','Your message was submitted.','ok');
        myForm.reset();
        removeOld();
    }else{
        showAlert('Check Form','Please fix the red fields first.','fail');
    }
});
