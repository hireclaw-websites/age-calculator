// Age Calculator - Complete Logic
document.addEventListener('DOMContentLoaded', function() {
    // Set max date to today
    const today = new Date();
    const maxDate = today.toISOString().split('T')[0];
    document.getElementById('birthdate').setAttribute('max', maxDate);

    // Event listeners
    document.getElementById('calculate-btn').addEventListener('click', calculateAge);
    document.getElementById('share-btn').addEventListener('click', shareResults);
    document.getElementById('birthdate').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') calculateAge();
    });
});

function calculateAge() {
    const birthdateInput = document.getElementById('birthdate').value;
    
    if (!birthdateInput) {
        shakeInput();
        return;
    }

    const birthDate = new Date(birthdateInput);
    const now = new Date();

    if (birthDate > now) {
        alert('Birthdate cannot be in the future!');
        return;
    }

    // Calculate age components
    const ageData = calculateDetailedAge(birthDate, now);
    
    // Calculate time units lived
    const timeLived = calculateTimeLived(birthDate, now);
    
    // Calculate next birthday
    const nextBirthday = calculateNextBirthday(birthDate, now);
    
    // Get zodiac sign
    const zodiac = getZodiacSign(birthDate);
    
    // Get generation
    const generation = getGeneration(birthDate.getFullYear());
    
    // Get day of week born
    const dayBorn = getDayOfWeek(birthDate);

    // Display results
    displayResults(ageData, timeLived, nextBirthday, zodiac, generation, dayBorn, birthDate);
    
    // Show results section
    document.getElementById('results').classList.remove('hidden');
    
    // Create confetti effect
    createConfetti();
    
    // Scroll to results
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function calculateDetailedAge(birthDate, now) {
    let years = now.getFullYear() - birthDate.getFullYear();
    let months = now.getMonth() - birthDate.getMonth();
    let days = now.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        // Get days in previous month
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    // Calculate total days
    const diffTime = Math.abs(now - birthDate);
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    return { years, months, days, totalDays };
}

function calculateTimeLived(birthDate, now) {
    const diffMs = now - birthDate;
    const diffSecs = Math.floor(diffMs / 1000);
    
    return {
        hours: Math.floor(diffSecs / 3600),
        minutes: Math.floor(diffSecs / 60),
        seconds: diffSecs
    };
}

function calculateNextBirthday(birthDate, now) {
    const currentYear = now.getFullYear();
    let nextBirthday = new Date(currentYear, birthDate.getMonth(), birthDate.getDate());
    
    if (nextBirthday < now) {
        nextBirthday = new Date(currentYear + 1, birthDate.getMonth(), birthDate.getDate());
    }
    
    const daysUntil = Math.ceil((nextBirthday - now) / (1000 * 60 * 60 * 24));
    
    return {
        date: nextBirthday,
        daysUntil: daysUntil,
        formatted: nextBirthday.toLocaleDateString('en-US', { 
            month: 'long', 
            day: 'numeric',
            year: 'numeric'
        })
    };
}

function getZodiacSign(date) {
    const day = date.getDate();
    const month = date.getMonth() + 1;
    
    const signs = [
        { name: 'Capricorn', symbol: '♑', start: [1, 1], end: [1, 19] },
        { name: 'Aquarius', symbol: '♒', start: [1, 20], end: [2, 18] },
        { name: 'Pisces', symbol: '♓', start: [2, 19], end: [3, 20] },
        { name: 'Aries', symbol: '♈', start: [3, 21], end: [4, 19] },
        { name: 'Taurus', symbol: '♉', start: [4, 20], end: [5, 20] },
        { name: 'Gemini', symbol: '♊', start: [5, 21], end: [6, 20] },
        { name: 'Cancer', symbol: '♋', start: [6, 21], end: [7, 22] },
        { name: 'Leo', symbol: '♌', start: [7, 23], end: [8, 22] },
        { name: 'Virgo', symbol: '♍', start: [8, 23], end: [9, 22] },
        { name: 'Libra', symbol: '♎', start: [9, 23], end: [10, 22] },
        { name: 'Scorpio', symbol: '♏', start: [10, 23], end: [11, 21] },
        { name: 'Sagittarius', symbol: '♐', start: [11, 22], end: [12, 21] },
        { name: 'Capricorn', symbol: '♑', start: [12, 22], end: [12, 31] }
    ];
    
    for (const sign of signs) {
        const startMonth = sign.start[0];
        const startDay = sign.start[1];
        const endMonth = sign.end[0];
        const endDay = sign.end[1];
        
        if ((month === startMonth && day >= startDay) || (month === endMonth && day <= endDay)) {
            const dateRanges = {
                'Capricorn': 'Dec 22 - Jan 19',
                'Aquarius': 'Jan 20 - Feb 18',
                'Pisces': 'Feb 19 - Mar 20',
                'Aries': 'Mar 21 - Apr 19',
                'Taurus': 'Apr 20 - May 20',
                'Gemini': 'May 21 - Jun 20',
                'Cancer': 'Jun 21 - Jul 22',
                'Leo': 'Jul 23 - Aug 22',
                'Virgo': 'Aug 23 - Sep 22',
                'Libra': 'Sep 23 - Oct 22',
                'Scorpio': 'Oct 23 - Nov 21',
                'Sagittarius': 'Nov 22 - Dec 21'
            };
            return { ...sign, dateRange: dateRanges[sign.name] };
        }
    }
    
    return { name: 'Unknown', symbol: '?', dateRange: '' };
}

function getGeneration(year) {
    const generations = [
        { name: 'Gen Alpha', range: '2013 - Present', start: 2013 },
        { name: 'Gen Z', range: '1997 - 2012', start: 1997 },
        { name: 'Millennial', range: '1981 - 1996', start: 1981 },
        { name: 'Gen X', range: '1965 - 1980', start: 1965 },
        { name: 'Boomer', range: '1946 - 1964', start: 1946 },
        { name: 'Silent Generation', range: '1928 - 1945', start: 1928 },
        { name: 'Greatest Generation', range: '1901 - 1927', start: 1901 }
    ];
    
    for (const gen of generations) {
        if (year >= gen.start) {
            return gen;
        }
    }
    
    return { name: 'Unknown', range: '' };
}

function getDayOfWeek(date) {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayName = days[date.getDay()];
    
    const dayEmojis = {
        'Sunday': '☀️',
        'Monday': '🌙',
        'Tuesday': '⚔️',
        'Wednesday': '🌊',
        'Thursday': '⚡',
        'Friday': '🎉',
        'Saturday': '🌟'
    };
    
    return { name: dayName, emoji: dayEmojis[dayName] };
}

function displayResults(ageData, timeLived, nextBirthday, zodiac, generation, dayBorn, birthDate) {
    // Main age display
    animateNumber('age-years', ageData.years);
    animateNumber('age-months', ageData.months);
    animateNumber('age-days', ageData.days);
    
    document.getElementById('exact-age').textContent = 
        `That's ${ageData.totalDays.toLocaleString()} days old!`;
    
    // Time lived stats
    animateNumber('hours-lived', timeLived.hours.toLocaleString());
    animateNumber('minutes-lived', timeLived.minutes.toLocaleString());
    animateNumber('seconds-lived', timeLived.seconds.toLocaleString());
    
    // Next birthday
    document.getElementById('next-birthday').textContent = nextBirthday.formatted;
    document.getElementById('countdown').textContent = 
        nextBirthday.daysUntil === 0 
            ? "🎉 It's your birthday today!" 
            : `${nextBirthday.daysUntil} days to go!`;
    
    // Zodiac
    document.getElementById('zodiac-sign').textContent = `${zodiac.symbol} ${zodiac.name}`;
    document.getElementById('zodiac-dates').textContent = zodiac.dateRange;
    
    // Generation
    document.getElementById('generation').textContent = generation.name;
    document.getElementById('generation-range').textContent = generation.range;
    
    // Day born
    document.getElementById('day-born').textContent = `${dayBorn.emoji} ${dayBorn.name}`;
    document.getElementById('day-born-full').textContent = birthDate.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });
}

function animateNumber(elementId, targetValue) {
    const element = document.getElementById(elementId);
    const isString = typeof targetValue === 'string' && targetValue.includes(',');
    const target = isString ? parseInt(targetValue.replace(/,/g, '')) : targetValue;
    
    const duration = 1000;
    const start = 0;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(start + (target - start) * easeOutQuart);
        
        element.textContent = isString ? current.toLocaleString() : current;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = targetValue;
        }
    }
    
    requestAnimationFrame(update);
}

function shakeInput() {
    const input = document.getElementById('birthdate');
    input.style.animation = 'shake 0.5s ease';
    setTimeout(() => {
        input.style.animation = '';
    }, 500);
}

function createConfetti() {
    const colors = ['#FF6B9D', '#4ECDC4', '#FFE66D', '#FF8C42', '#667eea', '#f093fb'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 30);
    }
}

async function shareResults() {
    const years = document.getElementById('age-years').textContent;
    const months = document.getElementById('age-months').textContent;
    const days = document.getElementById('age-days').textContent;
    const zodiac = document.getElementById('zodiac-sign').textContent;
    const generation = document.getElementById('generation').textContent;
    
    const shareText = `🎂 I'm ${years} years, ${months} months, and ${days} days old!\n` +
                      `⭐ Zodiac: ${zodiac}\n` +
                      `👥 Generation: ${generation}\n\n` +
                      `Calculate yours at AgeCalc!`;
    
    if (navigator.share) {
        try {
            await navigator.share({
                title: 'My Age Results - AgeCalc',
                text: shareText,
                url: window.location.href
            });
        } catch (err) {
            console.log('Share cancelled');
        }
    } else {
        // Fallback to clipboard
        try {
            await navigator.clipboard.writeText(shareText);
            const btn = document.getElementById('share-btn');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<span>✅ Copied to clipboard!</span>';
            setTimeout(() => {
                btn.innerHTML = originalText;
            }, 2000);
        } catch (err) {
            alert('Share text:\n\n' + shareText);
        }
    }
}

// Add shake animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20%, 60% { transform: translateX(-10px); }
        40%, 80% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);
