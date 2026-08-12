document.getElementById('formularioRapiTec').addEventListener('submit', function(evento) {
    evento.preventDefault();

    let nombre = document.getElementById('nombre').value.trim();
    let telefono = document.getElementById('telefono').value.trim();
    let artefacto = document.getElementById('servicio-tipo').value;

    let telefonoLimpio = telefono.replace(/[^0-9]/g, "");

    if (telefonoLimpio.length < 7) {
        alert('❌ Por favor, ingresa un número de teléfono válido para que RapiTec te contacte.');
        return;
    }

    alert('⚡ ¡Muchas gracias, ' + nombre + '! Tu solicitud de revisión para tu ' + artefacto + ' ha sido recibida correctamente. Un técnico de RapiTec se comunicará contigo muy pronto al número ' + telefonoLimpio + '.');
    document.getElementById('formularioRapiTec').reset();
});