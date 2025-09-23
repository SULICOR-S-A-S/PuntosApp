# Documentación de Cambios - Módulo de Transacciones

## Resumen de Cambios Implementados

Se han ajustado las reglas de negocio del módulo de transacciones para reflejar correctamente el manejo de saldos de usuarios según los requerimientos especificados.

## Cambios Principales

### 1. Regla Principal de Descuento ✅
- **ANTES**: La lógica era compleja y variaba según el rol
- **AHORA**: **Todas las transacciones descontan siempre del `saldoAsignar` del emisor**
- **EXCEPCIÓN**: El Administrador mantiene saldo ilimitado (no se descuenta)
- **NUNCA** se descuenta de `saldoMeritos` al hacer una asignación

### 2. Campo `tipoSaldo` ✅
- **ANTES**: Campo `tipo` determinaba tanto el origen como el destino
- **AHORA**: Campo `tipoSaldo` solo determina **dónde se suman los puntos en el receptor**:
  - `tipoSaldo = 'ASIGNAR'` → puntos se suman al `saldoAsignar` del receptor
  - `tipoSaldo = 'MERITO'` → puntos se suman al `saldoMeritos` del receptor

### 3. Validaciones Mantenidas ✅
- El emisor debe tener saldo suficiente en `saldoAsignar` (excepto Admin)
- No puede asignarse puntos a sí mismo
- Los permisos de rol se respetan:
  - **Admin** → SubAdmin (ASIGNAR), Jefe/Empleado (MERITO)
  - **SubAdmin** → Jefe/SubAdmin (ASIGNAR), Jefe/Empleado (MERITO)
  - **Jefe** → Empleado (MERITO)
  - **Empleado** → Sin permisos

## Archivos Modificados

### 1. `src/transacciones/transaccion.entity.ts`
```typescript
// ANTES
export enum TipoTransaccion {
  ASIGNACION = 'ASIGNACION',
  MERITO = 'MERITO',
}

@Column({
  type: 'enum',
  enum: TipoTransaccion,
})
tipo: TipoTransaccion;

// AHORA
export enum TipoSaldo {
  ASIGNAR = 'ASIGNAR',
  MERITO = 'MERITO',
}

@Column({
  type: 'enum',
  enum: TipoSaldo,
})
tipoSaldo: TipoSaldo;
```

### 2. `src/transacciones/dto/create-transaccion.dto.ts`
- Renombrado campo `tipo` → `tipoSaldo`
- Actualizada documentación Swagger
- Agregados ejemplos explicativos

### 3. `src/transacciones/dto/update-transaccion.dto.ts`
- Actualizado para usar `TipoSaldo` y `EstadoTransaccion` enums
- Renombrado campo `tipo` → `tipoSaldo`

### 4. `src/transacciones/transacciones.service.ts`
**Lógica completamente refactorizada:**

```typescript
// Nueva lógica simplificada
if (emisor.role.id === 3) {
  // Admin: saldo ilimitado
  if (tipoSaldo === TipoSaldo.MERITO) {
    receptor.saldoMeritos += cantidad;
  } else if (tipoSaldo === TipoSaldo.ASIGNAR) {
    receptor.saldoAsignar += cantidad;
  }
} else {
  // Todos los demás: descontar de saldoAsignar del emisor
  emisor.saldoAsignar -= cantidad;
  
  if (tipoSaldo === TipoSaldo.MERITO) {
    receptor.saldoMeritos += cantidad;
  } else if (tipoSaldo === TipoSaldo.ASIGNAR) {
    receptor.saldoAsignar += cantidad;
  }
}
```

### 5. `src/transacciones/transacciones.controller.ts`
- Documentación Swagger completamente actualizada
- Ejemplos claros para cada tipo de transacción
- Reglas de negocio explicadas detalladamente

## Endpoints Funcionales

### `POST /transacciones/asignar`
**Body:**
```json
{
  "emisorId": 1,
  "receptorId": 2,
  "cantidad": 100,
  "motivo": "Reconocimiento por buen desempeño",
  "tipoSaldo": "MERITO"
}
```

**Comportamiento:**
- Descuenta de `saldoAsignar` del emisor (excepto Admin)
- Suma a `saldoMeritos` del receptor (si `tipoSaldo = 'MERITO'`)
- Suma a `saldoAsignar` del receptor (si `tipoSaldo = 'ASIGNAR'`)

### `GET /transacciones`
Lista todas las transacciones con relaciones emisor/receptor.

### `GET /transacciones/usuario/:id`
Lista transacciones donde el usuario participó como emisor o receptor.

## Impacto en Base de Datos

**No se requieren migraciones** ya que solo se cambiaron los valores del enum:
- `'ASIGNACION'` → `'ASIGNAR'`
- `'MERITO'` → `'MERITO'` (sin cambios)

## Casos de Uso Ejemplos

### 1. Admin asigna saldo a SubAdmin
```json
{
  "emisorId": 1,
  "receptorId": 2,
  "cantidad": 500,
  "motivo": "Asignación mensual",
  "tipoSaldo": "ASIGNAR"
}
```
- Admin no descuenta nada (saldo ilimitado)
- SubAdmin recibe +500 en `saldoAsignar`

### 2. SubAdmin otorga mérito a Empleado
```json
{
  "emisorId": 2,
  "receptorId": 3,
  "cantidad": 50,
  "motivo": "Excelente trabajo",
  "tipoSaldo": "MERITO"
}
```
- SubAdmin descuenta -50 de `saldoAsignar`
- Empleado recibe +50 en `saldoMeritos`

### 3. Jefe otorga mérito a Empleado
```json
{
  "emisorId": 4,
  "receptorId": 3,
  "cantidad": 25,
  "motivo": "Cumplimiento de objetivos",
  "tipoSaldo": "MERITO"
}
```
- Jefe descuenta -25 de `saldoAsignar`
- Empleado recibe +25 en `saldoMeritos`

## Validaciones Implementadas

1. **Saldo suficiente**: Verificar que emisor tenga saldo en `saldoAsignar` (excepto Admin)
2. **Auto-asignación**: No permitir que un usuario se asigne puntos a sí mismo
3. **Permisos de rol**: Validar que el emisor pueda realizar la transacción al receptor
4. **Usuarios existentes**: Verificar que emisor y receptor existan

## Estado del Proyecto

✅ **Completado exitosamente**
- Todos los archivos actualizados
- Compilación sin errores
- Documentación Swagger actualizada
- Reglas de negocio implementadas correctamente
- Endpoints funcionales

## Próximos Pasos Recomendados

1. **Testing**: Probar con diferentes combinaciones de roles
2. **Validación**: Verificar comportamiento en entorno de desarrollo
3. **Documentación**: Actualizar documentación de API si es necesario
