document.addEventListener('DOMContentLoaded', () => {

    // 1. Ta'lim qo'shish
    document.getElementById('add-education').addEventListener('click', () => {
        const container = document.getElementById('education-container');
        const entryCount = container.getElementsByClassName('education-entry').length;
        const newEntry = document.createElement('div');
        newEntry.className = 'education-entry dynamic-entry';
        
        newEntry.innerHTML = `
            <h4>Ta'lim joyi #${entryCount + 1}</h4>
            <div class="form-group">
                <label>Yillar (Masalan, 2020 - 2024)</label>
                <input type="text" class="edu-year">
            </div>
            <div class="form-group">
                <label>Mutaxassislik (Masalan, Sun'iy intellekt)</label>
                <input type="text" class="edu-title">
            </div>
            <div class="form-group">
                <label>O'quv yurti (Masalan, TDTU)</label>
                <input type="text" class="edu-school">
            </div>
        `;
        container.appendChild(newEntry);
    });

    // 2. Proyekt qo'shish
    document.getElementById('add-project').addEventListener('click', () => {
        const container = document.getElementById('projects-container');
        const entryCount = container.getElementsByClassName('project-entry').length;
        const newEntry = document.createElement('div');
        newEntry.className = 'project-entry dynamic-entry';
        
        newEntry.innerHTML = `
            <h4>Proyekt #${entryCount + 1}</h4>
            <div class="form-group">
                <label>Proyekt nomi</label>
                <input type="text" class="proj-title">
            </div>
            <div class="form-group">
                <label>Qisqacha tavsif (va ishlatilgan texnologiyalar)</label>
                <textarea class="proj-desc" rows="3"></textarea>
            </div>
            <div class="form-group">
                <label>Havola (Link) (Masalan, GitHub yoki Vercel)</label>
                <input type="text" class="proj-link">
            </div>
        `;
        container.appendChild(newEntry);
    });

    // 3. Ish tajribasi qo'shish
    document.getElementById('add-experience').addEventListener('click', () => {
        const container = document.getElementById('experience-container');
        const entryCount = container.getElementsByClassName('experience-entry').length;
        const newEntry = document.createElement('div');
        newEntry.className = 'experience-entry dynamic-entry';
        
        newEntry.innerHTML = `
            <h4>Ish joyi #${entryCount + 1}</h4>
            <div class="form-group">
                <label>Yillar (Masalan, 2021 - Hozirgacha)</label>
                <input type="text" class="exp-year">
            </div>
            <div class="form-group">
                <label>Lavozim (Masalan, Frontend Dasturchi)</label>
                <input type="text" class="exp-title">
            </div>
            <div class="form-group">
                <label>Kompaniya (Masalan, Google)</label>
                <input type="text" class="exp-company">
            </div>
            <div class="form-group">
                <label>Tavsif (Vazifalar)</label>
                <textarea class="exp-desc" rows="3"></textarea>
            </div>
        `;
        container.appendChild(newEntry);
    });
});