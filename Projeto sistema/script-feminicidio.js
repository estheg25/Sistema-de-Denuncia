document.getElementById('form-feminicidio').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Gerar número de protocolo focado em Feminicídio
    const protocolo = "PROT-MULHER-" + Math.floor(Math.random() * 8999 + 1000);
    
    alert("⚠️ RELATO RECEBIDO COM PRIORIDADE\n\nProtocolo: " + protocolo + "\nSeu relato será analisado por uma equipe especializada imediatamente.");
    
    window.location.href = "index.html";
});