// Номер data-project связывает каждую кнопку с соответствующим окном.
document.querySelectorAll('[data-project]').forEach(button => {
  const projectNumber = button.dataset.project;
  const dialog = document.getElementById('project-' + projectNumber);

  button.setAttribute('aria-controls', dialog.id);

  button.addEventListener('click', () => {
    dialog.showModal();
  });
});

// Закрываем окно, только когда нажатие и отпускание происходят на подложке.
document.querySelectorAll('dialog').forEach(dialog => {
  let startedOnBackdrop = false;

  dialog.addEventListener('pointerdown', event => {
    startedOnBackdrop = event.target === dialog;
  });

  dialog.addEventListener('click', event => {
    if (startedOnBackdrop && event.target === dialog) {
      dialog.close();
    }
  });
});
