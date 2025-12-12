---
title: "Projeto 3: Luz Noturna Automática"
videoUrl: "aCgQ-z7YIAo"
referenceUrl: "https://www.youtube.com/watch?v=aCgQ-z7YIAo"
---

**Objetivo:** Uma luz inteligente que sabe quando está escuro! Ela acende sozinha quando você apaga a luz do quarto, perfeita para espantar monstros.

---

## 2. Lista de Peças
*   1x Arduino UNO
*   1x Protoboard
*   1x LED RGB (ou um LED comum cor favorita)
*   1x Resistor 220 Ohms (para o LED)
*   1x LDR (Sensor de Luz - parece uma lentilha com uma cobrinha em cima)
*   1x Resistor 10k Ohms (Marrom-Preto-Laranja -> Para o LDR)
*   Jumpers

---

## 3. Esquema de Ligação

**O Sensor de Luz (LDR):**
O LDR precisa de um divisor de tensão.
1.  Uma perna do LDR no **5V**.
2.  A outra perna do LDR no pino **A0** (Analógico 0).
3.  NA MESMA linha da perna que foi para o A0, conecte o **Resistor 10k** indo para o **GND**.

**O LED:**
1.  Perna longa (+) no pino **D9**.
2.  Perna curta (-) no GND com resistor de 220 Ohms.

---

## 4. Código Completo

```cpp
/*
  Projeto 3: Luz Noturna Automática
*/

const int pinoSensor = A0;
const int pinoLED = 9;

int valorLuz = 0;
// Ajuste este limite! Teste com a luz acesa e apagada para achar o valor ideal.
int limiteEscuridao = 500; 

void setup() {
  pinMode(pinoLED, OUTPUT);
  Serial.begin(9600); // Para vermos os números na tela
}

void loop() {
  valorLuz = analogRead(pinoSensor);
  
  // Mostra o valor no computador (Serial Monitor)
  Serial.print("Luz atual: ");
  Serial.println(valorLuz);

  // Se a luz for MENOR que o limite, está escuro!
  if (valorLuz < limiteEscuridao) {
    digitalWrite(pinoLED, HIGH); // Acende
  } else {
    digitalWrite(pinoLED, LOW);  // Apaga
  }
  
  delay(500);
}
```

---

## 5. Testes
1.  Abra o **Serial Monitor** (Lupa no canto direito superior).
2.  Veja os números. Cubra o sensor com a mão. O número diminui?
3.  Se o número cair para baixo de 500, o LED deve acender.
4.  Se não acender, mude o `limiteEscuridao` no código para um valor próximo do que aparece quando você cobre o sensor.

---

## 6. Depuração
*   **Luz sempre acesa/apagada:** O resistor de 10k é essencial. Se usar um resistor pequeno (220) no LDR, não funciona bem.
*   **Leitura instável:** Verifique se as pernas do LDR estão firmes.

---

## 7. Extensões
*   **Impressão 3D:** Imprima um fantasminha (pac-man ghost) em PLA branco (vaso mode/oco) e coloque o LED dentro. O sensor fica "atrás" dele.
*   **Míssel de Fótons:** Use o LED RGB para mudar a cor suavemente (fade) quando estiver escuro.

## 8. Missão
*   Cobrir o sensor com a mão para testar.
*   Olhar os "números mágicos" na tela do computador.
