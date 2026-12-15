# Definición del Proyecto y Modelo de Negocio

## Ficha del Producto

* **Nombre de plataforma:** Pasto Pueblo
* **Sector / Rubro:** Deportes / Alquiler de canchas
* **Propuesta de valor:** Una plataforma que centraliza la reserva de canchas de fútbol en tiempo real, permitiendo a los jugadores consultar disponibilidad y realizar las señas de forma segura.

### Cliente Ideal

* **Edad aproximada y hábitos:** Personas entre 18 y 50 años que organizan partidos con sus amigos, compañeros de trabajo o facultad.
* **Necesidad principal:** Evitar la pérdida de tiempo llamando o esperando respuesta para ver si hay cancha libre.

### Catálogo Inicial de Servicios

| Servicio | Duración | Precio Base |
| :--- | :---: | :---: |
| Cancha de 5 | 60 minutos | $55.000 |
| Cancha de 7 | 60 minutos | $80.000 |
| Cancha de 9 | 60 minutos | $100.000 |

---

## Diccionario de Datos y Variables del Sistema

| Nombre de la variable | Tipo de dato | Valor de ejemplo | Descripción y función en el sistema |
| :--- | :---: | :---: | :--- |
| `nombreCliente` | `String` | `"Lucas Morando"` | Nombre y apellido ingresado por el jugador |
| `telefonoCliente` | `String` | `"+5491122334455"` | Número de contacto para enviar comprobantes y recordatorios |
| `servicioSeleccionado` | `String` | `"Cancha de 5 Techada"` | Tipo de servicio elegido del catálogo por el usuario |
| `precioBase` | `Number` | `45000` | Valor monetario base del turno por hora |
| `duracionMin` | `Number` | `60` | Tiempo de juego reservado |
| `fechaTurno` | `Date` | `"2026-12-02"` | Día exacto de la reserva |
| `horaTurno` | `String` | `"19:00"` | Horario exacto de la reserva |
| `turnoConfirmado` | `Boolean` | `true` | Estado final de la reserva |
| `numeroCancha` | `Number` | `2` | Identificador físico de la cancha asignada |
| `montoSena` | `Number` | `10000` | Importe que se debe abonar por adelantado para reservar la cancha |
| `horarioNocturno` | `Boolean` | `false` | Indica si el turno necesita iluminación artificial para aplicar un recargo |
| `precioFinal` | `Number` | `66000` | Importe final que se debe abonar por el servicio |

---

## Diagrama de Flujo del Proceso

![Diagrama de flujo del proceso](./diagrama-flujo.jpg)

---

## Pseudocódigo

```text
Algoritmo GestionReservaTurno
    Definir nombreCliente, servicioSeleccionado, fechaTurno, horaTurno Como Texto
    Definir precioBase, recargoNocturno, precioFinal Como Numero
    Definir canchaDisponible, horarioNocturno, turnoConfirmado Como Booleano

    canchaDisponible <- Verdadero // Disponibilidad de ejemplo para la agenda
    horarioNocturno <- Falso
    turnoConfirmado <- Falso
    recargoNocturno <- 10000 // Valor de ejemplo para iluminación artificial

    Escribir "=== PLATAFORMA DE RESERVA DE TURNOS - PASTO PUEBLO ==="
    Escribir "Ingrese su nombre y apellido:"
    Leer nombreCliente
    Escribir "Ingrese el servicio deseado (Cancha de 5, Cancha de 7, Cancha de 9):"
    Leer servicioSeleccionado
    Escribir "Ingrese la fecha deseada (YYYY-MM-DD):"
    Leer fechaTurno
    Escribir "Ingrese la hora deseada (HH:MM):"
    Leer horaTurno

    // 3. Validación de Disponibilidad en Agenda
    Si canchaDisponible == Verdadero Entonces
        Escribir "¡Cancha disponible!"

        // Asignación de precioBase de acuerdo al servicio seleccionado
        Segun servicioSeleccionado Hacer
            "Cancha de 5":
                precioBase <- 55000
            "Cancha de 7":
                precioBase <- 80000
            "Cancha de 9":
                precioBase <- 100000
            De Otro Modo:
                precioBase <- 55000
        FinSegun

        Si horarioNocturno == Verdadero Entonces
            precioFinal <- precioBase + recargoNocturno
            Escribir "¡Se ha aplicado un recargo por iluminación artificial!"
        Sino
            precioFinal <- precioBase
        FinSi

        turnoConfirmado <- Verdadero

        // 5. Confirmación y Registro de Salida
        Escribir "=========================================="
        Escribir "¡RESERVA CONFIRMADA CON ÉXITO!"
        Escribir "Cliente: ", nombreCliente
        Escribir "Servicio: ", servicioSeleccionado
        Escribir "Fecha y Hora: ", fechaTurno, " a las ", horaTurno, " hs."
        Escribir "Monto Final a Pagar: $", precioFinal
        Escribir "=========================================="
    Sino
        // Rechazo por falta de cancha disponible
        Escribir "=========================================="
        Escribir "Cancha no disponible en ese horario"
        Escribir "=========================================="
    FinSi
FinAlgoritmo