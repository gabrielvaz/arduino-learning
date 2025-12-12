---
title: "Projeto 12: Base de Robô (Chassi)"
videoUrl: "41iTCFVH6ev"
referenceUrl: "https://www.youtube.com/watch?v=41iTCFVH6ev"
---

**Objetivo:** O projeto final! Vamos montar o chassi do carro robô e fazer as rodas girarem. É o nascimento do nosso amigo robô.

---

## 2. Lista de Peças
*   Arduino UNO
*   Kit Chassi 2WD (Acrílico, 2 Rodas Amarelas, 2 Motores Amarelos)
*   Suporte de Baterias (Pilhas AA)
*   Driver Motor (Se não tiver driver Ponte H tipo L298N ou Shield no kit, usaremos o **Módulo Relé** ou **Transistor** apenas para Ligar/Desligar os motores juntos, ou o **ULN2003** se for adaptável, mas idealmente precisamos de uma Ponte H. *Assumindo controle simples On/Off com Relé para este teste inicial se faltar peça específica, ou ligação direta rápida só para teste de giro com bateria).*
*   **Atenção:** Motores puxam muita energia. Não ligue direto no 5V do Arduino se estiver com peso. Use o suporte de pilhas!

---

## 3. Esquema de Ligação (Teste de Bancada)
Vamos fazer um teste simples de "coração": Fazer as rodas girarem sob comando.

**Driver (L298N Mini ou Similar - Típico de kits):**
*   Motor A -> Roda Esquerda
*   Motor B -> Roda Direita
*   IN1, IN2, IN3, IN4 -> Pinos **D5, D6, D9, D10** do Arduino.
*   VCC Driver -> Positivo das Pilhas.
*   GND Driver -> Negativo das Pilhas **E** GND do Arduino (TEM QUE JUNTAR OS GNDs).

---

## 4. Código Completo

```cpp
/*
  Projeto 12: Teste de Motores
  Anda para frente, para, gira.
*/

// Pinos (Exemplo para Ponte H L298N)
const int motorEsqA = 5;
const int motorEsqB = 6;
const int motorDirA = 9;
const int motorDirB = 10;

void setup() {
  pinMode(motorEsqA, OUTPUT);
  pinMode(motorEsqB, OUTPUT);
  pinMode(motorDirA, OUTPUT);
  pinMode(motorDirB, OUTPUT);
}

void andarFrente() {
  digitalWrite(motorEsqA, HIGH);
  digitalWrite(motorEsqB, LOW);
  digitalWrite(motorDirA, HIGH);
  digitalWrite(motorDirB, LOW);
}

void parar() {
  digitalWrite(motorEsqA, LOW);
  digitalWrite(motorEsqB, LOW);
  digitalWrite(motorDirA, LOW);
  digitalWrite(motorDirB, LOW);
}

void loop() {
  andarFrente();
  delay(2000); // Anda 2 segundos
  
  parar();
  delay(1000); // Descansa 1 segundo
}
```

---

## 5. Testes
1.  Levante o robô (coloque sobre uma caixa) para as rodas não encostarem no chão.
2.  Ligue as pilhas.
3.  As rodas devem girar para frente. Se uma girar para trás, inverta os fios daquele motor.

---

## 8. Missão (Construção)
*   A parte mais legal: Parafusar o chassi!
*   Prender os motores com os parafusos longos.
*   Encaixar as rodas (fazer o "clack").
*   Colar o Arduino em cima com fita dupla face (ou imprimir suporte 3D).
