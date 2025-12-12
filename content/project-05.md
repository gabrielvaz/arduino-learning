---
title: "Projeto 5: Mini Piano Eletrônico"
videoUrl: "7iQ_hYFCJA8"
referenceUrl: "https://www.youtube.com/watch?v=7iQ_hYFCJA8"
---

**Objetivo:** Transformar botões em teclas de piano. Cada botão faz um som diferente. Dó, Ré, Mi, Fá!

---

## 2. Lista de Peças
*   Arduino UNO
*   4x Botões Push-button
*   4x Capas coloridas para botões (se tiver)
*   1x Buzzer Passivo (importante ser o passivo para fazer notas diferentes melhor)
*   Jumpers

---

## 3. Esquema de Ligação

**Os 4 Botões:**
*   Todos eles tem um lado ligado no **GND**.
*   Os outros lados vão para:
    *   Botão 1 (Dó) -> Pino **D4**
    *   Botão 2 (Ré) -> Pino **D5**
    *   Botão 3 (Mi) -> Pino **D6**
    *   Botão 4 (Fá) -> Pino **D7**

**O Buzzer:**
*   Perna (+) no **D8**.
*   Perna (-) no **GND**.

---

## 4. Código Completo

```cpp
/*
  Projeto 5: Piano Simples
  Notas: C (Dó), D (Ré), E (Mi), F (Fá)
*/

// Frequências das notas musicais
#define NOTA_C 262
#define NOTA_D 294
#define NOTA_E 330
#define NOTA_F 349

const int pinoBuzzer = 8;
const int btn1 = 4;
const int btn2 = 5;
const int btn3 = 6;
const int btn4 = 7;

void setup() {
  pinMode(btn1, INPUT_PULLUP);
  pinMode(btn2, INPUT_PULLUP);
  pinMode(btn3, INPUT_PULLUP);
  pinMode(btn4, INPUT_PULLUP);
  pinMode(pinoBuzzer, OUTPUT);
}

void loop() {
  if (digitalRead(btn1) == LOW) {
    tone(pinoBuzzer, NOTA_C);
  } 
  else if (digitalRead(btn2) == LOW) {
    tone(pinoBuzzer, NOTA_D);
  }
  else if (digitalRead(btn3) == LOW) {
    tone(pinoBuzzer, NOTA_E);
  }
  else if (digitalRead(btn4) == LOW) {
    tone(pinoBuzzer, NOTA_F);
  }
  else {
    noTone(pinoBuzzer); // Silêncio se nada apertado
  }
}
```

---

## 5. Testes
1.  Aperte um botão por vez.
2.  Tente tocar "Dó, Ré, Mi, Fá, Fá, Fá" (Música dos bichinhos).

---

## 6. Depuração
*   **Som estranho:** Se o buzzer for *ativo*, ele tem dificuldade em fazer notas diferentes e pode fazer só "gralhas". O buzzer passivo é o que tem a placa verde embaixo geralmente.

---

## 7. Extensões
*   **Música Automática:** Adicione um 5º botão que toca "Parabéns pra você" sozinho quando apertado.
*   **Impressão 3D:** Imprima teclas de piano que ficam em cima dos botões (alavancas).

## 8. Missão
*   Colocar as capinhas coloridas nos botões.
*   Tentar inventar uma música.
