(() => {
  const map = document.querySelector('.route-map');
  const panel = document.getElementById('station-panel');
  const hint = document.getElementById('route-hint');
  const closeBtn = document.getElementById('station-panel-close');
  if (!map || !panel) return;

  const stations = Array.from(map.querySelectorAll('.station'));
  const panelBodies = Array.from(panel.querySelectorAll('.station-panel-body'));
  const filterButtons = Array.from(document.querySelectorAll('.legend-cell--action'));
  const routeElements = Array.from(map.querySelectorAll('[data-routes]'));

  let selectedStation = null;
  let activeFilter = null;

  function setStation(stationId) {
    selectedStation = selectedStation === stationId ? null : stationId;

    stations.forEach((station) => {
      const isSelected = station.dataset.station === selectedStation;
      station.classList.toggle('is-selected', isSelected);
      station.setAttribute('aria-pressed', String(isSelected));
    });

    panelBodies.forEach((body) => {
      body.hidden = body.dataset.panel !== selectedStation;
    });

    const isOpen = Boolean(selectedStation);
    panel.hidden = !isOpen;
    if (isOpen) {
      panel.classList.remove('is-entering');
      // 重新触发入场动画
      void panel.offsetWidth;
      panel.classList.add('is-entering');
    }
    if (hint) {
      hint.classList.toggle('is-hidden', isOpen);
    }
  }

  function applyFilter(filterName) {
    activeFilter = activeFilter === filterName ? null : filterName;

    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === activeFilter;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    map.classList.toggle('is-filtered', Boolean(activeFilter));

    routeElements.forEach((element) => {
      const routes = (element.dataset.routes || '').split(/\s+/);
      const isDim = Boolean(activeFilter) && !routes.includes(activeFilter);
      element.classList.toggle('is-dim', isDim);
    });
  }

  stations.forEach((station) => {
    station.addEventListener('click', () => {
      setStation(station.dataset.station);
    });

    station.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        setStation(station.dataset.station);
      }
    });
  });

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      applyFilter(button.dataset.filter);
    });
  });

  closeBtn?.addEventListener('click', () => {
    if (selectedStation) {
      setStation(selectedStation);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (selectedStation) {
      setStation(selectedStation);
    } else if (activeFilter) {
      applyFilter(activeFilter);
    }
  });
})();
