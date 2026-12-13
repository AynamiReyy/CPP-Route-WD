const examples = [
  'int age = 18; double height = 1.75; bool isStudent = true;',
  'int age; std::cin >> age; std::cout << age;',
  'if (age >= 18) { std::cout << "18+"; } else { std::cout << "Under 18"; }',
  "for (int i = 1; i <= 5; ++i) { std::cout << i << ' '; }",
  'int add(int a, int b) { return a + b; }'
];

function normalize(code) {
  return (code.match(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[^\s]/g) || []).join('');
}
document.querySelectorAll('.check-button').forEach(button => {
  const index = Number(button.dataset.topic) - 1;
  const field = document.getElementById(`code-${index + 1}`);
  button.addEventListener('click', () => {
    const isCorrect = normalize(field.value) === normalize(examples[index]);
    field.setAttribute('aria-invalid', String(!isCorrect));

    if (isCorrect) {
      const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('successModal'));
      modal.show(button);
    }
  });
  field.addEventListener('input', () => field.removeAttribute('aria-invalid'));
});

const successModal = document.getElementById('successModal');
let successTrigger = null;
successModal.addEventListener('show.bs.modal', event => {
  successTrigger = event.relatedTarget;
});
successModal.addEventListener('hidden.bs.modal', () => {
  successTrigger?.focus();
});
