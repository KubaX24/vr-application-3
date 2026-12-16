AFRAME.registerComponent('vyber-lokace', {
  schema: {
    fond: { default: 'paris' }
  },
  init: function () {
    this.el.addEventListener('click', () => {
      var scene = this.el.sceneEl;
      var lokace = ['paris', 'egypt', 'tropics'];
      lokace.forEach((nazev) => {
        scene.querySelector('#kulisa-' + nazev).setAttribute('visible', nazev === this.data.fond);
      });

      var barvyNebe = {
        paris: '#a9d8ff',
        egypt: '#f2d39b',
        tropics: '#82d5d0'
      };
      scene.querySelector('#nebe').setAttribute('color', barvyNebe[this.data.fond]);
    });
  }
});

AFRAME.registerComponent('paleta-barva', {
  schema: {
    barva: { default: '#e74c3c' }
  },
  init: function () {
    this.el.addEventListener('dotyk', () => {
      var omalovanka = this.el.sceneEl.querySelector('#omalovanka').components.omalovanka;
      omalovanka.zvolBarvu(this.data.barva);
    });
  }
});

AFRAME.registerComponent('oblast-omalovanky', {
  schema: {
    barva: { default: '#e74c3c' }
  },
  init: function () {
    this.spravne = false;
    this.el.addEventListener('dotyk', () => {
      var omalovanka = this.el.sceneEl.querySelector('#omalovanka').components.omalovanka;
      omalovanka.vybarvi(this.el, this.data.barva);
    });
  }
});

AFRAME.registerComponent('omalovanka', {
  init: function () {
    this.levely = ['#level-balon', '#level-ryba', '#level-kvetina'];
    this.aktualniUroven = 0;
    this.aktualniBarva = '#e74c3c';
    this._poNacteniSceny = this.nastavScenu.bind(this);
    this._dalsiUroven = this.dalsiUroven.bind(this);

    if (this.el.sceneEl.hasLoaded) {
      this.nastavScenu();
    } else {
      this.el.sceneEl.addEventListener('loaded', this._poNacteniSceny, { once: true });
    }
  },
  nastavScenu: function () {
    var scene = this.el.sceneEl;
    this.prvkyUrovni = this.levely.map(function (selektor) {
      return scene.querySelector(selektor);
    });
    this.tlacitkoDalsi = scene.querySelector('#dalsi');
    this.textStavu = scene.querySelector('#stav');

    if (this.prvkyUrovni.includes(null) || !this.tlacitkoDalsi || !this.textStavu) {
      throw new Error('Scéna omalovánek nemá všechny potřebné prvky.');
    }

    this.prvkyUrovni.forEach((uroven, index) => {
      uroven.setAttribute('visible', index === 0);
    });
    this.tlacitkoDalsi.addEventListener('click', this._dalsiUroven);
    this.aktualizujStav();
  },
  zvolBarvu: function (barva) {
    this.aktualniBarva = barva;
    this.textStavu.setAttribute('value', 'Barva vybrana.');
  },
  vybarvi: function (oblast, spravnaBarva) {
    oblast.setAttribute('color', this.aktualniBarva);
    oblast.components['oblast-omalovanky'].spravne =
      this.aktualniBarva.toLowerCase() === spravnaBarva.toLowerCase();
    this.aktualizujStav();
  },
  jeUrovenHotova: function () {
    var oblasti = this.prvkyUrovni[this.aktualniUroven].querySelectorAll('[oblast-omalovanky]');
    return oblasti.length > 0 && Array.prototype.every.call(oblasti, function (oblast) {
      return oblast.components['oblast-omalovanky'] &&
        oblast.components['oblast-omalovanky'].spravne;
    });
  },
  aktualizujStav: function () {
    this.textStavu.setAttribute(
      'value',
      this.jeUrovenHotova()
        ? 'Spravne! Klikni na Dalsi.'
        : 'Vybarvi obrazek podle predlohy.'
    );
  },
  dalsiUroven: function () {
    if (!this.jeUrovenHotova()) {
      this.textStavu.setAttribute('value', 'Nejdriv oprav barvy podle predlohy.');
      return;
    }

    this.prvkyUrovni[this.aktualniUroven].setAttribute('visible', false);
    this.aktualniUroven += 1;
    if (this.aktualniUroven === this.prvkyUrovni.length) {
      this.tlacitkoDalsi.setAttribute('visible', false);
      this.textStavu.setAttribute('value', 'Hotovo! Vsechny obrazky jsou vybarvene.');
      return;
    }

    this.prvkyUrovni[this.aktualniUroven].setAttribute('visible', true);
    this.aktualizujStav();
  }
});
