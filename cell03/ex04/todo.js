$(document).ready(function() {
    const $list = $('#ft_list');

    // โหลดรายการจาก Cookie เมื่อเปิดหน้าเว็บ
    const todoCookie = document.cookie
        .split('; ')
        .find(row => row.startsWith('todos='));
    
    if (todoCookie) {
        const items = JSON.parse(decodeURIComponent(todoCookie.split('=')[1]));
        items.reverse().forEach(text => addTodo(text, false));
    }

    // ปุ่มสร้างรายการใหม่
    $('#newBtn').on('click', function() {
        const text = prompt("Enter a new TO DO:");
        if (text && text.trim() !== "") {
            addTodo(text.trim(), true);
        }
    });

    // ฟังก์ชันเพิ่มรายการไว้บนสุด + ตั้งค่าการลบ
    function addTodo(text, save) {
        const $div = $('<div></div>').text(text);
        
        $div.on('click', function() {
            if (confirm("Do you want to remove this TO DO?")) {
                $div.remove();
                saveCookies();
            }
        });

        $list.prepend($div); // แทรกไว้บนสุดของ list
        if (save) saveCookies();
    }

    // ฟังก์ชันบันทึกรายการทั้งหมดลง Cookie
    function saveCookies() {
        const items = $list.children().map(function() {
            return $(this).text();
        }).get();
        
        document.cookie = "todos=" + encodeURIComponent(JSON.stringify(items)) + "; path=/; max-age=31536000";
    }
});
