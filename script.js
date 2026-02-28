const g1 = document.getElementById('group-one');
   const g2 = document.getElementById('group-two');
    const g3 = document.getElementById('group-three');

  function showGroup(target) {
  g1.style.display = 'none';
  g2.style.display = 'none';
  g3.style.display = 'none';
  
  if (target === 1) g1.style.display = 'block';
  if (target === 2) g2.style.display = 'block';
  if (target === 3) g3.style.display = 'block';

window.scrollTo(0, 0);
}

 document.getElementById('to-group-2').addEventListener('click', () => showGroup(2));
 document.getElementById('to-group-3').addEventListener('click', () => showGroup(3));