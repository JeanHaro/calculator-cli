# Calculadora CLI 

Calculadora interactiva en terminal con separación de lógica y presentación.  
Proyecto de práctica de **funciones tipadas, rest params y union types**.

---

## Estructura del proyecto

```
proyecto4/
├── calculator.ts      ← Lógica pura de operaciones matemáticas
└── calculator-cli.ts  ← CLI interactivo con readline
```

---

## Cómo ejecutar

Desde la raíz de `04-practica-claude`:

```bash
npx ts-node proyectos/proyecto4/calculator-cli.ts
```

---

## Conceptos TypeScript practicados

| Concepto | Dónde se usa |
|---|---|
| `type` para funciones | `operationsType = (...numbers: number[]) => number` |
| Rest params (`...numbers`) | `add`, `subtract`, `multiply` aceptan N números |
| `number \| null` | `divide` retorna `null` si el divisor es 0 |
| `reduce` | Implementación de suma, resta y multiplicación |
| `switch` tipado | `calculate()` despacha la operación correcta |
| `async/await` + readline | Flujo del CLI |

---

## Opciones del menú

```
[1] Sumar        → acepta N números separados por coma (ej: 1, 2, 3, 4)
[2] Restar       → acepta N números separados por coma
[3] Multiplicar  → acepta N números separados por coma
[4] Dividir      → pide divisor y dividendo por separado
[5] Salir
```

---

## Notas técnicas

- **Separación de responsabilidades** — `calculator.ts` es lógica pura sin readline, `calculator-cli.ts` es solo presentación
- **División segura** — retorna `null` si el divisor es `0`, nunca lanza excepción
- **N operandos** — suma, resta y multiplicación funcionan con cualquier cantidad de números gracias a rest params
- `calculate()` actúa como función dispatching — recibe el nombre de la operación como string y llama a la función correcta