function openWaModal() {
    document.getElementById('waModal').style.display = 'flex';
}

function closeWaModal() {
    document.getElementById('waModal').style.display = 'none';
}

function sendToWhatsapp() {
    const name = document.getElementById('clientName').value.trim();
    const goal = document.getElementById('clientGoal').value;

    if (name === "" || goal === "") {
        alert("من فضلك اكتب اسمك واختر هدفك الأول يا بطل!");
        return;
    }

    const phone = "201130569656";
    const message = السلام عليكم كوتش 💪%0Aمعاك الكلاينت: *${name}*%0Aوهدفي التدريبي: *${goal}*%0Aوجاي من الموقع ومحتاج أبدأ معاك.;

    window.open(https://wa.me/${phone}?text=${message}, '_blank');
    closeWaModal();
    document.getElementById('clientName').value = '';
    document.getElementById('clientGoal').selectedIndex = 0;
}







