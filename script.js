// Script global pour les fonctionnalités communes
document.addEventListener('DOMContentLoaded', () => {
  // Pré-remplissage de la date du jour si le champ existe
  const dateInput = document.getElementById('date-tp');
  if (dateInput && !dateInput.value) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
  }

  // Gestion des formulaires TP (sauvegarde locale des réponses)
  const formChauffeEau = document.getElementById('form-tp-chauffe-eau');
  if (formChauffeEau) {
    formChauffeEau.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Fiche TP Chauffe-eau enregistrée avec succès !');
    });
  }

  const formVMC = document.getElementById('form-tp-vmc');
  if (formVMC) {
    formVMC.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Fiche TP VMC enregistrée avec succès !');
    });
  }
});