const filterButtons = document.querySelectorAll('.filter-btn');
const clearButton = document.getElementById('clear-filters');
const workCards = document.querySelectorAll('.work-card');

const selectedTags = new Set();

function updateWorks(){
  workCards.forEach((card) =>{
    const rawTags = card.dataset.tags || '';
    const cardTags = rawTags.split(' ').filter(Boolean);
    const isMatch = [...selectedTags].every((tag) => cardTags.includes(tag));

    if(isMatch){
      card.classList.remove('is-hidden');
    } else {
      card.classList.add('is-hidden');
    }
  });

  clearButton.disabled = selectedTags.size === 0;
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () =>{
    const tag = button.dataset.filter;

    if(selectedTags.has(tag)){
      selectedTags.delete(tag);
      button.classList.remove('is-active');
    } else {
      selectedTags.add(tag);
      button.classList.add('is-active');
    }
    updateWorks();
  });
});

clearButton.addEventListener('click', () => {
  selectedTags.clear();
  filterButtons.forEach((btn) => btn.classList.remove('is-active'));
  updateWorks();
})