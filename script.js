document.getElementById('surprise-btn').addEventListener('click', function() {
    // Hide the button after click
    document.getElementById('surprise-btn').style.display = 'none';

    // Start the countdown
    startCountdown();
    
    // Show the first avatar
    document.getElementById('avatar1').style.display = 'block';
});

function startCountdown() {
    const countdownElement = document.getElementById('countdown');
    let countdown = 5;
    countdownElement.textContent = `Countdown: ${countdown} seconds`;

    const interval = setInterval(function() {
        countdown--;
        countdownElement.textContent = `Countdown: ${countdown} seconds`;

        // Switch to avatar2 when countdown reaches 5
        if (countdown <= 0) {
            document.getElementById('avatar1').style.display = 'none';
            document.getElementById('avatar2').style.display = 'block';
        }

        // End countdown and show the message
        if (countdown <= 0) {
            clearInterval(interval);
            countdownElement.textContent = '🎉 HAPPY BIRTHDAY BEH!! I AM WISHING YOU A DAY FILLED WITH JOY AND HAPPINESS YOU DESERVE!! ANG MESSAGE KO SAYO, I-CONTINUE MO LANG I-PURSUE YUNG DREAMS MO, IF MAY NEED KA I AM ALWAYS HERE LANG!! EMBRACE ALL THE BEAUTIFUL THING LIFE HAS TO OFFER, I AM SO GRATEFUL TO HAVE YOU IN MY LIFE! ENJOY YOUR SPECIAL DAY TO THE FULLEST BEH!! I LOVE YOU SO MUCH!❤️❤️🎉';
        }
    }, 1000);
}
