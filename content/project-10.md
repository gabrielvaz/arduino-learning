---
title: "Projeto 10: Cofre com Senha (Keypad)"
videoUrl: "F90xzaqw4vj"
referenceUrl: "https://www.youtube.com/watch?v=F90xzaqw4vj"
---

**Objetivo:** Usar um teclado de senhas (igual de filme) para abrir a tranca (Servo motor) do projeto anterior. Senha correta = Abre. Senha errada = Alarme.

---

## 2. Lista de Peças
*   Arduino UNO
*   1x Teclado Matricial 4x4 (Uma membrana com números)
*   1x Servo Motor
*   1x LED Vermelho (Erro)
*   1x LED Verde (Sucesso)

---

## 3. Esquema de Ligação

**Biblioteca:** Instale **"Keypad"** por Mark Stanley.

**Teclado (Tem 8 fios):**
Ligue em sequência nos pinos digitais, do **D9** (esquerda) até o **D2** (direita).
*   Fios 1,2,3,4 (Linhas) -> D9, D8, D7, D6
*   Fios 5,6,7,8 (Colunas) -> D5, D4, D3, D2

**Servo e LEDs:**
Como usamos muitos pinos pro teclado, usaremos os ANALÓGICOS como digitais para os LEDs!
*   Servo -> Pino **A0** (Como digital output) ou algum pino digital que sobrou (ex: D10, D11, D12, D13). Vamos usar **D12**.
*   LED Verde -> **D13**.
*   LED Vermelho -> **A0**.

---

## 4. Código Completo

```cpp
/*
  Projeto 10: Cofre com Senha 1234
  Requer biblioteca Keypad
*/
#include <Keypad.h>
#include <Servo.h>

const byte LINHAS = 4; 
const byte COLUNAS = 4; 

char teclas[LINHAS][COLUNAS] = {
  {'1','2','3','A'},
  {'4','5','6','B'},
  {'7','8','9','C'},
  {'*','0','#','D'}
};

byte pinosLinhas[LINHAS] = {9, 8, 7, 6}; 
byte pinosColunas[COLUNAS] = {5, 4, 3, 2}; 

Keypad teclado = Keypad(makeKeymap(teclas), pinosLinhas, pinosColunas, LINHAS, COLUNAS);
Servo tranca;

String senhaDigitada = "";
String senhaCorreta = "1234"; // Mude a senha aqui!

void setup() {
  Serial.begin(9600);
  tranca.attach(12);
  pinMode(13, OUTPUT); // Verde
  pinMode(A0, OUTPUT); // Vermelho
  
  tranca.write(0); // Trancado
}

void loop() {
  char tecla = teclado.getKey();
  
  if (tecla) {
    Serial.print("Digitou: ");
    Serial.println(tecla);
    
    // Se apertar *, apaga tudo (Reset)
    if (tecla == '*') {
      senhaDigitada = "";
      digitalWrite(A0, LOW);
      digitalWrite(13, LOW);
    }
    // Se apertar #, confere a senha
    else if (tecla == '#') {
      if (senhaDigitada == senhaCorreta) {
        Serial.println("ABERTO!");
        digitalWrite(13, HIGH); // Verde
        tranca.write(90); // Abre
        delay(5000);
        tranca.write(0);  // Fecha
        digitalWrite(13, LOW);
      } else {
        Serial.println("SENHA ERRADA!");
        digitalWrite(A0, HIGH); // Vermelho
        delay(1000);
        digitalWrite(A0, LOW);
      }
      senhaDigitada = ""; // Limpa para tentar de novo
    } 
    else {
      // Adiciona o número digitado na memória
      senhaDigitada += tecla;
    }
  }
}
```

---

## 5. Testes
1.  Digite `1`, `2`, `3`, `4`, `#`.
2.  O motor deve girar.
3.  Digite `9`, `9`, `9`, `#`.
4.  LED vermelho deve acender.

---

## 8. Missão (Segura)
*   Escolher a senha secreta da família.
*   Digitar os números no teclado de membrana (é gostoso apertar).
