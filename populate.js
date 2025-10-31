// YANGILANGAN populate.js

document.addEventListener('DOMContentLoaded', function() {
    
    const jsonData = localStorage.getItem('resumeData');
    
    if (!jsonData) {
        console.error("Rezyume ma'lumotlari topilmadi!");
        return;
    }

    const data = JSON.parse(jsonData);

    // 1. Oddiy maydonlar VA RASMNI to'ldirish
    document.querySelectorAll('[data-field]').forEach(element => {
        const fieldName = element.getAttribute('data-field');
        
        // Agar element rasm bo'lsa (data-field="profilePhoto")
        if (fieldName === 'profilePhoto' && data.profilePhoto) {
            // Agar saqlangan ma'lumot Base64 (data:image...) bo'lsa,
            // va u placeholder (http...) bo'lmasa
            if (data.profilePhoto.startsWith('data:image')) {
                element.src = data.profilePhoto;
            }
        } 
        // Agar oddiy matn bo'lsa
        else if (data[fieldName]) {
            element.textContent = data[fieldName];
        }
    });

    // 2. Ko'nikmalar (Skills)
    const skillsList = document.getElementById('skills-list');
    if (skillsList && data.skills) {
        skillsList.innerHTML = ''; 
        data.skills.forEach(skill => {
            if (skill) { 
                const li = document.createElement('li');
                li.textContent = skill;
                skillsList.appendChild(li);
            }
        });
    }
    
    // ... (Languages, Experience, Education listlari uchun kod o'zgarmaydi) ...

    // 3. Tillar (Languages)
    const languagesList = document.getElementById('languages-list');
    if (languagesList && data.languages) {
        languagesList.innerHTML = ''; 
        data.languages.forEach(lang => {
             if (lang) {
                const li = document.createElement('li');
                li.textContent = lang;
                languagesList.appendChild(li);
            }
        });
    }

    // 4. Tajriba (Experience)
    const experienceList = document.getElementById('experience-list');
    if (experienceList && data.experience) {
        experienceList.innerHTML = '';
        data.experience.forEach(exp => {
            if (exp.title) { 
                const item = document.createElement('div');
                item.className = 'experience-item'; // CSS'da stil berish uchun
                // Har bir shablon o'ziga mos 'experience-item'ni yaratishi mumkin
                // Bu umumiy yondashuv
                item.innerHTML = `
                    <div class="item-header">
                        <h4 class="title">${exp.title}</h4>
                        <span class="year">${exp.year}</span>
                    </div>
                    <div class="company">${exp.company}</div>
                    <p>${exp.description}</p>
                `;
                experienceList.appendChild(item);
            }
        });
    }
    
    // 5. Ta'lim (Education)
    const educationList = document.getElementById('education-list');
    if (educationList && data.education) {
        educationList.innerHTML = '';
        data.education.forEach(edu => {
            if (edu.title) { 
                const item = document.createElement('div');
                item.className = 'education-item';
                item.innerHTML = `
                    <div class="item-header">
                        <h4 class="title">${edu.title}</h4>
                        <span class="year">${edu.year}</span>
                    </div>
                    <div class="school">${edu.school}</div>
                `;
                educationList.appendChild(item);
            }
        });
    }
    const projectsList = document.getElementById('projects-list');
    if (projectsList && data.projects) {
        projectsList.innerHTML = '';
        data.projects.forEach(proj => {
            if (proj.title) {
                const item = document.createElement('div');
                item.className = 'project-item'; // CSS'da stil berish uchun
                item.innerHTML = `
                    <div class="item-header">
                        <h4 class="title">${proj.title}</h4>
                        ${proj.link ? `<a href="${proj.link}" target="_blank" class="project-link">Ko'rish &rarr;</a>` : ''}
                    </div>
                    <p>${proj.description}</p>
                `;
                projectsList.appendChild(item);
            }
        });
    }
});
