
//1. importar o código para fazer o teste
const calculadora = require ('./calculadora')

//describe é usado para agrupar testes relacionados 
describe('Testes para Calculadora', () => {

    //test ou it define um caso especifico de teste
    test('deve somar dois números corretamente', () => {
        const num1 = 5;
        const num2 = 3;
        const resultadoEsperado = 8;

        const resultado = calculadora.somar(num1, num2);

        expect(resultado).toBe(resultadoEsperado);
    });

    test('deve subtrair dois números corretamente', () => {
        const num1 = 10;
        const num2 = 4;
        const resultadoEsperado = 6;

        const resultado = calculadora.subtrair(num1, num2);

        expect(resultado).toBe(resultadoEsperado);
    });
})