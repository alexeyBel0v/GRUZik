import"./hoisted.DUz8GO8T.js";const s=document.getElementById("partnership-form"),e=document.getElementById("partnership-message");s?.addEventListener("submit",async n=>{n.preventDefault();const t=new FormData(s),o=t.get("name"),a=t.get("phone"),r=t.get("email"),m=t.get("comment"),c=`🤝 Заявка на партнёрство

👤 Имя: ${o}
📞 Телефон: ${a}
📧 Email: ${r||"не указан"}
📝 Комментарий: ${m}`,i="8475543439:AAGAjYI4Zul_8M3ehu0HoJOSSg8AHiJC9vk",d="-1003177605950";try{if((await fetch(`https://api.telegram.org/bot${i}/sendMessage`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:d,text:c,parse_mode:"HTML"})})).ok)e.textContent="✅ Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.",e.className="mt-4 text-center text-green-400 font-semibold",e.classList.remove("hidden"),s.reset();else throw new Error("Ошибка отправки")}catch{e.textContent="❌ Ошибка отправки. Попробуйте позже.",e.className="mt-4 text-center text-red-400 font-semibold",e.classList.remove("hidden")}setTimeout(()=>{e?.classList.add("hidden")},5e3)});
