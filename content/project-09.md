
---
title: "Projeto 9: Cancela Automática (Servo)"
videoUrl: "sMwe1IodjIc"
referenceUrl: "https://www.youtube.com/watch?v=sMwe1IodjIc"
---

# Projeto 9: Cancela Automática

**Objetivo:** Começar a usar motores! O Servo Motor é um bracinho robótico que vai para a posição que a gente mandar. Vamos fazer uma cancela de estacionamento.

---

## 2. Lista de Peças
*   Arduino UNO
*   1x Micro Servo 9g (motorzinho azul)
*   1x Botão (para abrir a cancela)
*   1x Impressão 3D (Braço da cancela - opcional, dá pra usar um palito de sorvete colado na hélice branca do motor)

---

## 3. Esquema de Ligação

**Servo Motor:**
*   Fio Marrom/Preto -> **GND**
*   Fio Vermelho -> **5V**
*   Fio Laranja/Amarelo (Sinal) -> Pino **D9**

**Botão:**
*   Pino **D2** e **GND**.

---

## 4. Código Completo

```cpp
/*
  Projeto 9: Cancela Automática
  Biblioteca Servo já vem no Arduino IDE
*/

#include <Servo.h>

Servo cancella;  // Cria o objeto para controlar o servo
const int pinoBotao = 2;

// Posições
int fechado = 0;   // Cancela baixa
int aberto = 90;   // Cancela em pé

void setup() {
  cancella.attach(9); // Servo ligado no pino 9
  pinMode(pinoBotao, INPUT_PULLUP);
  
  // Começa fechada
  cancella.write(fechado);
}

void loop() {
  if (digitalRead(pinoBotao) == LOW) {
    // Abre a cancela
    cancella.write(aberto);
    delay(3000); // Espera o carro passar (3 segundos)
    
    // Fecha a cancela
    cancella.write(fechado);
  }
}
```

---

## 5. Testes
1.  Ligue tudo. O motor deve ir para a posição 0 (deitado) e fazer um barulhinho "trrr".
2.  Aperte o botão.
3.  Ele deve girar 90 graus (levantar), esperar e baixar.

---

## 6. Depuração
*   **Motor tremendo muito:** Tente alimentação externa se usar muitos servos, mas 1 servo 9g o Arduino aguenta.
*   **Não gira 90 graus exatos:** Os servos baratos as vezes precisam de ajuste (tente 10 a 100 graus em vez de 0 a 90).

---

## 7. Extensões
*   **Impressão 3D:** É OBRIGATÓRIO (quase) imprimir uma cancela bonita e amarelinha listrada!
*   **Sensor:** Troque o botão pelo sensor Ultrassônico (se comprar) ou Infravermelho de obstáculo para abrir sozinho quando o "Hot Wheels" chegar perto.

## 8. Missão
*   Colar o palito/cancela impressa na pecinha branca do motor.
*   Fazer um carrinho passar embaixo.
