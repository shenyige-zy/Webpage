document.addEventListener('DOMContentLoaded', function() {
    // 1. 汉堡菜单逻辑
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    // 2. 返回顶部逻辑
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTopBtn.style.display = 'block';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 3. 表单提交与校验
    const taskForm = document.getElementById('task-form');
    if (taskForm) {
        taskForm.addEventListener('submit', function(e) {
            e.preventDefault(); 
            const title = document.getElementById('task-title').value;
            if(!title.trim()) { alert("任务标题不能为空！"); return; }

            const date = document.getElementById('task-date').value;
            const priority = document.getElementById('task-priority').value;
            const desc = document.getElementById('task-desc').value;

            const newTask = {
                title: title,
                date: date || '未设置',
                priority: priority === 'high' ? '高' : (priority === 'medium' ? '中' : '低'),
                desc: desc,
                status: '未完成' // 默认未完成
            };

            let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];
            tasks.push(newTask); 
            localStorage.setItem('myTasks', JSON.stringify(tasks)); 

            alert('任务添加成功！');
            window.location.href = 'list.html'; 
        });
    }

    // 4. 列表渲染与勾选完成逻辑
    const taskTableBody = document.getElementById('task-list-body');
    
    // 渲染列表的函数
    function renderTasks() {
        if (!taskTableBody) return;
        let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];
        taskTableBody.innerHTML = ''; 

        if (tasks.length === 0) {
            taskTableBody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:#999; padding: 20px;">暂无任务，快去“添加任务”吧！</td></tr>';
            return;
        }

        tasks.forEach((task, index) => {
            const tr = document.createElement('tr');
            // 如果状态是已完成，给这一行加上特殊 class
            if (task.status === '已完成') {
                tr.className = 'task-completed-row';
            }

            let isChecked = task.status === '已完成' ? 'checked' : '';
            
            tr.innerHTML = `
                <td>${index + 1}</td>
                <td class="task-title">${task.title}</td>
                <td>${task.date}</td>
                <td>${task.priority}</td>
                <td class="task-status">${task.status}</td>
                <td style="text-align:center;">
                    <input type="checkbox" class="task-checkbox" data-index="${index}" ${isChecked}>
                </td>
            `;
            taskTableBody.appendChild(tr);
        });

        // 为所有新生成的复选框绑定事件
        bindCheckboxEvents();
    }

    // 绑定复选框勾选事件
    function bindCheckboxEvents() {
        const checkboxes = document.querySelectorAll('.task-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const index = this.getAttribute('data-index');
                let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];
                
                // 切换状态
                if (tasks[index].status === '未完成') {
                    tasks[index].status = '已完成';
                } else {
                    tasks[index].status = '未完成';
                }

                // 保存回本地并重新渲染
                localStorage.setItem('myTasks', JSON.stringify(tasks));
                renderTasks(); 
            });
        });
    }

    // 页面加载时执行渲染
    renderTasks();
});