/**
 * Bowling Tutoring Calculator
 * Uses jQuery to validate input and calculate total cost.
 * Validates: positive number, maximum 10 hours.
 * Rate: $30 per hour.
 */
(function ($) {
    'use strict';

    // Constants for the calculator
    const HOURLY_RATE = 30;
    const MAX_HOURS = 10;
    const MIN_HOURS = 0.5; // Minimum billable increment

    /**
     * Validates the hours input.
     * @param {number} hours - The value entered by the user
     * @returns {{ valid: boolean, message: string }} Validation result
     */
    function validateHours(hours) {
        if (hours === '' || hours === null || isNaN(hours)) {
            return { valid: false, message: 'Please enter a number.' };
        }
        if (hours <= 0) {
            return { valid: false, message: 'Please enter a positive number.' };
        }
        if (hours > MAX_HOURS) {
            return { valid: false, message: 'Maximum is 10 hours.' };
        }
        return { valid: true, message: '' };
    }

    /**
     * Handles form submission: validates input and calculates total.
     */
    function onFormSubmit(e) {
        e.preventDefault();

        const $hoursInput = $('#hoursInput');
        const $hoursError = $('#hoursError');
        const $totalOutput = $('#totalOutput');

        // Get and parse the input value
        const hours = parseFloat($hoursInput.val());

        // Validate the input
        const validation = validateHours(hours);

        if (!validation.valid) {
            $hoursError.text(validation.message).show();
            $totalOutput.val('');
            return;
        }

        // Clear any previous error
        $hoursError.hide().text('');

        // Calculate total: hours * hourly rate
        const total = hours * HOURLY_RATE;

        // Format and display the total (e.g., $90.00)
        $totalOutput.val('$' + total.toFixed(2));
    }

    /**
     * Initialize the calculator when the document is ready.
     */
    $(document).ready(function () {
        // Attach submit handler to the form
        $('#tutoringCalculatorForm').on('submit', onFormSubmit);

        // Optional: clear error when user starts typing
        $('#hoursInput').on('input', function () {
            $('#hoursError').hide();
        });
    });

})(jQuery);
