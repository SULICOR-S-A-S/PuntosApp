# TODO: Ajustes al Módulo de Transacciones

## Cambios Requeridos

### Phase 1: Update Entity and DTO
- [x] **src/transacciones/transaccion.entity.ts**
  - [x] Rename `tipo` field to `tipoSaldo` 
  - [x] Update enum values to `'ASIGNAR' | 'MERITO'`
  - [x] Update Swagger documentation

- [x] **src/transacciones/dto/create-transaccion.dto.ts**
  - [x] Rename `tipo` field to `tipoSaldo`
  - [x] Update validation and Swagger documentation
  - [x] Update examples to reflect new business rules

### Phase 2: Refactor Service Logic
- [x] **src/transacciones/transacciones.service.ts**
  - [x] Update logic so `tipoSaldo` only determines where points are added to receiver:
    - `tipoSaldo = 'ASIGNAR'` → add to receiver's `saldoAsignar`
    - `tipoSaldo = 'MERITO'` → add to receiver's `saldoMeritos`
  - [x] Ensure all roles (except Admin) discount from sender's `saldoAsignar`
  - [x] Keep Admin's unlimited points logic
  - [x] Maintain existing role permission validations
  - [x] Update validation method to use new `tipoSaldo` field

### Phase 3: Update Controller and Swagger
- [x] **src/transacciones/transacciones.controller.ts**
  - [x] Update Swagger documentation to clarify new business rules
  - [x] Update examples to show new `tipoSaldo` usage
  - [x] Clarify that discount always comes from sender's `saldoAsignar` (except Admin)

### Phase 4: Update Update DTO
- [x] **src/transacciones/dto/update-transaccion.dto.ts**
  - [x] Update field name from `tipo` to `tipoSaldo` if present

## Business Rules Summary ✅
- **Descuento**: Siempre desde `saldoAsignar` del emisor (excepto Admin que tiene saldo ilimitado)
- **tipoSaldo**: Solo determina dónde se suman los puntos en el receptor
  - `'ASIGNAR'` → suma a `saldoAsignar` del receptor
  - `'MERITO'` → suma a `saldoMeritos` del receptor
- **Validaciones**: Mantener permisos de rol existentes

## Cambios Completados ✅

### ✅ Entidad y DTOs actualizados
- Renombrado `tipo` → `tipoSaldo`
- Enum actualizado: `TipoTransaccion` → `TipoSaldo` con valores `'ASIGNAR' | 'MERITO'`
- Documentación Swagger actualizada en DTOs

### ✅ Lógica de servicio refactorizada
- **Nueva regla principal**: Siempre descontar de `saldoAsignar` del emisor (excepto Admin)
- **Admin**: Mantiene saldo ilimitado (no se descuenta)
- **tipoSaldo**: Solo determina dónde se suman los puntos en el receptor
- Validaciones de permisos mantenidas
- Lógica simplificada y más clara

### ✅ Controller y Swagger actualizados
- Documentación completamente actualizada
- Ejemplos claros para cada tipo de transacción
- Reglas de negocio explicadas detalladamente

## Endpoints Funcionales ✅
- `POST /transacciones/asignar` - Asignar puntos con nueva lógica
- `GET /transacciones` - Listar todas las transacciones
- `GET /transacciones/usuario/:id` - Historial de usuario

## Próximos pasos
- [ ] Probar la funcionalidad con diferentes roles
- [ ] Verificar que no se requieren migraciones de base de datos
