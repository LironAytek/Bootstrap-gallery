// JS for paginating card rows

document.addEventListener('DOMContentLoaded', function() {
  const cards = Array.from(document.querySelectorAll('.card'));
  const cardsPerPage = 5;
  const pagination = document.querySelector('.pagination');
  let currentPage = 1;
  const totalPages = Math.ceil(cards.length / cardsPerPage);

  function showPage(page) {
    cards.forEach((card, i) => {
      card.style.display = (i >= (page - 1) * cardsPerPage && i < page * cardsPerPage) ? '' : 'none';
    });
    // Update pagination
      const pageItems = pagination.querySelectorAll('.page-item');
      pageItems.forEach((item, idx) => {
        item.classList.remove('active', 'disabled');
        // idx 0: Previous, idx 1..N: pages, idx N+1: Next
        if (idx === page) {
          item.classList.add('active');
        }
        if ((idx === 0 && page === 1) || (idx === pageItems.length - 1 && page === totalPages)) {
          item.classList.add('disabled');
        }
      });
  }

  // Add click listeners
  pagination.addEventListener('click', function(e) {
    if (e.target.classList.contains('page-link')) {
      e.preventDefault(); // Always prevent default scroll
      const text = e.target.textContent.trim();
      if (text === 'Previous' && currentPage > 1) {
        currentPage--;
      } else if (text === 'Next' && currentPage < totalPages) {
        currentPage++;
      } else if (!isNaN(parseInt(text))) {
        currentPage = parseInt(text);
      }
      showPage(currentPage);
    }
  });

  showPage(currentPage);
});