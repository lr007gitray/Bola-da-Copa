document.getElementById('form-palpite').addEventListener('submit', function(event) {
    event.preventDefault();

    // Número de telefone da pastelaria (coloque o código do país + DDD + Número)
    // Exemplo: 55 + 11 + 999999999
    const numeroPastelaria = "5511953602865"; 

    // Pega os dados digitados
    const placarBrasil = document.getElementById('brasil').value;
    const placarEscocia = document.getElementById('escocia').value;
    const nome = document.getElementById('nome').value;
    const whatsappUsuario = document.getElementById('whatsapp').value;

    // Monta a mensagem bonitinha
    const mensagem = `⚽ *NOVO PALPITE DO BOLÃO!!!* %0A%0A` +
                     `👤 *Nome:* ${encodeURIComponent(nome)}%0A` +
                     `📱 *Zap:* ${encodeURIComponent(whatsappUsuario)}%0A%0A` +
                     `🇧🇷 *Brasil* ${placarBrasil} x ${placarEscocia} *Escócia* 🏴󠁧󠁢󠁳󠁣󠁴󠁿%0A%0A` +
                     `😌 _Quero Meu Desconto!!!_`;

    // Cria o link do WhatsApp API
    const urlWhatsapp = `https://api.whatsapp.com/send?phone=${numeroPastelaria}&text=${mensagem}`;

    // Abre a nova aba enviando o palpite
    window.open(urlWhatsapp, '_blank');
});
