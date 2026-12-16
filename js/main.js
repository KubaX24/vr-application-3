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
      scene.querySelectorAll('[vyber-lokace]').forEach((tlacitko) => {
        var vybrano = tlacitko.components['vyber-lokace'].data.fond === this.data.fond;
        tlacitko.setAttribute('scale', vybrano ? '1.08 1.08 1' : '1 1 1');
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
    var vyberBarvy = () => {
      var omalovanka = this.el.sceneEl.querySelector('#omalovanka').components.omalovanka;
      omalovanka.zvolBarvu(this.data.barva, this.el);
    };
    this.el.addEventListener('dotyk', vyberBarvy);
    this.el.addEventListener('click', vyberBarvy);
  }
});

AFRAME.registerComponent('oblast-omalovanky', {
  schema: {
    barva: { default: '#e74c3c' }
  },
  init: function () {
    this.spravne = false;
    var obarvi = () => {
      var omalovanka = this.el.sceneEl.querySelector('#omalovanka').components.omalovanka;
      omalovanka.vybarvi(this.el, this.data.barva);
    };
    this.el.addEventListener('dotyk', obarvi);
    this.el.addEventListener('click', obarvi);
  }
});

AFRAME.registerComponent('omalovanka', {
  init: function () {
    this.levely = ['#level-balon', '#level-ryba', '#level-kvetina'];
    this.nazvyUrovni = ['BALON', 'RYBA', 'KVETINA'];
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
    this.popisekDalsi = scene.querySelector('#dalsi-popisek');
    this.textStavu = scene.querySelector('#stav');
    this.nazevUrovne = scene.querySelector('#nazev-urovne');
    this.textPostupu = scene.querySelector('#postup');
    this.vzorekBarvy = scene.querySelector('#vzorek-barvy');
    this.vybranaPaleta = scene.querySelector('[paleta-barva]');

    if (this.prvkyUrovni.includes(null) || !this.tlacitkoDalsi || !this.popisekDalsi || !this.textStavu ||
        !this.nazevUrovne || !this.textPostupu || !this.vzorekBarvy || !this.vybranaPaleta) {
      throw new Error('Scéna omalovánek nemá všechny potřebné prvky.');
    }

    this.prvkyUrovni.forEach((uroven, index) => {
      uroven.setAttribute('visible', index === 0);
    });
    this.vzorekBarvy.setAttribute('color', this.aktualniBarva);
    this.vybranaPaleta.setAttribute('scale', '1.25 1.25 1');
    this.aktualizujInformaceUrovne();
    this.tlacitkoDalsi.addEventListener('click', this._dalsiUroven);
    this.popisekDalsi.addEventListener('click', this._dalsiUroven);
    this.aktualizujStav();
  },
  aktualizujInformaceUrovne: function () {
    this.nazevUrovne.setAttribute('value', this.nazvyUrovni[this.aktualniUroven]);
    this.textPostupu.setAttribute(
      'value',
      'MOTIV ' + (this.aktualniUroven + 1) + ' / ' + this.prvkyUrovni.length
    );
  },
  zvolBarvu: function (barva, paleta) {
    this.aktualniBarva = barva;
    this.vybranaPaleta.setAttribute('scale', '1 1 1');
    this.vybranaPaleta = paleta;
    this.vybranaPaleta.setAttribute('scale', '1.25 1.25 1');
    this.vzorekBarvy.setAttribute('color', barva);
    this.textStavu.setAttribute('value', 'Barva vybrana, muzes malovat.');
  },
  vybarvi: function (oblast, spravnaBarva) {
    oblast.setAttribute('color', this.aktualniBarva);
    oblast.components['oblast-omalovanky'].spravne =
      this.aktualniBarva.toLowerCase() === spravnaBarva.toLowerCase();
    this.aktualizujStav();
  },
  jeUrovenHotova: function () {
    if (this.aktualniUroven >= this.prvkyUrovni.length) {
      return false;
    }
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
      this.popisekDalsi.setAttribute('visible', false);
      this.nazevUrovne.setAttribute('value', 'HOTOVO');
      this.textPostupu.setAttribute('value', '3 / 3');
      this.textStavu.setAttribute('value', 'Hotovo! Vsechny obrazky jsou vybarvene.');
      return;
    }

    this.prvkyUrovni[this.aktualniUroven].setAttribute('visible', true);
    this.aktualizujInformaceUrovne();
    this.aktualizujStav();
  }
});
