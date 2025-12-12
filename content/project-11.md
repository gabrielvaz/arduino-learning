---
title: "Projeto 11: Radar Visual (Ultrassônico)"
videoUrl: "WZ9dhUvgMRs"
referenceUrl: "https://www.youtube.com/watch?v=WZ9dhUvgMRs"
---


**Objetivo:** Vamos criar um gráfico de barras que enche quanto mais perto chegamos ou quanto mais água tem no copo. Visualização de dados!

---

## 2. Lista de Peças
*   Arduino UNO
*   Sensor de Nível de Água (ou pode usar um Potenciômetro para simular)
*   5x LEDs (Verde, Verde, Amarelo, Amarelo, Vermelho)
*   Resistores e Jumpers

---

## 3. Esquema de Ligação

**Sensor (Analógico):**
*   Pino S (Sinal) -> **A0**
*   Pino (+) -> **5V**
*   Pino (-) -> **GND**

**Barra de LEDs:**
Ligue os 5 LEDs em sequência nos pinos **D2, D3, D4, D5, D6**.

---

## 4. Código Completo

```cpp
/*
  Projeto 11: Indicador de Nível
*/

const int pinoSensor = A0;
// Lista de pinos dos LEDs
int leds[] = {2, 3, 4, 5, 6};

void setup() {
  Serial.begin(9600);
  for (int i=0; i<5; i++) {
    pinMode(leds[i], OUTPUT);
  }
}

void loop() {
  int leitura = analogRead(pinoSensor); // Vai de 0 a ~700 (agua) ou 1023 (potenciometro)
  Serial.println(leitura);

  // Mapeia a leitura para número de LEDs (0 a 5)
  // Se usar sensor de agua, o maximo seco é 0 e molhado é ~600
  int nivel = map(leitura, 0, 600, 0, 5);
  
  // Garante que não passa de 5
  if (nivel > 5) nivel = 5;

  // Acende a quantidade certa de LEDs
  for (int i=0; i<5; i++) {
    if (i < nivel) {
      digitalWrite(leds[i], HIGH);
    } else {
      digitalWrite(leds[i], LOW);
    }
  }
  
  delay(100);
}
```

---

## 5. Testes
1.  Pegue um copo com um pouco de água.
2.  Mergulhe a pontinha do sensor. Acende 1 LED.
3.  Mergulhe mais fundo. Acendem 2, 3...
4.  Cuidado para não molhar a parte eletrônica de cima do sensor!

---

## 7. Extensões
*   **Impressão 3D:** Suporte para segurar o sensor na borda do copo.

## 8. Missão
*   A "cientista" mergulha o sensor e avisa o nível de "radiação" (água).
