const preencherCampos = () => {
    chrome.storage.local.get(['proximoEmail'], (data) => {
        if (!data || !data.proximoEmail) return;

        const { destinatario, assunto, corpo } = data.proximoEmail;

        const inputPara = document.querySelector('#_to');
        const inputAssunto = document.querySelector('#compose-subject');
        const iframeEditor = document.querySelector('#composebody_ifr');


        if (inputPara && inputAssunto) {
            inputPara.value = destinatario;
            inputAssunto.value = assunto;


            if (iframeEditor && iframeEditor.contentDocument) {
                const editorBody = iframeEditor.contentDocument.getElementById('tinymce');
                if (editorBody) {

                    editorBody.innerHTML = corpo.replace(/\n/g, '<br>');
                    
                    chrome.storage.local.remove('proximoEmail');
                    console.log("Campos preenchidos!");
                }
            } else {

                const txtArea = document.querySelector('#composebody');
                if (txtArea && txtArea.offsetParent !== null) { 
                    txtArea.value = corpo;
                    chrome.storage.local.remove('proximoEmail');
                }
            }
        }
    });
};


const interval = setInterval(() => {
    preencherCampos();

    chrome.storage.local.get(['proximoEmail'], (d) => {
        if (!d.proximoEmail) clearInterval(interval);
    });
}, 1000);

const preencherEFechar = () => {
    chrome.storage.local.get(['proximoEmail'], (data) => {
        if (!data || !data.proximoEmail) return;

        const { destinatario, assunto, corpo } = data.proximoEmail;
        const inputPara = document.querySelector('#_to');
        const inputAssunto = document.querySelector('#compose-subject');
        const iframeEditor = document.querySelector('#composebody_ifr');

        if (inputPara && inputAssunto && iframeEditor) {
            const editorBody = iframeEditor.contentDocument.getElementById('tinymce');
            if (editorBody) {
           
                inputPara.value = destinatario;
                inputAssunto.value = assunto;
                editorBody.innerHTML = corpo; // Injeta o HTML com o link

              
                chrome.storage.local.remove('proximoEmail');

                const btnEnviar = document.querySelector('.mainaction.send') || 
                                   Array.from(document.querySelectorAll('a')).find(el => el.innerText.includes('Enviar'));

                if (btnEnviar) {
                    btnEnviar.addEventListener('click', () => {
                        console.log("E-mail enviado, fechando aba em 2 segundos...");
                        setTimeout(() => {
                            window.close();
                        }, 2500);
                    });
                }
            }
        }
    });
};

setInterval(preencherEFechar, 1000);