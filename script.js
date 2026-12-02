document.getElementById('formAcademia').addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const av1 = parseFloat(document.getElementById('av1').value);
    const av2 = parseFloat(document.getElementById('av2').value);
    const av3 = parseFloat(document.getElementById('av3').value);
    const frequencia = parseFloat(document.getElementById('frequencia').value);

    const media = (av1 + av2 + av3) / 3;
    const resultado = document.getElementById('resultado');

    // Regras:
    // 1. Frequência < 75% → REPROVADO direto
    // 2. Média >= 7 (e freq >= 75) → APROVADO
    // 3. Média entre 4 e 7 (e freq >= 75) → PROVA FINAL
    // 4. Média < 4 (e freq >= 75) → REPROVADO

    if (frequencia < 75) {
        // Frequência insuficiente reprova em qualquer caso
        resultado.className = 'resultado reprovado';
        resultado.innerHTML = `❌ ${nome} foi <strong>REPROVADO!</strong><br>Frequência insuficiente: ${frequencia}% (mínimo 75%)`;

    } else if (media >= 7) {
        resultado.className = 'resultado aprovado';
        resultado.innerHTML = `✅ ${nome} foi <strong>APROVADO!</strong><br>Média: ${media.toFixed(2)} | Frequência: ${frequencia}%`;

    } else if (media >= 4) {
        // Nota entre 4 e 7 e frequência OK
        resultado.className = 'resultado prova-final'; // crie essa classe no CSS
        resultado.innerHTML = `📝 ${nome} está em <strong>PROVA FINAL!</strong><br>Média: ${media.toFixed(2)} | Frequência: ${frequencia}%`;

    } else {
        // Média < 4 e frequência OK
        resultado.className = 'resultado reprovado';
        resultado.innerHTML = `❌ ${nome} foi <strong>REPROVADO!</strong><br>Média insuficiente: ${media.toFixed(2)}`;
    }
});