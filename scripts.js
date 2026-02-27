document.addEventListener('DOMContentLoaded', () => {
    const openModalButtons = document.querySelectorAll('[data-open-modal]');
    const closeModalButtons = document.querySelectorAll('[data-close-modal]');
    const dialogs = document.querySelectorAll('dialog');

    openModalButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const modalId = button.getAttribute('data-open-modal');
            const modal = document.getElementById(modalId);
                modal.showModal(); 
                console.log('ДА')
        });
    });


    closeModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('dialog');
                modal.close(); 
                    console.log('НЕТ')
        });
    });

    dialogs.forEach(dialog => {
        dialog.addEventListener('click', (e) => {
            if (e.target === dialog) {
                dialog.close();
            }
        });
    });
});