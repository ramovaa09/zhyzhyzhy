const noticeModal = document.getElementById('noticeModal');
const resultModal = document.getElementById('resultModal');
const toast = document.getElementById('toast');

function show(el){ el.classList.remove('hidden'); }
function hide(el){ el.classList.add('hidden'); }

document.getElementById('openNotice').addEventListener('click',()=>show(noticeModal));
document.getElementById('closeModal').addEventListener('click',()=>hide(noticeModal));
document.getElementById('followDemo').addEventListener('click',()=>{
  hide(noticeModal);
  show(resultModal);
});
document.getElementById('inspect').addEventListener('click',()=>{
  hide(noticeModal);
  show(resultModal);
});
document.getElementById('closeResult').addEventListener('click',()=>hide(resultModal));
document.getElementById('finish').addEventListener('click',()=>hide(resultModal));
document.getElementById('learnMore').addEventListener('click',()=>show(resultModal));

[noticeModal,resultModal].forEach(modal=>{
  modal.addEventListener('click',e=>{if(e.target===modal) hide(modal);});
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){hide(noticeModal);hide(resultModal);}
});
document.querySelectorAll('.quick-links span,.doc-grid>div,.service-grid>div,.bottom-nav div').forEach(item=>{
  item.addEventListener('click',()=>{
    toast.textContent='Раздел показан для демонстрации интерфейса.';
    toast.classList.remove('hidden');
    window.setTimeout(()=>toast.classList.add('hidden'),2200);
  });
});
