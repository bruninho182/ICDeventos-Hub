function injectButtons() {

    const rows = document.querySelectorAll('table tr');

    rows.forEach(row => {
        if (row.querySelector('.btn-disparo-copani')) return; 


        let emailCell = Array.from(row.cells).find(cell => cell.innerText.includes('@'));
        
        if (emailCell) {
     
            const linhas = emailCell.innerText.split('\n').map(l => l.trim()).filter(l => l !== "");
            const emailCliente = linhas.find(l => l.includes('@'));

            if (!emailCliente) return;

            const btn = document.createElement('button');
            btn.innerText = '📧 Enviar E-mail';
            btn.className = 'btn-disparo-copani';
            btn.style.cssText = "margin-left: 5px; cursor: pointer; background: #007bff; color: white; border: none; border-radius: 4px; padding: 2px 8px; font-size: 11px;";

            btn.onclick = (e) => {
                e.preventDefault();
                const dadosEmail = {
    destinatario: emailCliente,
    assunto: "XXII COPANI Brasil 2026 – Convenção Panamericana Nikkei",
    corpo: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #000;">
            Olá,<br>
            Hello,<br><br>
            Agradecemos pela sua inscrição na XXII COPANI Brasil 2026 – Convenção Panamericana Nikkei.<br>
            Thank you for registering for the XXII COPANI Brazil 2026 – Pan American Nikkei Convention.<br><br>
            Para finalizar a emissão de sua credencial para o evento, solicitamos que preencha o formulário no link abaixo:<br>
            To issue your event credential, please complete the form at the link below:<br><br>
            <strong>Formulário/ Form:</strong><br>
            <a href="https://docs.google.com/forms/d/e/1FAIpQLScHGrscddJu0V5A3orLD_-Uh-HPWWEiLsWUI5SmmCLn4ipZ5g/viewform" target="_blank">https://docs.google.com/forms/d/e/1FAIpQLScHGrscddJu0V5A3orLD_-Uh-HPWWEiLsWUI5SmmCLn4ipZ5g/viewform</a><br><br>
            O preenchimento do formulário é obrigatório para a finalização da sua inscrição.<br>
            Please note that completing the form is mandatory to finalize your registration.<br><br>
            Em caso de dúvidas, nossa equipe está à disposição para auxiliá-lo.<br>
            If you have any questions, our team will be happy to assist you.<br><br>
            Atenciosamente / Kind regards<br>
            <strong>ICD Eventos</strong>
        </div>
    `
};

                chrome.storage.local.set({ proximoEmail: dadosEmail }, () => {
                    window.open('https://webmail-seguro.com.br/?_task=mail&_action=compose', '_blank');
                });
            };

            emailCell.appendChild(btn);
        }
    });
}

setInterval(injectButtons, 2000);