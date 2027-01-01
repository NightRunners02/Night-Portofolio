/* ========== WEBSITE RATING FEATURE ========== */
(() => {
  const ratingForm = document.getElementById('ratingForm');
  const starButtons = document.querySelectorAll('.rating-star-btn');
  const ratingLabel = document.getElementById('ratingSelectedLabel');
  const avgScoreEl = document.getElementById('ratingAverageScore');
  const totalCountEl = document.getElementById('ratingTotalCount');
  const avgStarsEl = document.getElementById('ratingAverageStars');
  const reviewsListEl = document.getElementById('ratingReviewsList');

  if (!ratingForm || starButtons.length === 0) return;

  const STORAGE_KEY = 'night02_website_ratings';
  const LABELS = {
    1: '1 ★ Kurang',
    2: '2 ★ Cukup',
    3: '3 ★ Bagus',
    4: '4 ★ Keren',
    5: '5 ★ Luar Biasa!',
  };

  const FALLBACK_RATINGS = [
    {
      id: 'seed-1',
      name: 'Raka Pratama',
      rating: 5,
      comment: 'Desain neon dan efek glitch-nya keren banget! Navigasi sangat mulus.',
      createdAt: '2026-12-20T10:15:00.000Z',
    },
    {
      id: 'seed-2',
      name: 'Salsa Putri',
      rating: 5,
      comment: 'Suka sama music player mengambangnya, tetap jalan waktu pindah halaman.',
      createdAt: '2026-12-24T14:30:00.000Z',
    },
    {
      id: 'seed-3',
      name: 'Dimas Aditya',
      rating: 4,
      comment: 'Portofolio rapi dan responsif di HP. Detail proyeknya juga jelas.',
      createdAt: '2026-12-28T09:00:00.000Z',
    },
  ];

  let selectedRating = 5;

  function notify(msg, isError = false) {
    if (typeof window.showToast === 'function') {
      window.showToast(msg, isError);
    }
  }

  function paintPicker(activeValue, isHover = false) {
    starButtons.forEach((btn) => {
      const val = Number(btn.dataset.value);
      btn.classList.toggle('selected', !isHover && val <= selectedRating);
      btn.classList.toggle('hovered', isHover && val <= activeValue);
      if (!isHover) {
        btn.classList.remove('hovered');
      }
    });
    if (ratingLabel) {
      ratingLabel.textContent = LABELS[activeValue] || LABELS[selectedRating];
    }
  }

  starButtons.forEach((btn) => {
    const val = Number(btn.dataset.value);
    btn.addEventListener('mouseenter', () => paintPicker(val, true));
    btn.addEventListener('mouseleave', () => paintPicker(selectedRating, false));
    btn.addEventListener('click', () => {
      selectedRating = val;
      paintPicker(selectedRating, false);
    });
  });

  paintPicker(selectedRating, false);

  function computeSummary(list) {
    const total = list.length;
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let sum = 0;

    list.forEach((item) => {
      const s = Number(item.rating);
      if (s >= 1 && s <= 5) {
        counts[s] += 1;
        sum += s;
      }
    });

    const average = total > 0 ? Number((sum / total).toFixed(1)) : 0;
    return { average, total, counts, ratings: list };
  }

  function formatDate(iso) {
    try {
      return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(new Date(iso));
    } catch {
      return 'Baru saja';
    }
  }

  function renderSummary(data) {
    const { average, total, counts, ratings } = data;

    if (avgScoreEl) {
      avgScoreEl.textContent = average.toFixed(1);
    }

    if (totalCountEl) {
      totalCountEl.textContent = `Berdasarkan ${total} ulasan pengunjung`;
    }

    if (avgStarsEl) {
      avgStarsEl.innerHTML = '';
      const rounded = Math.round(average);
      for (let i = 1; i <= 5; i += 1) {
        const icon = document.createElement('i');
        icon.className = i <= rounded ? 'fas fa-star' : 'fas fa-star star-muted';
        avgStarsEl.appendChild(icon);
      }
    }

    for (let star = 1; star <= 5; star += 1) {
      const bar = document.getElementById(`ratingBar${star}`);
      const countEl = document.getElementById(`ratingCount${star}`);
      const count = counts[star] || 0;
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;
      if (bar) bar.style.width = `${pct}%`;
      if (countEl) countEl.textContent = String(count);
    }

    if (reviewsListEl) {
      reviewsListEl.innerHTML = '';
      ratings.slice(0, 6).forEach((item) => {
        const card = document.createElement('article');
        card.className = 'rating-review-card';

        const top = document.createElement('div');
        top.className = 'rating-review-top';

        const reviewer = document.createElement('div');
        reviewer.className = 'rating-reviewer';

        const avatar = document.createElement('div');
        avatar.className = 'rating-avatar';
        avatar.textContent = (item.name || 'A').charAt(0).toUpperCase();

        const meta = document.createElement('div');
        const nameEl = document.createElement('h4');
        nameEl.textContent = item.name || 'Pengunjung';
        const dateEl = document.createElement('span');
        dateEl.textContent = formatDate(item.createdAt);
        meta.appendChild(nameEl);
        meta.appendChild(dateEl);

        reviewer.appendChild(avatar);
        reviewer.appendChild(meta);

        const stars = document.createElement('div');
        stars.className = 'rating-review-stars';
        const score = Number(item.rating) || 5;
        for (let i = 1; i <= 5; i += 1) {
          const sIcon = document.createElement('i');
          sIcon.className = i <= score ? 'fas fa-star' : 'far fa-star';
          stars.appendChild(sIcon);
        }

        top.appendChild(reviewer);
        top.appendChild(stars);

        const comment = document.createElement('p');
        comment.className = 'rating-review-comment';
        comment.textContent = item.comment || '';

        card.appendChild(top);
        card.appendChild(comment);
        reviewsListEl.appendChild(card);
      });
    }
  }

  function readLocalRatings() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore invalid storage
    }
    return [...FALLBACK_RATINGS];
  }

  function writeLocalRatings(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore storage quota errors
    }
  }

  async function loadRatings() {
    try {
      const res = await fetch('/api/ratings');
      if (!res.ok) throw new Error('API unavailable');
      const data = await res.json();
      writeLocalRatings(data.ratings || []);
      renderSummary(data);
    } catch {
      const localList = readLocalRatings();
      renderSummary(computeSummary(localList));
    }
  }

  ratingForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('ratingName');
    const commentInput = document.getElementById('ratingComment');
    const submitBtn = ratingForm.querySelector('button[type="submit"]');

    const name = nameInput ? nameInput.value.trim() : '';
    const comment = commentInput ? commentInput.value.trim() : '';

    if (!name || !comment) {
      notify('Harap isi nama dan ulasan Anda.', true);
      return;
    }

    const originalHtml = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
    submitBtn.disabled = true;

    try {
      const res = await fetch('/api/ratings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, rating: selectedRating, comment }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Gagal menyimpan rating');
      }

      const data = await res.json();
      writeLocalRatings(data.ratings || []);
      renderSummary(data);
      ratingForm.reset();
      selectedRating = 5;
      paintPicker(selectedRating, false);
      notify('Terima kasih atas rating Anda!');
    } catch {
      // Static hosting fallback (e.g. Netlify)
      const current = readLocalRatings();
      const updated = [
        {
          id: `local-${Date.now()}`,
          name,
          rating: selectedRating,
          comment,
          createdAt: new Date().toISOString(),
        },
        ...current,
      ].slice(0, 50);
      writeLocalRatings(updated);
      renderSummary(computeSummary(updated));
      ratingForm.reset();
      selectedRating = 5;
      paintPicker(selectedRating, false);
      notify('Rating Anda tersimpan! Terima kasih!');
    } finally {
      submitBtn.innerHTML = originalHtml;
      submitBtn.disabled = false;
    }
  });

  loadRatings();
})();
