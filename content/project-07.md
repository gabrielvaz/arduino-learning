---
title: "Projeto 7: Alarme de Vibração (Sísmico)"
videoUrl: "vG-1_tX1rX4"
referenceUrl: "https://www.youtube.com/watch?v=vG-1_tX1rX4"
---


**Objetivo:** Proteger seus tesouros! Se alguém mexer na sua caixa ou abrir a gaveta, o sensor de vibração dedura e o alarme toca.

---

## 2. Lista de Peças
*   Arduino UNO
*   1x Sensor de Vibração/Inclinação (SW-200D - parece um cilindro preto ou dourado com bolinhas dentro)
*   1x Buzzer
*   1x LED
*   Jumpers

---

## 3. Esquema de Ligação

**Sensor SW-200D:**
*   Uma perna no **GND**.
*   Outra perna no Pino **D3**.
*   *Nota:* Ele funciona como um botão que "fecha" quando chacoalha.

**Alarme (Buzzer + LED):**
*   Buzzer (+) no **D11**.
*   LED (+) no **D10** (com resistor).
*   GNDs no **GND**.

---

## 4. Código Completo

```cpp
/*
  Projeto 7: Detector de Movimento
*/

const int pinoSensor = 3;
const int pinoBuzzer = 11;
const int pinoLED = 10;

void setup() {
  pinMode(pinoSensor, INPUT_PULLUP); // Usa resistor interno
  pinMode(pinoBuzzer, OUTPUT);
  pinMode(pinoLED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  // Se detectar vibração
  if (digitalRead(pinoSensor) == LOW) {
    Serial.println("MOVIMENTO DETECTADO!");
    
    // Dispara alarme por 1 segundo
    digitalWrite(pinoLED, HIGH);
    tone(pinoBuzzer, 2000);
    delay(100);
    tone(pinoBuzzer, 1500);
    delay(100);
    tone(pinoBuzzer, 2000);
    delay(100);
    digitalWrite(pinoLED, LOW);
    noTone(pinoBuzzer);
  }
}
```

---

## 5. Testes
1.  Deixe o sensor paradinho na mesa. Silêncio.
2.  Dê um "peteleco" na mesa ou balance o sensor.
3.  O alarme deve disparar na hora!

---

## 6. Depuração
*   **Muito sensível:** Tente posicionar o sensor deitado ou em pé para mudar a sensibilidade a gravidade.

---

## 7. Extensões
*   **Caixa Mágica:** Prenda tudo dentro da caixa organizadora com fita crepe. Dê a caixa para a criança "segurar sem balançar". É um jogo de estátua!

## 8. Missão
*   Colar o sensor na tampa de uma caixa com fita.
*   Testar tentar abrir beeem devagarinho.
