
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#080808">
<title>DARK DEVIL HAJI_MD</title>

<style>
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{
 background:#070707;color:white;
 font-family:Arial,sans-serif;
 overflow-x:hidden;
}
body:before{
 content:"";position:fixed;inset:0;z-index:-1;
 background:
 radial-gradient(ellipse at 50% 10%,#5b0808 0%,transparent 45%),
 radial-gradient(ellipse at 10% 80%,#260000 0%,transparent 40%),
 #070707;
}
nav{
 display:flex;justify-content:space-between;
 align-items:center;padding:20px 7%;
 border-bottom:1px solid #351010;
 background:#090909eF;
 position:sticky;top:0;z-index:10;
 backdrop-filter:blur(12px);
}
.logo{color:#ff2525;font-weight:900;letter-spacing:1px}
nav a{color:#ddd;text-decoration:none;margin-left:18px;font-size:13px}
.hero{
 min-height:570px;display:flex;flex-direction:column;
 justify-content:center;align-items:center;text-align:center;
 padding:65px 20px;
}
.devillogo{
 width:115px;height:115px;border-radius:50%;
 border:2px solid #ff2525;
 display:grid;place-items:center;
 font-size:65px;
 box-shadow:0 0 25px #ff1010, inset 0 0 20px #650000;
 animation:pulse 2s infinite;
}
@keyframes pulse{
 50%{box-shadow:0 0 45px #ff1010,inset 0 0 25px #650000}
}
h1{
 font-size:clamp(30px,7vw,58px);
 margin:25px 0 12px;
 color:#ff2929;
 text-shadow:0 0 22px #c00000;
}
.hero p{color:#bbb;line-height:1.7}
.tag{
 color:#ff5555;border:1px solid #791313;
 padding:9px 18px;border-radius:30px;
 margin-top:20px;font-size:12px;
}
.btn{
 display:inline-block;padding:14px 25px;
 border-radius:9px;background:#d90000;
 color:white;text-decoration:none;
 font-weight:bold;border:1px solid #ff4545;
 margin:10px 5px;cursor:pointer;
 box-shadow:0 0 15px #850000;
}
.btn:hover{background:#ff2020;transform:translateY(-3px)}
section{padding:65px 7%;text-align:center}
.heading{font-size:30px;color:#ff2929;margin-bottom:12px}
.sub{color:#999;margin-bottom:30px}
.card{
 background:linear-gradient(145deg,#171717,#0d0d0d);
 border:1px solid #481010;border-radius:16px;
 padding:27px;margin:12px auto;
 max-width:600px;
 box-shadow:0 8px 30px #000;
}
input{
 width:100%;padding:16px;background:#080808;
 border:1px solid #702020;border-radius:9px;
 color:white;font-size:16px;margin:15px 0;
 outline:none;
}
input:focus{border-color:#ff2929}
button{font-size:14px}
.features{
 display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));
 gap:14px;max-width:850px;margin:auto;
}
.feature{
 padding:23px 10px;background:#141414;
 border:1px solid #421010;border-radius:13px;
 transition:.3s;
}
.feature:hover{transform:translateY(-5px);border-color:red}
.feature span{font-size:30px}
.feature h3{margin-top:12px;color:#ff4545;font-size:15px}
.feature p{font-size:12px;color:#999;margin-top:8px}
.status{color:#ff5555;font-size:13px;margin-top:15px}
footer{
 border-top:1px solid #351010;
 padding:28px;text-align:center;color:#888;
 font-size:13px;line-height:2;
}
@media(max-width:500px){
 nav{padding:16px 4%}
 nav a{margin-left:9px;font-size:11px}
 section{padding:50px 5%}
}
</style>
</head>

<body>

<nav>
 <div class="logo">😈 DARK DEVIL</div>
 <div>
  <a href="#home">HOME</a>
  <a href="#pair">PAIR</a>
  <a href="#features">FEATURES</a>
 </div>
</nav>

<header class="hero" id="home">
 <div class="devillogo">😈</div>
 <div class="tag">⚡ PREMIUM WHATSAPP BOT ⚡</div>
 <h1>DARK DEVIL<br>HAJI_MD</h1>
 <p>Powerful • Smart • Modern<br>Your WhatsApp Assistant</p>
 <div style="margin-top:20px">
  <a class="btn" href="#pair">GET STARTED</a>
  <a class="btn" href="#features">EXPLORE BOT</a>
 </div>
</header>

<section id="pair">
 <h2 class="heading">WHATSAPP PAIRING</h2>
 <p class="sub">Connect your WhatsApp account</p>
 <div class="card">
  <h3>😈 GET YOUR PAIRING CODE</h3>
  <p style="color:#999;margin-top:12px">
   Enter your WhatsApp number with country code.
  </p>
  <form id="pairForm">
   <input id="number" type="tel"
    placeholder="Example: 923001234567"
    required pattern="[0-9]{10,15}">
   <button class="btn" type="submit">
    GET PAIRING CODE
   </button>
  </form>
  <p class="status" id="status">
   ● Pairing backend not connected yet
  </p>
 </div>
</section>

<section id="features">
 <h2 class="heading">BOT FEATURES</h2>
 <p class="sub">Powerful tools for your WhatsApp</p>
 <div class="features">
  <div class="feature"><span>🤖</span><h3>AI CHAT</h3><p>Smart assistant</p></div>
  <div class="feature"><span>👋</span><h3>WELCOME</h3><p>Group welcome messages</p></div>
  <div class="feature"><span>🛡️</span><h3>ANTI LINK</h3><p>Group link protection</p></div>
  <div class="feature"><span>⚙️</span><h3>OWNER</h3><p>Owner controls</p></div>
  <div class="feature"><span>🎨</span><h3>FONTS</h3><p>Stylish text tools</p></div>
  <div class="feature"><span>🎭</span><h3>STICKERS</h3><p>Sticker tools</p></div>
  <div class="feature"><span>🎮</span><h3>GAMES</h3><p>Fun commands</p></div>
  <div class="feature"><span>📥</span><h3>MEDIA</h3><p>Media utilities</p></div>
 </div>
</section>

<section>
 <div class="card">
  <h2 class="heading">DARK DEVIL HAJI_MD</h2>
  <p style="color:#aaa;line-height:1.8">
   Next Generation WhatsApp Bot.<br>
   Built with passion and technology.
  </p>
  <a class="btn" href="#home">BACK TO TOP</a>
 </div>
</section>

<footer>
 <div style="color:#ff3333;font-weight:bold">
  😈 DARK DEVIL HAJI_MD
 </div>
 © 2026 All Rights Reserved.
 <br>Made with ❤️
</footer>

<script>
document.getElementById("pairForm").addEventListener("submit",function(e){
 e.preventDefault();
 document.getElementById("status").textContent =
 "Pairing backend abhi connect nahi hua. Please wait for setup.";
});
</script>

</body>
</html>
