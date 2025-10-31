document.getElementById('resume-form').addEventListener('submit', function(event) {
    event.preventDefault(); 

    // === TA'LIM MA'LUMOTLARINI YIG'ISH ===
    const educationEntries = document.querySelectorAll('.education-entry');
    const educationData = [];
    educationEntries.forEach(entry => {
        educationData.push({
            year: entry.querySelector('.edu-year').value,
            title: entry.querySelector('.edu-title').value,
            school: entry.querySelector('.edu-school').value
        });
    });

    // === PROYEKT MA'LUMOTLARINI YIG'ISH ===
    const projectEntries = document.querySelectorAll('.project-entry');
    const projectData = [];
    projectEntries.forEach(entry => {
        projectData.push({
            title: entry.querySelector('.proj-title').value,
            description: entry.querySelector('.proj-desc').value,
            link: entry.querySelector('.proj-link').value
        });
    });

    // === ISH TAJRIBASI MA'LUMOTLARINI YIG'ISH ===
    const experienceEntries = document.querySelectorAll('.experience-entry');
    const experienceData = [];
    experienceEntries.forEach(entry => {
        experienceData.push({
            year: entry.querySelector('.exp-year').value,
            title: entry.querySelector('.exp-title').value,
            company: entry.querySelector('.exp-company').value,
            description: entry.querySelector('.exp-desc').value
        });
    });

    // === BARCHA MA'LUMOTLARNI Bitta OBYEKTGA JAMlash ===
    const resumeData = {
        // Shaxsiy ma'lumotlar
        profilePhoto: document.getElementById('photo-preview').src,
        fullName: document.getElementById('full-name').value,
        jobTitle: document.getElementById('job-title').value,
        profileSummary: document.getElementById('profile-summary').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        website: document.getElementById('website').value,
        address: document.getElementById('address').value,
        
        // Ko'nikmalar va Tillar
        skills: document.getElementById('skills').value.split(',').map(skill => skill.trim()),
        languages: document.getElementById('languages').value.split(',').map(lang => lang.trim()),
        
        // Dinamik massivlar
        education: educationData,
        projects: projectData,
        experience: experienceData
    };

    // localStorage'ga saqlash
    try {
        localStorage.setItem('resumeData', JSON.stringify(resumeData));
        window.location.href = 'templates.html';
    } catch (e) {
        console.error("Ma'lumotlarni saqlashda xatolik:", e);
        alert("Xatolik! Ma'lumotlarni saqlab bo'lmadi.");
    }
});