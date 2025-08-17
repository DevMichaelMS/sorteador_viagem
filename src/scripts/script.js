document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('sorteio-form').addEventListener('submit', function (evento) {
        evento.preventDefault();

        let lista = document.getElementById('lista-lugares').value;
        
        let lugares = lista.split(',').map(lugar => lugar.trim()).filter(lugar => lugar);

        if (lugares.length === 0) {
            document.getElementById('lugar-sorteado').innerText = 'Nenhum lugar informado.';
            document.querySelector('.resultado').style.display = 'block';
            return;
        }
        
        let indice = Math.floor(Math.random() * lugares.length);
        let lugarSorteado = lugares[indice];

        document.getElementById('lugar-sorteado').innerText = lugarSorteado;
        document.querySelector('.resultado').style.display = 'block';
    });
});