document.getElementById('form-preconceito').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const protocolo = "RESPEITO-" + Math.floor(Math.random() * 99999);
    
    alert("📢 RELATO REGISTRADO\n\nProtocolo: " + protocolo + "\nObrigado por ajudar a construir um ambiente mais justo e ético.");
    
    window.location.href = "index.html";
});