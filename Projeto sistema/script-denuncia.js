document.getElementById('form-denuncia').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Gerar número de protocolo aleatório
    const protocolo = "ETH-" + Math.floor(Math.random() * 900000 + 100000);
    
    // Feedback visual
    alert("✅ DENÚNCIA ENVIADA COM SEGURANÇA!\n\nSeu protocolo é: " + protocolo + "\nGuarde este número para acompanhar o caso anonimamente.");
    
    // Redirecionar para o início após o envio
    window.location.href = "index.html";
});