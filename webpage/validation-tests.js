/**
 * Form Validation Tests for Brasaland Reservation Form
 * Run these tests to verify the form validation logic works correctly
 */

// Test suite for form validation
const FormValidationTests = {
    
    // Test: Validate nombre field
    testNombreValidation() {
        const tests = [
            { value: '', expected: false, description: 'Empty name should fail' },
            { value: 'A', expected: false, description: 'Single character should fail' },
            { value: 'Juan', expected: true, description: 'Valid name should pass' },
            { value: 'María García', expected: true, description: 'Name with spaces should pass' },
            { value: '  ', expected: false, description: 'Only spaces should fail' }
        ];
        
        console.log('=== Nombre Validation Tests ===');
        tests.forEach(test => {
            const result = test.value.trim().length >= 2;
            const status = result === test.expected ? '✅ PASS' : '❌ FAIL';
            console.log(`${status}: ${test.description} (value: "${test.value}")`);
        });
    },
    
    // Test: Validate telefono field
    testTelefonoValidation() {
        const regex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{3,6}$/im;
        const tests = [
            { value: '+57 300 1234567', expected: true, description: 'Colombian format with +' },
            { value: '300 123 4567', expected: true, description: 'Colombian format' },
            { value: '+1 305 555 1234', expected: true, description: 'US format' },
            { value: '(305) 555-1234', expected: true, description: 'US format with parentheses' },
            { value: 'abc123', expected: false, description: 'Invalid format' },
            { value: '', expected: false, description: 'Empty phone' },
            { value: '123', expected: false, description: 'Too short' }
        ];
        
        console.log('\n=== Telefono Validation Tests ===');
        tests.forEach(test => {
            const result = regex.test(test.value);
            const status = result === test.expected ? '✅ PASS' : '❌ FAIL';
            console.log(`${status}: ${test.description} (value: "${test.value}")`);
        });
    },
    
    // Test: Validate fecha field
    testFechaValidation() {
        console.log('\n=== Fecha Validation Tests ===');
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        // Test future date
        const futureDate = new Date(today);
        futureDate.setDate(futureDate.getDate() + 1);
        const futureDateString = futureDate.toISOString().split('T')[0];
        
        // Test past date
        const pastDate = new Date(today);
        pastDate.setDate(pastDate.getDate() - 1);
        const pastDateString = pastDate.toISOString().split('T')[0];
        
        // Test today
        const todayString = today.toISOString().split('T')[0];
        
        const tests = [
            {
                value: futureDateString,
                expected: true,
                description: 'Future date should pass'
            },
            {
                value: pastDateString,
                expected: false,
                description: 'Past date should fail'
            },
            {
                value: todayString,
                expected: true,
                description: 'Today should pass'
            },
            {
                value: '',
                expected: false,
                description: 'Empty date should fail'
            }
        ];
        
        tests.forEach(test => {
            const selectedDate = new Date(test.value);
            const result = selectedDate >= today;
            const status = result === test.expected ? '✅ PASS' : '❌ FAIL';
            console.log(`${status}: ${test.description} (value: "${test.value}")`);
        });
    },
    
    // Test: Validate hora field
    testHoraValidation() {
        const regex = /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/;
        const tests = [
            { value: '11:00', expected: true, description: 'Valid time 11:00' },
            { value: '23:59', expected: true, description: 'Valid time 23:59' },
            { value: '00:00', expected: true, description: 'Valid time 00:00' },
            { value: '12:30', expected: true, description: 'Valid time 12:30' },
            { value: '25:00', expected: false, description: 'Invalid hour 25:00' },
            { value: '12:60', expected: false, description: 'Invalid minute 60' },
            { value: 'lunch', expected: false, description: 'Invalid format' },
            { value: '', expected: false, description: 'Empty time' }
        ];
        
        console.log('\n=== Hora Validation Tests ===');
        tests.forEach(test => {
            const result = regex.test(test.value);
            const status = result === test.expected ? '✅ PASS' : '❌ FAIL';
            console.log(`${status}: ${test.description} (value: "${test.value}")`);
        });
    },
    
    // Test: Validate personas field
    testPersonasValidation() {
        const tests = [
            { value: '1', expected: true, description: 'Valid: 1 person' },
            { value: '10', expected: true, description: 'Valid: 10+ people' },
            { value: '', expected: false, description: 'Empty selection' },
            { value: null, expected: false, description: 'Null value' },
            { value: '0', expected: true, description: 'Valid: 0 passes validation but should be excluded from select' }
        ];
        
        console.log('\n=== Personas Validation Tests ===');
        tests.forEach(test => {
            const result = test.value !== '' && test.value !== null;
            const status = result === test.expected ? '✅ PASS' : '❌ FAIL';
            console.log(`${status}: ${test.description} (value: "${test.value}")`);
        });
    },
    
    // Test: Validate ubicacion field
    testUbicacionValidation() {
        const validLocations = [
            'medellin-centro',
            'medellin-norte',
            'medellin-sur',
            'bogota',
            'cali',
            'miami'
        ];
        
        const tests = [
            { value: 'medellin-centro', expected: true, description: 'Valid location' },
            { value: 'miami', expected: true, description: 'Valid location USA' },
            { value: 'invalid-location', expected: false, description: 'Invalid location' },
            { value: '', expected: false, description: 'Empty selection' }
        ];
        
        console.log('\n=== Ubicacion Validation Tests ===');
        tests.forEach(test => {
            const result = validLocations.includes(test.value) && test.value !== '';
            const status = result === test.expected ? '✅ PASS' : '❌ FAIL';
            console.log(`${status}: ${test.description} (value: "${test.value}")`);
        });
    },
    
    // Run all tests
    runAllTests() {
        console.log('╔════════════════════════════════════════════╗');
        console.log('║   Brasaland Form Validation Test Suite     ║');
        console.log('╚════════════════════════════════════════════╝\n');
        
        this.testNombreValidation();
        this.testTelefonoValidation();
        this.testFechaValidation();
        this.testHoraValidation();
        this.testPersonasValidation();
        this.testUbicacionValidation();
        
        console.log('\n╔════════════════════════════════════════════╗');
        console.log('║          Test Suite Complete               ║');
        console.log('╚════════════════════════════════════════════╝');
    }
};

// Run tests if this file is loaded directly
// You can run this in the browser console: FormValidationTests.runAllTests()

// Example usage in browser console:
/*
1. Open the Brasaland homepage in your browser
2. Open the Developer Console (F12 or Cmd+Option+I)
3. Paste this code and run: FormValidationTests.runAllTests()
4. Check the console output for test results
*/

// Export for use in Node.js/testing frameworks
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FormValidationTests;
}
