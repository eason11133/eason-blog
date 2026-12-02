export function initFriendsPage() {
  document.querySelectorAll<HTMLImageElement>('.friend-avatar img').forEach(img=>{
    if(img.dataset.ready==='true')return;
    img.dataset.ready='true';
    img.addEventListener('error',()=>{img.hidden=true;},{once:true});
    if(img.complete && img.naturalWidth===0)img.hidden=true;
  });
  const copy=document.querySelector<HTMLButtonElement>('#copy-friend-info');
  const yaml=document.querySelector<HTMLElement>('#friend-info-yaml');
  const copyStatus=document.querySelector<HTMLElement>('#friend-copy-status');
  if(copy&&yaml&&copyStatus&&copy.dataset.ready!=='true'){
    copy.dataset.ready='true';
    copy.addEventListener('click',async()=>{
      try{
        await navigator.clipboard.writeText(yaml.textContent||'');
        copyStatus.textContent='已複製';
      }catch{
        const selection=window.getSelection();
        if(selection){const range=document.createRange();range.selectNodeContents(yaml);selection.removeAllRanges();selection.addRange(range);}
        copyStatus.textContent='請手動複製選取的文字';
      }
    });
  }
  const form=document.querySelector<HTMLFormElement>('#friend-request-form');
  if(!form||form.dataset.ready==='true')return;
  form.dataset.ready='true';
  const status=form.querySelector<HTMLElement>('.friend-form-status')!;
  const button=form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(button.disabled)return;
    button.disabled=true;status.textContent='送出中…';
    try{
      const response=await fetch('/api/friend-requests',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||'申請失敗');
      form.reset();status.textContent=form.dataset.successMessage||'申請已送出，等我審核後就會出現在友站列表。';
    }catch(error){status.textContent=error instanceof Error?error.message:'申請失敗，請稍後再試';}
    finally{button.disabled=false;}
  });
}
