document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const dateInput = document.getElementById('date-input');
    const taskList = document.getElementById('task-list');
    const emptyState = document.querySelector('.empty-state');
    
    // Elemen statistik dan tombol deadline
    const totalTasksEl = document.getElementById('total-tasks');
    const completedTasksEl = document.getElementById('completed-tasks');
    const pendingTasksEl = document.getElementById('pending-tasks');
    const progressTextEl = document.getElementById('progress-text');
    const progressBarEl = document.querySelector('.progress-bar');
    const progressPercentEl = document.querySelector('.progress-percent');
    
    const tomorrowBtn = document.querySelector('.deadline-btn:nth-of-type(1)');
    const sundayBtn = document.querySelector('.deadline-btn:nth-of-type(2)');

    let totalTasks = 0;
    let completedTasks = 0;

    function updateStatistics() {
        pendingTasksEl.textContent = totalTasks - completedTasks;
        totalTasksEl.textContent = totalTasks;
        completedTasksEl.textContent = completedTasks;

        const progressPercent = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;
        progressBarEl.style.width = `${progressPercent}%`;
        progressTextEl.textContent = `${completedTasks}/${totalTasks}`;
        progressPercentEl.textContent = `${Math.round(progressPercent)}% selesai`;

        if (totalTasks > 0) {
            emptyState.style.display = 'none';
        } else {
            emptyState.style.display = 'block';
        }
    }

    // Fungsi untuk membuat elemen tugas baru
    function createNewTask(taskText, deadlineText) {
        const taskItem = document.createElement('div');
        taskItem.classList.add('task-item');
        
        taskItem.innerHTML = `
            <input type="checkbox" class="task-checkbox">
            <div class="task-content">
                <p class="task-text">${taskText}</p>
                <div class="task-meta">
                    <i class="fa-regular fa-calendar-days"></i>
                    <span>${deadlineText}</span>
                    <span class="deadline-tag">Besok</span> 
                </div>
            </div>
            <div class="task-icons">
                <button class="task-icon-btn star-btn"><i class="fa-regular fa-star"></i></button>
                <button class="delete-btn"><i class="fa-solid fa-trash-can"></i></button>
            </div>
        `;
        
        taskList.appendChild(taskItem);
        
        // Tambahkan event listener untuk tombol hapus
        taskItem.querySelector('.delete-btn').addEventListener('click', () => {
            taskItem.remove();
            totalTasks--;
            if (taskItem.querySelector('.task-checkbox').checked) {
                completedTasks--;
            }
            updateStatistics();
        });

        // Tambahkan event listener untuk checkbox
        taskItem.querySelector('.task-checkbox').addEventListener('change', (e) => {
            if (e.target.checked) {
                completedTasks++;
            } else {
                completedTasks--;
            }
            updateStatistics();
        });
    }

    // Tangani klik tombol "Tambah"
    addTaskBtn.addEventListener('click', () => {
        const taskText = taskInput.value.trim();
        const deadlineText = dateInput.value || 'Tidak ada deadline';
        
        if (taskText !== '') {
            createNewTask(taskText, deadlineText);
            totalTasks++;
            updateStatistics();
            taskInput.value = '';
            dateInput.value = '';
        }
    });

    // --- Fungsionalitas Tanggal Otomatis ---
    
    // Fungsi untuk memformat tanggal ke YYYY-MM-DD
    function formatDate(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    // Event listener untuk tombol "Besok"
    tomorrowBtn.addEventListener('click', () => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        dateInput.value = formatDate(tomorrow);
    });

    // Event listener untuk tombol "Minggu"
    sundayBtn.addEventListener('click', () => {
        const today = new Date();
        const dayOfWeek = today.getDay(); // 0 = Minggu, 1 = Senin, ...
        const daysUntilSunday = (7 - dayOfWeek) % 7;
        const nextSunday = new Date(today);
        nextSunday.setDate(today.getDate() + (daysUntilSunday === 0 ? 7 : daysUntilSunday));
        dateInput.value = formatDate(nextSunday);
    });

    updateStatistics();
});