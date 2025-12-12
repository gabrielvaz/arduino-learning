---
title: "Projeto 2: Balada de Luzes (Sequencial)"
videoUrl: "wR3R4v8pUjo"
referenceUrl: "https://www.youtube.com/watch?v=wR3R4v8pUjo"
---

**Objetivo:** Vamos criar uma festa de luzes! Com vários LEDs piscando em ordem, podemos fazer efeitos legais como a luz do carro da "Super Máquina" ou uma pista de dança.

---

## 2. Lista de Peças
*   1x Placa Arduino UNO + Cabo
*   1x Protoboard
*   5x LEDs (Cores variadas: Vermelho, Amarelo, Verde)
*   5x Resistores 220 Ohms
*   6x Cabos Jumper Macho-Macho

---

## 3. Esquema de Ligação

1.  **GND Comum:** Conecte um fio do GND do Arduino na linha azul (-) da protoboard.
2.  **LEDs:** Coloque os 5 LEDs lado a lado na protoboard.
    *   Perna curta (-) de cada LED: Conecte na linha azul (GND) usando um resistor de 220 Ohms para cada um.
    *   Perna longa (+) de cada LED:
        *   LED 1 -> Pino **D2**
        *   LED 2 -> Pino **D3**
        *   LED 3 -> Pino **D4**
        *   LED 4 -> Pino **D5**
        *   LED 5 -> Pino **D6**

---

## 4. Código Completo

```cpp
/*
  Projeto 2: Balada de Luzes
  Efeito: Luzes correm de um lado para o outro
*/

// Vamos criar uma lista (array) com os pinos dos LEDs
int pinosLEDs[] = {2, 3, 4, 5, 6};
int quantidadeLEDs = 5;
int velocidade = 100; // Quanto menor, mais rápido!

void setup() {
  // Usamos um loop 'for' para configurar todos de uma vez
  for (int i = 0; i < quantidadeLEDs; i++) {
    pinMode(pinosLEDs[i], OUTPUT);
  }
}

void loop() {
  // Acende na ida (do 2 ao 6)
  for (int i = 0; i < quantidadeLEDs; i++) {
    digitalWrite(pinosLEDs[i], HIGH);
    delay(velocidade);
    digitalWrite(pinosLEDs[i], LOW);
  }

  // Acende na volta (do 6 ao 2)
  // Começamos do penúltimo para não repetir a ponta
  for (int i = quantidadeLEDs - 2; i > 0; i--) {
    digitalWrite(pinosLEDs[i], HIGH);
    delay(velocidade);
    digitalWrite(pinosLEDs[i], LOW);
  }
}
```

---

## 5. Testes
1.  Carregue o código.
2.  Veja se a luz "corre" da esquerda para a direita e volta.
3.  **Desafio:** Mude a variável `velocidade` para 50. Fica muito rápido? Mude para 500. Fica lento?

---

## 6. Depuração
*   **Um LED não acende:** Verifique se o resistor está bem encaixado ou se o LED está invertido.
*   **Sequência errada:** Confira se ligou os fios na ordem certa (2, 3, 4, 5, 6).

---

## 7. Extensões
*   **Impressão 3D:** Imprima uma "caixa de som" falsa ou um "disco voador" e coloque os LEDs dentro.
*   **Dull Mode:** Faça dois LEDs acenderem juntos indo para o centro e voltando.

## 8. Missão
*   Ajudar a escolher a ordem das cores.
*   Alterar o número da velocidade no código e ver o resultado.
