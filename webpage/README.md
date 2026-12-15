# Brasaland Homepage

## 📋 Descripción

Página de inicio profesional para Brasaland, cadena de restaurantes de comida asada con ubicaciones en Medellín y Miami. La página incluye un formulario de reserva completamente funcional con validación en tiempo real.

## ✨ Características Implementadas

### 1. **Encabezado con Navegación Clara**
- Barra de navegación fija con logo de Brasaland
- Navegación responsive (oculta en móvil, visible en desktop)
- Botón de reserva destacado
- Menú de navegación con enlaces internos

### 2. **Sección Hero Impactante**
- Gradiente personalizado con colores de la marca
- Propuesta de valor clara (15 años de tradición, sabor consistente)
- Llamadas a la acción (CTA) con botones destacados
- Diseño responsivo con imagen decorativa en desktop

### 3. **Sección de Características**
- 3 pilares clave: Sabor Consistente, Servicio Cálido, Cocina Rápida
- Tarjetas con hover effects
- Iconos emoji para facilidad visual
- Descripción detallada de cada característica

### 4. **Sección de Estadísticas**
- 15+ años de tradición
- 14 ubicaciones
- 115+ colaboradores
- 2 países (Colombia y USA)

### 5. **Formulario de Reserva Avanzado**
Con los siguientes campos:
- **Nombre Completo** (validación: mínimo 2 caracteres)
- **Teléfono** (validación: formato telefónico)
- **Número de Personas** (1-10+)
- **Ubicación** (dropdown con 6 opciones)
- **Fecha** (validación: hoy o futuro)
- **Hora** (validación: formato 24h)
- **Notas Adicionales** (opcional)

**Validaciones implementadas:**
- Validación en tiempo real (blur, change, input)
- Mensajes de error claros en cada campo
- Estilos visuales de error (borde rojo, fondo)
- Validación completa antes de envío
- Mensaje de éxito después de envío exitoso
- Reset del formulario después del envío

### 6. **Sección de Contacto**
- Teléfono (Medellín y Miami)
- Email de contacto
- Horarios de atención
- Ubicaciones principales

### 7. **Pie de Página Profesional**
- Enlaces rápidos
- Ubicaciones
- Redes sociales
- Política de privacidad y términos de uso
- Crédito amigable ("Hecho con ❤️ en Medellín")

## 🎨 Diseño y Tecnología

### Tailwind CSS
- Colores personalizados (Brasaland Red: #C1272D, Dark: #1A1A1A, Gold: #D4AF37)
- Utilities de Tailwind para todo el diseño
- Efectos hover y transiciones suaves
- Diseño completamente responsive

### HTML Semántico
- Uso de elementos semánticos: `<header>`, `<nav>`, `<section>`, `<footer>`, `<article>`
- Estructura clara y accesible
- IDs y clases descriptivas

### Accesibilidad (WCAG)
- Atributos `aria-label` en botones e iconos
- `aria-required` en campos requeridos
- `aria-describedby` vinculando labels con mensajes de error
- `role="banner"`, `role="region"`, `role="contentinfo"` en secciones
- `role="alert"` y `aria-live="polite"` para mensajes dinámicos
- Contraste de colores accesible
- Validación HTML y estructura clara

### SEO (Schema.org)
Implementado Schema.org para Restaurant con:
- Nombre de la empresa
- Descripción
- Dirección postal
- Teléfono
- URL del sitio
- Tipo de cocina (Colombiana)
- Especificación de horario de apertura
- Rango de precios

### Validación de Formulario (JavaScript)
```javascript
// Validaciones implementadas:
- Nombre: mínimo 2 caracteres
- Teléfono: formato internacional/nacional válido
- Personas: selección obligatoria
- Ubicación: selección obligatoria
- Fecha: debe ser hoy o en el futuro
- Hora: formato válido (HH:MM)
- Notas: campo opcional
```

## 📱 Responsivo

- **Móvil** (< 768px): Stack vertical, navegación comprimida
- **Tablet** (768px - 1024px): Grid de 2 columnas
- **Desktop** (> 1024px): Grid de 3-4 columnas

Todos los elementos se adaptan automáticamente:
- Tipografía responsiva
- Imágenes y SVG escalables
- Espaciado adaptativo
- Navegación móvil amigable

## 🚀 Cómo Usar

### Abrir la página
Simplemente abre `index.html` en un navegador moderno.

```bash
open webpage/index.html
# o
firefox webpage/index.html
# o
chrome webpage/index.html
```

### Personalización

Para cambiar los colores de marca, edita la sección `tailwind.config`:
```javascript
colors: {
    brasaland: {
        red: '#C1272D',
        dark: '#1A1A1A',
        gold: '#D4AF37'
    }
}
```

Para cambiar la información de contacto, ubica la sección `<!-- Contact Section -->`.

Para modificar las ubicaciones del formulario, edita el `<select id="ubicacion">`.

## 🧪 Testing

### Validación HTML
Todos los campos html están correctamente cerrados y anidados.

### Validación del Formulario
Prueba los siguientes escenarios:
1. Deja campos vacíos y haz clic en "Enviar" → Debe mostrar errores
2. Ingresa un teléfono inválido → Debe mostrar error específico
3. Selecciona una fecha en el pasado → Debe mostrar error
4. Completa todo correctamente → Debe mostrar mensaje de éxito

### Responsive
Abre las Developer Tools (F12) y prueba en:
- iPhone SE (375px)
- iPad (768px)
- Desktop (1920px)

## 📊 Funcionalidades Avanzadas

✅ Validación en tiempo real (no requiere envío para detectar errores)
✅ Mensajes de error contextuales
✅ Éxito confirmado con mensaje amigable
✅ Reset automático del formulario después del envío
✅ Accesibilidad WCAG compliance
✅ SEO Schema.org optimizado
✅ Navegación interna con smooth scroll
✅ Efectos visuales (hover, transiciones)
✅ Componentes reutilizables
✅ Performance optimizado (CDN Tailwind)

## 📝 Próximos Pasos (Opcionales)

- [ ] Integrar con backend para guardar reservas
- [ ] Agregar SMTP para envío de emails de confirmación
- [ ] Implementar sistema de localización (es/en/pt)
- [ ] Agregar imágenes del restaurante
- [ ] Integrar Google Maps
- [ ] Agregar testimonios de clientes
- [ ] Sistema de galería de platos
- [ ] Carrito de compra para órdenes online
- [ ] Integración con redes sociales
- [ ] Analytics (Google Analytics, Hotjar)

## 🛠️ Stack Técnico

- **HTML5**: Estructura semántica
- **Tailwind CSS**: Diseño responsivo
- **JavaScript Vanilla**: Validación del formulario
- **Schema.org**: SEO estructurado
- **Accesibilidad**: ARIA attributes, semantic HTML

## 👨‍💼 Autor

Creado por: **Copilot AI**
Fecha: Diciembre 2024

---

**¡Disfruta de tu página de inicio profesional para Brasaland! 🔥**
