document.addEventListener('DOMContentLoaded', () => {

    // --- Definición de Funciones de Lógica ---

    // Ejercicio 1: Números Primos
    function encontrarPrimos(desde, hasta) {
        const primos = [];
        for (let i = desde; i <= hasta; i++) {
            let esPrimo = true;
            if (i <= 1) {
                esPrimo = false;
            } else {
                for (let j = 2; j * j <= i; j++) {
                    if (i % j === 0) {
                        esPrimo = false;
                        break;
                    }
                }
            }
            if (esPrimo) primos.push(i);
        }
        return primos;
    }

    // Ejercicio 2: Serie Fibonacci
    function generarFibonacci(limite) {
        if (limite < 0) return [];
        if (limite === 0) return [0];
        let serie = [0, 1];
        while (true) {
            let siguiente = serie[serie.length - 1] + serie[serie.length - 2];
            if (siguiente <= limite) {
                serie.push(siguiente);
            } else {
                break;
            }
        }
        return serie;
    }

    // Ejercicio 3: Cálculo de IMC
    function calcularIMC(pesoLibras, alturaMetros) {
        const pesoKg = pesoLibras * 0.453592;
        const imc = pesoKg / (alturaMetros * alturaMetros);
        let categoria = '';
        if (imc < 18.5) categoria = 'Bajo peso';
        else if (imc >= 18.5 && imc <= 24.9) categoria = 'Peso normal';
        else if (imc >= 25 && imc <= 29.9) categoria = 'Sobrepeso';
        else categoria = 'Obesidad';
        return { valor: imc.toFixed(2), categoria: categoria };
    }

    // Ejercicio 4: Palabra Palíndroma
    function esPalindromo(texto) {
        const textoNormalizado = texto.toLowerCase().replace(/[\W_]/g, '');
        if (textoNormalizado === '') return { es: false, texto: 'El texto no puede estar vacío.'};
        const textoInvertido = textoNormalizado.split('').reverse().join('');
        const resultado = textoNormalizado === textoInvertido;
        return {
            es: resultado,
            texto: resultado ? `✅ Sí, "${texto}" es un palíndromo.` : `❌ No, "${texto}" no es un palíndromo.`
        };
    }

    // --- Contenido de los Modales (Explicaciones y Códigos) ---

    const modalContent = {
        primos: {
            code: `function encontrarPrimos(desde, hasta) {
    const primos = [];
    // Recorre cada número en el rango
    for (let i = desde; i <= hasta; i++) {
        let esPrimo = true; // Asumimos que es primo
        
        if (i <= 1) { // 1 y los negativos no son primos
            esPrimo = false;
        } else {
            // Verificamos divisores hasta su raíz cuadrada
            for (let j = 2; j * j <= i; j++) {
                if (i % j === 0) {
                    esPrimo = false;
                    break; // Optimización clave
                }
            }
        }
        
        if (esPrimo) {
            primos.push(i);
        }
    }
    return primos;
}`,
            explanation: `<p><strong>Lógica Principal:</strong></p>
<ol>
    <li><strong>Recorrido del Rango:</strong> Se usa un bucle <code>for</code> para iterar sobre cada número.</li>
    <li><strong>Validación Inicial:</strong> Se establece una bandera <code>esPrimo</code> como <code>true</code>. Por definición, los números menores o iguales a 1 no son primos.</li>
    <li><strong>Comprobación de Divisores:</strong> La optimización clave es verificar solo hasta la <strong>raíz cuadrada de <code>i</code></strong>. Si un número tiene un divisor mayor que su raíz cuadrada, necesariamente tendrá otro menor.</li>
    <li><strong>Uso de <code>break</code>:</strong> Si se encuentra un solo divisor, el número ya no es primo. Usamos <code>break</code> para detener el bucle interno y ahorrar cómputo.</li>
</ol>`
        },
        fibonacci: {
            code: `function generarFibonacci(limite) {
    if (limite < 0) return [];
    if (limite === 0) return [0];

    // Iniciamos la serie con los dos primeros números
    let serie = [0, 1];
    
    // Mientras el siguiente número sea menor o igual al límite
    while (true) {
        let siguiente = serie[serie.length - 1] + serie[serie.length - 2];
        if (siguiente <= limite) {
            serie.push(siguiente);
        } else {
            break; // Detenemos el bucle
        }
    }
    return serie;
}`,
            explanation: `<p><strong>Lógica Iterativa (con Bucle):</strong></p>
<ol>
    <li><strong>Casos Base:</strong> Se manejan los casos donde el límite es negativo o 0.</li>
    <li><strong>Inicialización:</strong> La serie siempre comienza con 0 y 1. Creamos un array <code>serie</code> con estos valores.</li>
    <li><strong>Bucle <code>while</code>:</strong> Calculamos el siguiente número sumando los dos últimos de la serie. Si es menor o igual al límite, se añade. Si no, el bucle termina.</li>
    <li><strong>Eficiencia:</strong> Este método iterativo es generalmente más eficiente en memoria y rendimiento que la recursividad para este problema.</li>
</ol>`
        },
        imc: {
            code: `function calcularIMC(pesoLibras, alturaMetros) {
    // 1. Convertir libras a kilogramos (1 lb = 0.453592 kg)
    const pesoKg = pesoLibras * 0.453592;
    
    // 2. Calcular IMC con la fórmula: kg / (m * m)
    const imc = pesoKg / (alturaMetros * alturaMetros);
    
    // 3. Determinar la categoría según la OMS
    let categoria = '';
    if (imc < 18.5) {
        categoria = 'Bajo peso';
    } else if (imc >= 18.5 && imc <= 24.9) {
        categoria = 'Peso normal';
    } else if (imc >= 25 && imc <= 29.9) {
        categoria = 'Sobrepeso';
    } else {
        categoria = 'Obesidad';
    }
    
    // Devolvemos ambos valores formateados
    return {
        valor: imc.toFixed(2),
        categoria: categoria
    };
}`,
            explanation: `<p><strong>Fórmula y Pasos:</strong></p>
<ol>
    <li><strong>Conversión de Unidades:</strong> La fórmula estándar de IMC usa kilogramos. El primer paso es convertir el peso de libras a kg.</li>
    <li><strong>Fórmula del IMC:</strong> Se aplica la fórmula matemática: <code>IMC = peso (kg) / [altura (m)]²</code>.</li>
    <li><strong><code>parseFloat</code>:</strong> Es fundamental usar esta función para tratar los inputs como números decimales.</li>
    <li><strong>Clasificación:</strong> Se usa una cadena de <code>if-else if-else</code> para comparar el valor del IMC calculado con los rangos estándar.</li>
    <li><strong><code>.toFixed(2)</code>:</strong> Se usa para redondear el resultado a 2 decimales, haciéndolo más legible.</li>
</ol>`
        },
        palindromo: {
            code: `function esPalindromo(texto) {
    // 1. Normalizar: minúsculas y sin espacios/puntuación
    const textoNormalizado = texto.toLowerCase().replace(/[\W_]/g, '');

    if (textoNormalizado === '') return false;
    
    // 2. Invertir el texto normalizado
    const textoInvertido = textoNormalizado.split('').reverse().join('');
    
    // 3. Comparar el original normalizado con el invertido
    return textoNormalizado === textoInvertido;
}`,
            explanation: `<p><strong>Lógica de Comparación:</strong></p>
<ol>
    <li><strong>Normalización:</strong> Este es el paso clave para una comparación justa.
        <ul>
            <li><code>.toLowerCase()</code>: Convierte todo a minúsculas.</li>
            <li><code>.replace(/[\W_]/g, '')</code>: Usa una Expresión Regular para eliminar todos los caracteres que no sean letras o números.</li>
        </ul>
    </li>
    <li><strong>Inversión:</strong> Se usa un truco común en JS: se convierte el string a un array de caracteres (<code>split</code>), se invierte (<code>reverse</code>) y se vuelve a unir (<code>join</code>).</li>
    <li><strong>Comparación Final:</strong> Se compara si el string normalizado es estrictamente igual a su versión invertida.</li>
</ol>`
        }
    };
    
    // Rellenar dinámicamente el contenido de los modales
    document.querySelector('#primo-solucion code').textContent = modalContent.primos.code;
    document.querySelector('#primo-expl').innerHTML = modalContent.primos.explanation;

    document.querySelector('#fibo-solucion code').textContent = modalContent.fibonacci.code;
    document.querySelector('#fibo-expl').innerHTML = modalContent.fibonacci.explanation;

    document.querySelector('#imc-solucion code').textContent = modalContent.imc.code;
    document.querySelector('#imc-expl').innerHTML = modalContent.imc.explanation;

    document.querySelector('#pal-solucion code').textContent = modalContent.palindromo.code;
    document.querySelector('#pal-expl').innerHTML = modalContent.palindromo.explanation;

    // --- MANEJADORES DE EVENTOS PARA LA EJECUCIÓN ---

    document.getElementById('runPrimo').addEventListener('click', () => {
        const desde = parseInt(document.getElementById('primoDesde').value);
        const hasta = parseInt(document.getElementById('primoHasta').value);
        const resultadoDiv = document.getElementById('primoResultado');
        if (isNaN(desde) || isNaN(hasta) || desde > hasta) {
            resultadoDiv.textContent = 'Error: Ingresa un rango numérico válido y asegúrate que "desde" sea menor o igual a "hasta".';
            return;
        }
        const primos = encontrarPrimos(desde, hasta);
        resultadoDiv.textContent = primos.length > 0 ? `Primos encontrados:\n${primos.join(', ')}` : 'No se encontraron números primos en ese rango.';
    });

    document.getElementById('runFibo').addEventListener('click', () => {
        const limite = parseInt(document.getElementById('fiboLimite').value);
        const resultadoDiv = document.getElementById('fiboResultado');
        if (isNaN(limite)) {
            resultadoDiv.textContent = 'Error: Ingresa un número válido como límite.';
            return;
        }
        const serie = generarFibonacci(limite);
        resultadoDiv.textContent = `Serie Fibonacci hasta ${limite}:\n${serie.join(', ')}`;
    });

    document.getElementById('runImc').addEventListener('click', () => {
        const peso = parseFloat(document.getElementById('imcPeso').value);
        const altura = parseFloat(document.getElementById('imcAltura').value);
        const resultadoDiv = document.getElementById('imcResultado');
        if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
            resultadoDiv.textContent = 'Error: Ingresa valores numéricos válidos y positivos para peso y altura.';
            return;
        }
        const resultado = calcularIMC(peso, altura);
        resultadoDiv.textContent = `Tu IMC es: ${resultado.valor}\nClasificación: ${resultado.categoria}`;
    });

    document.getElementById('runPal').addEventListener('click', () => {
        const texto = document.getElementById('palTexto').value;
        const resultadoDiv = document.getElementById('palResultado');
        if (!texto) {
            resultadoDiv.textContent = "Error: Por favor, ingresa una palabra o frase.";
            return;
        }
        const resultado = esPalindromo(texto);
        resultadoDiv.textContent = resultado.texto;
    });
});