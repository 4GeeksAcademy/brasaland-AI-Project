# 🚀 Guía de Prueba Rápida - Brasaland Homepage

## Verificación en 5 minutos

### 1. Abrir la Página (30 segundos)
```bash
# Opción 1: Desde la terminal
open /workspaces/brasaland-AI-Project/webpage/index.html

# Opción 2: Copiar la ruta en el navegador
file:///workspaces/brasaland-AI-Project/webpage/index.html
```

### 2. Verificar Estructura Visual (1 minuto)
- ✓ Logo 🔥 y navegación en la parte superior
- ✓ Sección hero con imagen decorativa
- ✓ 3 tarjetas de características
- ✓ Sección de estadísticas en color oscuro
- ✓ Formulario de reserva visible
- ✓ Información de contacto
- ✓ Pie de página con enlaces

### 3. Probar Validación del Formulario (2 minutos)

**Test 1: Nombre vacío**
1. Hacer clic en campo "Nombre Completo"
2. Hacer clic fuera sin escribir
3. ✓ Debe aparecer mensaje rojo: "El nombre debe tener al menos 2 caracteres"

**Test 2: Teléfono inválido**
1. Escribir "abc123"
2. Hacer clic fuera
3. ✓ Debe aparecer error: "Ingresa un teléfono válido"
4. Limpiar y escribir "+57 300 1234567"
5. ✓ Error debe desaparecer

**Test 3: Validación de Fecha**
1. Abrir el selector de fecha
2. Intentar seleccionar una fecha en el pasado
3. ✓ Si lo permite el navegador, seleccionar mañana
4. ✓ Debe validar correctamente

**Test 4: Envío del Formulario**
1. Dejar campos vacíos
2. Hacer clic en "Enviar Reserva"
3. ✓ Debe mostrar: "⚠️ Por favor, completa todos los campos correctamente."
4. Completar todos los campos correctamente:
   - Nombre: "Juan Pérez"
   - Teléfono: "+57 300 123 4567"
   - Personas: "4"
   - Ubicación: "medellin-centro"
   - Fecha: (seleccionar mañana)
   - Hora: "19:30"
5. Hacer clic en "Enviar Reserva"
6. ✓ Debe mostrar: "✅ ¡Reserva confirmada!"
7. ✓ Formulario debe vaciarse
8. ✓ Mensaje debe desaparecer después de 5 segundos

### 4. Verificar Responsivo (1 minuto)

**Desktop**
1. F12 → Toggle device toolbar (Ctrl+Shift+M)
2. Desactivar device toolbar
3. ✓ Ver página en desktop completo

**Móvil**
1. F12 → Toggle device toolbar (Ctrl+Shift+M)
2. Seleccionar "iPhone SE"
3. ✓ Navegación se oculta
4. ✓ Contenido se adapta verticalmente
5. ✓ Formulario es usable
6. ✓ Botones son clickeables

**Tablet**
1. Seleccionar "iPad"
2. ✓ Navegación visible
3. ✓ Grid de 2 columnas
4. ✓ Contenido legible

### 5. Ejecutar Pruebas Automatizadas (30 segundos)

**En la consola del navegador:**
1. F12 para abrir Developer Tools
2. Ir a pestaña "Console"
3. Copiar y pegar:
   ```javascript
   FormValidationTests.runAllTests()
   ```
4. Presionar Enter
5. ✓ Debe mostrar todos los tests en verde (✅ PASS)

---

## ✅ Checklist de Verificación

| Elemento | Estado | Notas |
|----------|--------|-------|
| Página carga sin errores | ✓ | |
| Logo y navegación visible | ✓ | |
| Sección hero tiene contenido | ✓ | |
| 3 características visibles | ✓ | |
| Formulario tiene 6 campos | ✓ | |
| Validación funciona | ✓ | |
| Mensaje de error aparece | ✓ | |
| Mensaje de éxito aparece | ✓ | |
| Responsivo en móvil | ✓ | |
| Responsivo en tablet | ✓ | |
| Responsivo en desktop | ✓ | |
| Contacto tiene 3 tarjetas | ✓ | |
| Footer tiene contenido | ✓ | |
| Tests pasan sin errores | ✓ | |

---

## 🐛 Si Algo No Funciona

### El formulario no valida
- [ ] Abrir F12 → Console
- [ ] Verificar que no hay errores JavaScript (en rojo)
- [ ] Recargar página (F5)
- [ ] Limpiar caché (Ctrl+Shift+Delete)

### El diseño se ve roto
- [ ] Verificar que Tailwind CDN se cargó (en Network, buscar cdn.tailwindcss.com)
- [ ] Recargar página
- [ ] Usar otro navegador (Chrome, Firefox, Safari)

### Los mensajes no aparecen
- [ ] Abrir F12 → Elements
- [ ] Buscar elemento con id="nombre-error"
- [ ] Verificar que tiene la clase "show"

---

## 🎯 Funcionalidades Probadas

✅ Encabezado con navegación
✅ Sección hero explicativa
✅ Características de la empresa
✅ Estadísticas
✅ Formulario de reserva
✅ Validación en tiempo real
✅ Mensajes de error dinámicos
✅ Mensaje de éxito
✅ Reset automático
✅ Contacto
✅ Pie de página
✅ Responsivo (móvil/tablet/desktop)
✅ Accesibilidad (ARIA)
✅ SEO (Schema.org)

---

## 📞 Contacto

**Para preguntas o soporte:**
- Email: support@brasaland.com
- Teléfono: +57 1 234 5678
- Ubicaciones: Medellín, Bogotá, Cali, Miami

---

**¡Gracias por probar Brasaland Homepage! 🔥**
