'use client';
import { useEffect } from 'react';
import { track } from '@vercel/analytics';
export default function ContactClickTracker(){
 useEffect(()=>{
  const onClick=(e)=>{
   const a=e.target.closest('a[href]'); if(!a) return;
   const href=a.getAttribute('href')||'';
   let type=null;
   if(href.includes('wa.me')||href.includes('api.whatsapp.com')) type='whatsapp';
   else if(href.startsWith('tel:')) type='call';
   if(!type) return;
   try{ track('contact_click',{type,path:window.location.pathname}); }catch{}
  };
  document.addEventListener('click',onClick,true);
  return ()=>document.removeEventListener('click',onClick,true);
 },[]);
 return null;
}
