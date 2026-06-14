import './style.css';
setInterval(()=>{ document.getElementById('utc').innerText=new Date().toUTCString(); document.getElementById('local').innerText=new Date().toLocaleString(); },1000);