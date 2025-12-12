
---
title: "Projeto 4: Botão de Alarme (Buzzer)"
videoUrl: "t1-I8G_5C-k"
referenceUrl: "https://www.youtube.com/watch?v=t1-I8G_5C-k"
---

**Objetivo:** Vamos criar uma sirene! Quando apertamos o botão, ele faz barulho e luz, igual a um alarme de incêndio (mas divertido).

---

## 2. Lista de Peças
*   1x Arduino UNO
*   1x Botão Push-button
*   1x Buzzer Ativo (aquele que tem um selo em cima escrito 'Remove seal', ou o preto mais baixo)
*   1x LED Vermelho
*   1x Resistor 220 Ohms

---

## 3. Esquema de Ligação

**Botão:**
*   Um lado no **D2**.
*   Outro lado no **GND**.

**Buzzer:**
*   Perna longa (+) no pino **D11**.
*   Perna curta (-) no **GND**.

**LED:**
*   Perna longa (+) no pino **D10**.
*   Perna curta (-) no **GND** (via resistor 220).

---

## 4. Código Completo

```cpp
/*
  Projeto 4: Sistema de Alerta
*/

const int pinoBotao = 2;
const int pinoLED = 10;
const int pinoBuzzer = 11;

void setup() {
  pinMode(pinoLED, OUTPUT);
  pinMode(pinoBuzzer, OUTPUT);
  pinMode(pinoBotao, INPUT_PULLUP);
}

void loop() {
  // Se apertar o botão (LOW)
  if (digitalRead(pinoBotao) == LOW) {
    // Toca a sirene!
    
    // Tom agudo
    digitalWrite(pinoLED, HIGH);
    tone(pinoBuzzer, 1000); // 1000 Hz
    delay(200);
    
    // Tom grave
    digitalWrite(pinoLED, LOW);
    tone(pinoBuzzer, 500);  // 500 Hz
    delay(200);
    
  } else {
    // Silêncio
    noTone(pinoBuzzer);
    digitalWrite(pinoLED, LOW);
  }
}
```

---

## 5. Testes
1.  Aperte o botão.
2.  Deve ouvir um som "WEE-WOO-WEE-WOO".
3.  O LED deve piscar junto com o som.

---

## 6. Depuração
*   **Som contínuo baixo:** Talvez seja um buzzer passivo e não ativo, mas a função `tone()` resolve isso para ambos na maioria das vezes. Se for buzzer ativo, `digitalWrite(pinoBuzzer, HIGH)` faria um apito constante. O código acima usa `tone` que é mais versátil.
*   **Som muito fraco:** Retire o selo adesivo de cima do buzzer!

---

## 7. Extensões
*   **Impressão 3D:** Imprima uma caixa vermelha com furo para o botão.
*   **Modo Silencioso:** Adicione um segundo botão que só acende a luz mas não toca o som (Modo Espião).

## 8. Missão
*   Apertar o botão na hora da "emergência".
*   Tirar o adesivo do buzzer (satisfatório!).
