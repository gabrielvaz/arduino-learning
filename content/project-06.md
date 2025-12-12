---
title: "Projeto 6: Termômetro de Humor"
videoUrl: "bqmrOuwPlio"
referenceUrl: "https://www.youtube.com/watch?v=bqmrOuwPlio"
---

**Objetivo:** Vamos medir a temperatura do ar! Se estiver agradável, fica verde. Se você soprar ar quente (bafo de dragão!), fica vermelho.

---

## 2. Lista de Peças
*   Arduino UNO
*   1x Sensor DHT11 (Azulzinho furadinho)
*   1x LED RGB (aquele com 4 pernas)
*   3x Resistores 220 Ohms
*   1x Resistor 10k (só se o DHT for o de 4 pernas solto; se for módulo em plaquinha, não precisa)

---

## 3. Esquema de Ligação

**Biblioteca Necessária:** 
No Arduino IDE, vá em *Sketch > Include Library > Manage Libraries*. Procure por **"DHT sensor library"** (da Adafruit) e instale. Ele vai pedir para instalar a "Adafruit Unified Sensor", diga **Yes**.

**Sensor DHT11 (Olhando de frente, furinhos pra você):**
1.  Pino 1 (Esquenda) -> **5V**
2.  Pino 2 (Dados) -> Pino **D2** (E ligue um resistor de 10k entre o pino 2 e o 5V se for o componente solto)
3.  Pino 3 -> Nada
4.  Pino 4 (Direita) -> **GND**

*Se for módulo (plaquinha): VCC->5V, GND->GND, DAT->D2.*

**LED RGB (Cátodo Comum - o mais comum):**
*   Perna mais longa (GND) -> **GND**
*   Perna Vermelha -> Pino **D9** (com resistor 220)
*   Perna Verde -> Pino **D10** (com resistor 220)
*   Perna Azul -> Pino **D11** (com resistor 220)

---

## 4. Código Completo

```cpp
/*
  Projeto 6: Termômetro Visual
  Requer biblioteca: DHT Sensor Library
*/

#include "DHT.h"

#define DHTPIN 2
#define DHTTYPE DHT11

DHT dht(DHTPIN, DHTTYPE);

const int pinoR = 9;
const int pinoG = 10;
const int pinoB = 11;

void setup() {
  Serial.begin(9600);
  dht.begin();
  
  pinMode(pinoR, OUTPUT);
  pinMode(pinoG, OUTPUT);
  pinMode(pinoB, OUTPUT);
}

void mudaCor(int r, int g, int b) {
  analogWrite(pinoR, r);
  analogWrite(pinoG, g);
  analogWrite(pinoB, b);
}

void loop() {
  // Lê a temperatura
  float t = dht.readTemperature();
  
  if (isnan(t)) {
    Serial.println("Erro ao ler DHT!");
    return;
  }

  Serial.print("Temp: ");
  Serial.print(t);
  Serial.println(" *C");

  // Lógica das Cores
  if (t < 24) {
    // Frio/Agradável -> Azul
    mudaCor(0, 0, 255);
  } else if (t >= 24 && t < 28) {
    // Morno -> Verde
    mudaCor(0, 255, 0);
  } else {
    // Quente -> Vermelho
    mudaCor(255, 0, 0);
  }
  
  delay(2000);
}
```

---

## 5. Testes
1.  Veja a temperatura no Serial Monitor.
2.  Assopre ar quente (bafo) perto do sensor. A temperatura deve subir e o LED ficar vermelho.

---

## 6. Depuração
*   **Erro "NaN":** Sensor mal conectado.
*   **LED cor errada:** Se o seu LED for "Anodo Comum" (raro em kits, mas acontece), a lógica é invertida (HIGH apaga, LOW acende) e a perna longa vai no 5V. Teste primeiro.

---

## 7. Extensões
*   **Impressão 3D:** Suporte para o sensor ficar em pé na mesa.

## 8. Missão
*   Tentar fazer o LED ficar vermelho só soprando ("Poder do Dragão").
