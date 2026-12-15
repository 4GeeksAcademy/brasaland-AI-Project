/**
 * Brasaland API Integration Examples
 * This file demonstrates how to integrate the reservation form with a backend API
 */

// Example 1: Send reservation data to a backend API
async function submitReservationToAPI(formData) {
    try {
        const response = await fetch('https://api.brasaland.com/reservations', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer YOUR_API_TOKEN'
            },
            body: JSON.stringify(formData)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Reservation confirmed:', result);
        return result;
    } catch (error) {
        console.error('Error submitting reservation:', error);
        throw error;
    }
}

// Example 2: Send confirmation email
async function sendConfirmationEmail(email, reservationData) {
    try {
        const response = await fetch('https://api.brasaland.com/send-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                to: email,
                template: 'reservation_confirmation',
                data: reservationData
            })
        });

        return response.json();
    } catch (error) {
        console.error('Error sending email:', error);
    }
}

// Example 3: Fetch available time slots for a specific date and location
async function fetchAvailableTimeSlots(date, location) {
    try {
        const response = await fetch(
            `https://api.brasaland.com/availability?date=${date}&location=${location}`
        );
        const slots = await response.json();
        return slots;
    } catch (error) {
        console.error('Error fetching availability:', error);
        return [];
    }
}

// Example 4: Modify the form submission to integrate with API
// Add this to the form submission handler in index.html:
/*
form.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // ... existing validation code ...
    
    if (!isFormValid) {
        // ... show error message ...
        return;
    }

    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    try {
        // Show loading state
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Enviando...';
        submitButton.disabled = true;
        
        // Submit to API
        const result = await submitReservationToAPI(data);
        
        // Send confirmation email
        await sendConfirmationEmail(data.email, data);
        
        // Show success message
        formMessage.innerHTML = `
            <div class="flex items-center gap-3">
                <span>✅</span>
                <div>
                    <strong>¡Reserva confirmada!</strong><br>
                    <small>Número de reserva: ${result.id}</small>
                </div>
            </div>
        `;
        formMessage.className = 'mb-6 p-4 rounded-lg bg-green-100 border border-green-300 text-green-700';
        formMessage.classList.remove('hidden');
        
        // Reset form
        form.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
    } catch (error) {
        formMessage.textContent = '❌ Error al procesar la reserva. Por favor intenta de nuevo.';
        formMessage.className = 'mb-6 p-4 rounded-lg bg-red-100 border border-red-300 text-red-700';
        formMessage.classList.remove('hidden');
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
});
*/

// Example 5: Format reservation data for email template
function formatReservationForEmail(data) {
    return `
        <h2>Reserva Confirmada</h2>
        <p><strong>Nombre:</strong> ${data.nombre}</p>
        <p><strong>Teléfono:</strong> ${data.telefono}</p>
        <p><strong>Número de personas:</strong> ${data.personas}</p>
        <p><strong>Ubicación:</strong> ${data.ubicacion}</p>
        <p><strong>Fecha:</strong> ${formatDate(data.fecha)}</p>
        <p><strong>Hora:</strong> ${data.hora}</p>
        ${data.notas ? `<p><strong>Notas:</strong> ${data.notas}</p>` : ''}
        <p>Nos contactaremos en 24 horas para confirmar.</p>
    `;
}

// Helper function to format date
function formatDate(dateString) {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('es-CO', options);
}

// Example 6: Database schema for reservations (Node.js/Express example)
/*
const reservationSchema = {
    id: String,              // Unique identifier (UUID)
    nombre: String,          // Customer name
    email: String,           // Customer email
    telefono: String,        // Customer phone
    personas: Number,        // Number of people
    ubicacion: String,       // Location/restaurant ID
    fecha: Date,             // Reservation date
    hora: String,            // Reservation time (HH:MM)
    notas: String,           // Optional notes
    estado: String,          // Status: pending, confirmed, cancelled
    createdAt: Date,         // Creation timestamp
    updatedAt: Date,         // Last update timestamp
    confirmadaAt: Date       // Confirmation timestamp (if confirmed)
};

// REST API Endpoints:
// POST   /api/reservations              - Create new reservation
// GET    /api/reservations/:id          - Get reservation details
// PUT    /api/reservations/:id          - Update reservation
// DELETE /api/reservations/:id          - Cancel reservation
// GET    /api/availability              - Get available time slots
// GET    /api/restaurants/:id/reservations - Get all reservations for a location
*/

// Example 7: Error handling and retry logic
async function submitReservationWithRetry(formData, maxRetries = 3) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            console.log(`Attempt ${attempt} of ${maxRetries}...`);
            const result = await submitReservationToAPI(formData);
            return result;
        } catch (error) {
            if (attempt === maxRetries) {
                throw new Error(`Failed after ${maxRetries} attempts: ${error.message}`);
            }
            // Wait before retrying (exponential backoff)
            const delayMs = Math.pow(2, attempt - 1) * 1000;
            console.log(`Retrying in ${delayMs}ms...`);
            await new Promise(resolve => setTimeout(resolve, delayMs));
        }
    }
}

export {
    submitReservationToAPI,
    sendConfirmationEmail,
    fetchAvailableTimeSlots,
    formatReservationForEmail,
    formatDate,
    submitReservationWithRetry
};
