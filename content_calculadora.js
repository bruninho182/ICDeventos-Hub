console.log("Hub ICD: Calculadora Financeira Iniciada.");

// Variáveis globais para armazenar os valores originais da página
let valoresBase = { ecom: 0, pdv: 0, qv: 0 };

function iniciarHubFinanceiro() {
    extrairDadosDaTabela();
    construirInterfaceModernizada();
    atualizarCalculosEmTempoReal();
}

function extrairDadosDaTabela() {
    const parseMoedaBR = (texto) => {
        if (!texto) return 0;
        let limpo = texto.replace(/[^\d,\.]/g, '').trim();
        if (limpo.includes(',') && limpo.includes('.')) {
            limpo = limpo.replace(/\./g, '').replace(',', '.');
        } else {
            limpo = limpo.replace(',', '.');
        }
        return parseFloat(limpo) || 0;
    };

    const linhas = document.querySelectorAll('tr');
    for (let tr of linhas) {
        const th = tr.querySelector('th');
        const td = tr.querySelector('td');
        if (th && td) {
            const titulo = th.innerText.replace(/\s+/g, ' ').trim().toUpperCase();
            if (titulo === "VENDAS CARD NO E-COMMERCE") {
                valoresBase.ecom = parseMoedaBR(td.innerText);
            } else if (titulo === "VENDAS CASH NO PDV") {
                valoresBase.pdv = parseMoedaBR(td.innerText);
            } else if (titulo === "QV" && valoresBase.qv === 0) {
                valoresBase.qv = parseMoedaBR(td.innerText);
            }
        }
    }
    console.log("Valores Base Lidos:", valoresBase);
}

function construirInterfaceModernizada() {
    if (document.getElementById('hub-premium')) return; // Evita duplicar

    const painel = document.createElement('div');
    painel.id = 'hub-premium';
    // CSS Moderno (Glassmorphism, sombras suaves, cantos arredondados)
    painel.style.cssText = `
        position: fixed; top: 20px; right: 20px; width: 340px;
        background: #1e1e2e; color: #cdd6f4; border-radius: 16px;
        z-index: 2147483647; font-family: 'Segoe UI', system-ui, sans-serif;
        box-shadow: 0 15px 35px rgba(0,0,0,0.5); border: 1px solid #313244;
        transition: all 0.3s ease; overflow: hidden;
    `;

    painel.innerHTML = `
        <div style="background: #181825; padding: 12px 15px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #313244;">
            <strong style="color: #94e2d5; font-size: 15px;">Calculadora ICD Eventos</strong>
            <div>
                <button id="hub-btn-min" style="background: none; border: none; color: #a6adc8; cursor: pointer; font-size: 16px; margin-right: 8px;">_</button>
                <button onclick="this.closest('#hub-premium').remove()" style="background: none; border: none; color: #f38ba8; cursor: pointer; font-size: 16px;">✕</button>
            </div>
        </div>

        <div id="hub-conteudo" style="padding: 20px; transition: max-height 0.3s ease; max-height: 500px; overflow: hidden;">
            
            <div style="display: flex; gap: 10px; margin-bottom: 15px; background: #181825; padding: 10px; border-radius: 8px;">
                <div style="flex: 1; text-align: center;">
                    <label style="font-size: 11px; color: #a6adc8; display: block;">Taxa E-com (%)</label>
                    <input type="number" id="hub-taxa-ecom" value="8" style="width: 100%; background: #313244; color: #cdd6f4; border: 1px solid #45475a; border-radius: 5px; text-align: center; padding: 5px; font-weight: bold; margin-top: 3px;">
                </div>
                <div style="flex: 1; text-align: center;">
                    <label style="font-size: 11px; color: #a6adc8; display: block;">Taxa PDV (%)</label>
                    <input type="number" id="hub-taxa-pdv" value="10" style="width: 100%; background: #313244; color: #cdd6f4; border: 1px solid #45475a; border-radius: 5px; text-align: center; padding: 5px; font-weight: bold; margin-top: 3px;">
                </div>
            </div>

            <div style="font-size: 13px; line-height: 2;">
                <div style="display: flex; justify-content: space-between;">
                    <span>E-com Líquido:</span> <strong id="hub-val-ecom" style="color: #cdd6f4;">...</strong>
                </div>
                <div style="display: flex; justify-content: space-between;">
                    <span>PDV Líquido:</span> <strong id="hub-val-pdv" style="color: #cdd6f4;">...</strong>
                </div>
                <div style="display: flex; justify-content: space-between; color: #f9e2af;">
                    <span id="hub-label-qv">Abate (QV ${valoresBase.qv}x20):</span> <strong id="hub-val-qv">...</strong>
                </div>
            </div>

            <hr style="border: 0; border-top: 1px dashed #45475a; margin: 15px 0;">

            <div style="text-align: center; margin-bottom: 15px;">
                <span style="font-size: 11px; text-transform: uppercase; color: #a6adc8;">Valor Líquido de Repasse</span><br>
                <span id="hub-val-total" style="font-size: 28px; font-weight: 800; color: #a6e3a1;">...</span>
            </div>

            <div style="background: linear-gradient(135deg, #89b4fa, #cba6f7); padding: 12px; border-radius: 10px; text-align: center; color: #11111b; box-shadow: 0 4px 15px rgba(137, 180, 250, 0.2);">
                <span style="font-size: 11px; font-weight: bold; text-transform: uppercase;">6x Parcelas de</span><br>
                <span id="hub-val-parcela" style="font-size: 22px; font-weight: 900;">...</span>
            </div>

            <button id="hub-btn-copiar" style="margin-top: 15px; width: 100%; background: #313244; color: #cdd6f4; border: 1px solid #45475a; border-radius: 8px; padding: 10px; font-weight: bold; cursor: pointer; transition: all 0.2s;">
                📋 Copiar Resumo
            </button>
        </div>
    `;

    document.body.appendChild(painel);
    adicionarEventosIniciais();
}

function adicionarEventosIniciais() {
    // Eventos para recalcular quando o usuário digita uma nova porcentagem
    document.getElementById('hub-taxa-ecom').addEventListener('input', atualizarCalculosEmTempoReal);
    document.getElementById('hub-taxa-pdv').addEventListener('input', atualizarCalculosEmTempoReal);

    // Evento de Minimizar
    const btnMin = document.getElementById('hub-btn-min');
    const conteudo = document.getElementById('hub-conteudo');
    btnMin.addEventListener('click', () => {
        if (conteudo.style.maxHeight === '0px') {
            conteudo.style.maxHeight = '500px';
            conteudo.style.padding = '20px';
            btnMin.innerText = '_';
        } else {
            conteudo.style.maxHeight = '0px';
            conteudo.style.padding = '0 20px'; // Esconde sem quebrar a borda
            btnMin.innerText = '□';
        }
    });

    // Evento de Copiar
    const btnCopiar = document.getElementById('hub-btn-copiar');
    btnCopiar.addEventListener('click', async () => {
        const texto = gerarTextoParaClipboard();
        try {
            await navigator.clipboard.writeText(texto);
            const textoOriginal = btnCopiar.innerHTML;
            btnCopiar.innerHTML = '✅ Copiado com Sucesso!';
            btnCopiar.style.background = '#a6e3a1';
            btnCopiar.style.color = '#11111b';
            setTimeout(() => {
                btnCopiar.innerHTML = textoOriginal;
                btnCopiar.style.background = '#313244';
                btnCopiar.style.color = '#cdd6f4';
            }, 2000);
        } catch (err) {
            btnCopiar.innerHTML = '❌ Erro ao copiar';
        }
    });
}

function atualizarCalculosEmTempoReal() {
    // Pega as taxas atuais dos inputs (divide por 100 para pegar a % de desconto)
    const taxaEcomInput = parseFloat(document.getElementById('hub-taxa-ecom').value) || 0;
    const taxaPdvInput = parseFloat(document.getElementById('hub-taxa-pdv').value) || 0;

    const multiplicadorEcom = (100 - taxaEcomInput) / 100; // Ex: 8 vira 0.92
    const multiplicadorPdv = (100 - taxaPdvInput) / 100;   // Ex: 10 vira 0.90

    // Cálculos
    const ecomLiq = valoresBase.ecom * multiplicadorEcom;
    const pdvLiq = valoresBase.pdv * multiplicadorPdv;
    const abateQv = valoresBase.qv * 20;
    const valorFinal = (ecomLiq + pdvLiq) - abateQv;
    const valorParcela = valorFinal / 6;

    // Formatador
    const f = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    // Atualiza a tela
    document.getElementById('hub-val-ecom').innerText = f(ecomLiq);
    document.getElementById('hub-val-pdv').innerText = f(pdvLiq);
    document.getElementById('hub-val-qv').innerText = `-${f(abateQv)}`;
    document.getElementById('hub-val-total').innerText = f(valorFinal);
    document.getElementById('hub-val-parcela').innerText = f(valorParcela);
    document.getElementById('hub-label-qv').innerText = `Abate (QV ${valoresBase.qv}x20):`;
}

function gerarTextoParaClipboard() {
    const f = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    const ecomTaxa = document.getElementById('hub-taxa-ecom').value;
    const pdvTaxa = document.getElementById('hub-taxa-pdv').value;

    const ecomLiq = valoresBase.ecom * ((100 - ecomTaxa) / 100);
    const pdvLiq = valoresBase.pdv * ((100 - pdvTaxa) / 100);
    const abateQv = valoresBase.qv * 20;
    const total = (ecomLiq + pdvLiq) - abateQv;
    
    return `*Resumo de Repasse ICD* 📊
---------------------------------
🛒 *E-com (-${ecomTaxa}%):* ${f(ecomLiq)}
🏪 *PDV (-${pdvTaxa}%):* ${f(pdvLiq)}
📘 *Assinaturas (QV ${valoresBase.qv}):* -${f(abateQv)}
---------------------------------
💰 *Líquido Apurado:* ${f(total)}
💳 *Parcelamento (6x):* ${f(total / 6)}
---------------------------------`;
}

// Inicia com delay para garantir que a tabela carregou
setTimeout(iniciarHubFinanceiro, 1500);