function nextStep(){
    document.getElementById('step1').classList.add('hidden');
    document.getElementById('step2').classList.remove('hidden');
  }

  function nextStep2(){
    document.getElementById('step2').classList.add('hidden');
    document.getElementById('step3').classList.remove('hidden');
  }

  function yesClick(){
    document.getElementById('step3').classList.add('hidden');
    document.getElementById('step4').classList.remove('hidden');
    startHearts();
  }

  function noClick(){
    alert('Take your time 😊');
  }

  function startHearts(){
    setInterval(()=>{
      const heart=document.createElement('div');
      heart.className='heart';
      heart.innerHTML='❤';
      heart.style.left=Math.random()*100+'vw';
      heart.style.animationDuration=(3+Math.random()*3)+'s';
      document.body.appendChild(heart);
      setTimeout(()=>heart.remove(),6000);
    },300);
  }