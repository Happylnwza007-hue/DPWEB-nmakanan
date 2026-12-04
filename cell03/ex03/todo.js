const list = document.getElementById('ft_list');
const newBtn = document.getElementById('newBtn');

// โหลดรายการจาก Cookie เมื่อเปิดหน้าเว็บ
window.onload = function() {
    const cookies = document.cookie.split('; ');
    const todoCookie = cookies.find(row => row.startsWith('todos='));
    if (todoCookie) {
        const items = JSON.parse(decodeURIComponent(todoCookie.split('=')[1]));
        items.reverse().forEach(text => addTodo(text, false));
    }
};

// ปุ่มสร้างรายการใหม่
newBtn.onclick = function() {
    const text = prompt("Enter a new TO DO:");
    if (text && text.trim() !== "") {
        addTodo(text.trim(), true);
    }
};

// ฟังก์ชันเพิ่มรายการไว้บนสุด + ตั้งค่าการลบ
function addTodo(text, save) {
    const div = document.createElement('div');
    div.textContent = text;
    
    div.onclick = function() {
        if (confirm("Do you want to remove this TO DO?")) {
            div.remove();
            saveCookies();
        }
    };

    list.prepend(div); // แทรกไว้บนสุดของ list
    if (save) saveCookies();
}

// ฟังก์ชันบันทึกรายการทั้งหมดลง Cookie
function saveCookies() {
    const items = Array.from(list.children).map(div => div.textContent);
    document.cookie = "todos=" + encodeURIComponent(JSON.stringify(items)) + "; path=/; max-age=31536000";
}
