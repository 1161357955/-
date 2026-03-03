// تبديل الأقسام
document.querySelectorAll('.sidebar-item').forEach(item => {
    item.addEventListener('click', function() {
        // إزالة النشاط من جميع العناصر
        document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

        // إضافة النشاط للعنصر المختار
        this.classList.add('active');
        const section = this.getAttribute('data-section');
        document.getElementById(section).classList.add('active');

        // تحديث الرابط في القائمة العلوية
        document.querySelectorAll('.header .nav a').forEach(link => {
            link.classList.remove('active');
        });
    });
});

// تبديل الأقسام من القائمة العلوية
document.querySelectorAll('.header .nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const section = this.getAttribute('href').substring(1);
        const sectionId = section === 'dashboard' ? 'dashboard' : section;

        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.getElementById(sectionId).classList.add('active');

        document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
        const correspondingItem = document.querySelector(`.sidebar-item[data-section="${sectionId}"]`);
        if (correspondingItem) {
            correspondingItem.classList.add('active');
        }

        document.querySelectorAll('.header .nav a').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// فتح النافذة المنبثقة
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add('active');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('active');
}

// سحق النافذة المنبثقة
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
});

function openAddEmployeeModal() {
    openModal('addEmployeeModal');
}

function openLeaveRequestModal() {
    alert('فتح نموذج طلب إجازة جديد');
}

function openPayrollModal() {
    alert('فتح نموذج تحميل الرواتب');
}

function openTrainingModal() {
    alert('فتح نموذج برنامج تدريبي جديد');
}

function saveEmployee() {
    alert('تم حفظ بيانات الموظف الجديد');
    closeModal('addEmployeeModal');
}

function saveSettings() {
    alert('تم حفظ الإعدادات بنجاح');
}

function exportReport() {
    alert('تم تصدير التقرير');
}

// رسم الرسوم البيانية
document.addEventListener('DOMContentLoaded', function() {
    // رسم بياني للأقسام
    const departmentCanvas = document.getElementById('departmentChart');
    if (departmentCanvas) {
        const departmentContext = departmentCanvas.getContext('2d');
        new Chart(departmentContext, {
            type: 'doughnut',
            data: {
                labels: ['الموارد البشرية', 'التسويق', 'تكنولوجيا المعلومات', 'المبيعات', 'الإدارة'],
                datasets: [{
                    data: [25, 35, 45, 50, 40],
                    backgroundColor: [
                        '#3498db',
                        '#e74c3c',
                        '#2ecc71',
                        '#f39c12',
                        '#9b59b6'
                    ],
                    borderColor: '#fff',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            font: {
                                size: 12
                            }
                        }
                    }
                }
            }
        });
    }

    // رسم بياني للحضور
    const attendanceCanvas = document.getElementById('attendanceChart');
    if (attendanceCanvas) {
        const attendanceContext = attendanceCanvas.getContext('2d');
        new Chart(attendanceContext, {
            type: 'bar',
            data: {
                labels: ['الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
                datasets: [
                    {
                        label: 'الحاضرون',
                        data: [240, 238, 235, 240, 238],
                        backgroundColor: '#2ecc71'
                    },
                    {
                        label: 'الغائبون',
                        data: [5, 7, 10, 5, 7],
                        backgroundColor: '#e74c3c'
                    }
                ]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
});

// بحث عن الموظفين
const searchBox = document.querySelector('.search-box');
if (searchBox) {
    searchBox.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const tableRows = document.querySelectorAll('.employees-table tbody tr');

        tableRows.forEach(row => {
            const employeeInfo = row.querySelector('.employee-info span');
            if (employeeInfo && employeeInfo.textContent.toLowerCase().includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });
}

// تصفية حسب القسم
const filterSelect = document.querySelector('.filter-select');
if (filterSelect) {
    filterSelect.addEventListener('change', function(e) {
        console.log('تم تغيير الفلتر إلى: ' + e.target.value);
        // هنا يمكن إضافة منطق التصفية
    });
}

// إضافة مستمع للنقر على الصفوف
const tableRows = document.querySelectorAll('.employees-table tbody tr');
tableRows.forEach(row => {
    row.addEventListener('click', function() {
        console.log('تم النقر على الصف');
    });
});

// تحديث الوقت في لوحة التحكم
function updateTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    console.log(`${hours}:${minutes}:${seconds}`);
}

setInterval(updateTime, 1000);

// معالجة الاستجابة والتنبيهات
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    alertDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        background-color: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        border-radius: 4px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;

    document.body.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// إضافة التحقق من النموذج
const formInputs = document.querySelectorAll('.form-group input, .form-group select');
formInputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value.trim() === '') {
            this.style.borderColor = '#e74c3c';
        } else {
            this.style.borderColor = '#bdc3c7';
        }
    });

    input.addEventListener('focus', function() {
        this.style.borderColor = '#3498db';
    });
});

// إضافة وظائف إضافية لتحسين التفاعل
document.addEventListener('DOMContentLoaded', function() {
    // تعيين مستمع الحدث للأزرار
    const buttons = document.querySelectorAll('.btn-action');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const action = this.getAttribute('title');
            console.log(`تنفيذ الإجراء: ${action}`);
        });
    });

    // تفعيل الفرز
    const tableHeaders = document.querySelectorAll('.employees-table th');
    tableHeaders.forEach((header, index) => {
        header.style.cursor = 'pointer';
        header.addEventListener('click', function() {
            console.log(`الفرز بواسطة: ${header.textContent}`);
        });
    });
});

// معالج لطباعة التقارير
function printReport() {
    window.print();
}

// تصدير البيانات إلى CSV
function exportToCSV() {
    const table = document.querySelector('.employees-table');
    let csv = '';
    const rows = table.querySelectorAll('tr');

    rows.forEach(row => {
        const cols = row.querySelectorAll('td, th');
        let rowData = [];
        cols.forEach(col => {
            rowData.push(col.textContent);
        });
        csv += rowData.join(',') + '\n';
    });

    const link = document.createElement('a');
    link.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
    link.download = 'employees.csv';
    link.click();
}

// الكشف عن الحالة المظلمة
function detectDarkMode() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        console.log('وضع مظلم مفعل');
        // يمكن إضافة أنماط مظلمة هنا
    }
}

detectDarkMode();

// تخزين البيانات محلياً
function saveUserPreferences() {
    const preferences = {
        theme: 'light',
        language: 'ar',
        sidebarCollapsed: false
    };
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
}

function loadUserPreferences() {
    const preferences = localStorage.getItem('userPreferences');
    if (preferences) {
        return JSON.parse(preferences);
    }
    return null;
}

// تحميل التفضيلات عند الفتح
window.addEventListener('load', function() {
    const prefs = loadUserPreferences();
    console.log('تحميل التفضيلات:', prefs);
});

// منع إرسال النماذج الافتراضي
const forms = document.querySelectorAll('form');
forms.forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
    });
});

// إضافة تأثير التحميل
function showLoading() {
    const loadingDiv = document.createElement('div');
    loadingDiv.id = 'loading';
    loadingDiv.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
    `;
    loadingDiv.innerHTML = `
        <div style="width: 50px; height: 50px; border: 5px solid #f3f3f3; border-top: 5px solid #3498db; border-radius: 50%; animation: spin 1s linear infinite;"></div>
    `;
    document.body.appendChild(loadingDiv);
}

function hideLoading() {
    const loadingDiv = document.getElementById('loading');
    if (loadingDiv) {
        loadingDiv.remove();
    }
}

// إضافة أسلوب للبار الدوار
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// تسجيل وظائف عامة للوصول العام
window.showAlert = showAlert;
window.showLoading = showLoading;
window.hideLoading = hideLoading;
window.exportToCSV = exportToCSV;
window.printReport = printReport;

console.log('تم تحميل منصة الموارد البشرية بنجاح!');
