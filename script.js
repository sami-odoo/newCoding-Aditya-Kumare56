const issues = [];
    const form = document.getElementById('issueForm');
    const issueList = document.getElementById('issueList');
    const filter = document.getElementById('filter');

    let map = L.map('map').setView([28.6139, 77.2090], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    function displayIssues() {
      issueList.innerHTML = '';
      issues
        .filter(issue => filter.value === 'All' || issue.category === filter.value)
        .forEach(issue => {
          const div = document.createElement('div');
          div.className = 'issue';
          div.setAttribute('data-category', issue.category);
          div.innerHTML = `
            <strong>${issue.title}</strong>
            <em>${issue.category}</em>
            <p>${issue.description}</p>
          `;
          issueList.appendChild(div);
        });
    }

    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3000);
    }

    form.addEventListener('submit', e => {
      e.preventDefault();
      const title = document.getElementById('title').value;
      const description = document.getElementById('description').value;
      const category = document.getElementById('category').value;
      const button = form.querySelector('button');

      button.disabled = true;
      button.textContent = '⏳ Submitting...';

      navigator.geolocation.getCurrentPosition(pos => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        const issue = { title, description, category, lat, lng };
        issues.push(issue);

        L.marker([lat, lng]).addTo(map)
          .bindPopup(`<b>${title}</b><br>${category}`)
          .openPopup();

        displayIssues();
        showToast('📍 Issue submitted successfully!');
        form.reset();

        button.disabled = false;
        button.textContent = '🚀 Submit Issue';
      }, () => {
        alert('Location permission denied.');
        button.disabled = false;
        button.textContent = '🚀 Submit Issue';
      });
    });

    filter.addEventListener('change', displayIssues);