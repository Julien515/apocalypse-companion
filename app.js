const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},put=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function tab(id){$$('.panel').forEach(x=>x.classList.toggle('active',x.id===id));$$('nav button').forEach(x=>x.classList.toggle('active',x.dataset.tab===id));window.scrollTo(0,0)}
$$('nav button').forEach(b=>b.onclick=()=>tab(b.dataset.tab));$$('[data-go]').forEach(b=>b.onclick=()=>tab(b.dataset.go));
// Données transcrites et vérifiées sur les pages indiquées du PDF Dark Angels fourni.
const units=[
{id:'da-azrael',name:'Azrael',faction:'Dark Angels',power:7,profile:{M:'6”',CC:'2+',CT:'2+',A:'1',PV:'1',Cd:'7',Sv:'4+'},weapons:[{name:'L’Épée des Secrets',type:'Mêlée',range:'Mêlée',attacks:'Util.',pap:'7+',pac:'8+',abilities:'—'}],abilities:['Heaume du Lion','Maître de Chapitre','Cercle Intérieur','Tacticien Suprême'],factionKeywords:['Imperium','Adeptus Astartes','Dark Angels','Deathwing'],keywords:['Léger','Infanterie','Personnage','Maître de Chapitre','Azrael'],source:'FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 2'},
{id:'da-belial',name:'Belial',faction:'Dark Angels',power:7,profile:{M:'5”',CC:'2+',CT:'2+',A:'1',PV:'1',Cd:'7',Sv:'4+'},weapons:[{name:'L’Épée du Silence',type:'Mêlée',range:'Mêlée',attacks:'Util.',pap:'7+',pac:'8+',abilities:'—'}],abilities:['Frappe en Profondeur','Rites de Bataille','Grand Maître de la Deathwing','Cercle Intérieur'],factionKeywords:['Imperium','Adeptus Astartes','Dark Angels','Deathwing'],keywords:['Léger','Infanterie','Personnage','Grand Master','Terminator','Belial'],source:'FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 3'},
{id:'da-sammael-corvex',name:'Sammael sur Corvex',faction:'Dark Angels',power:8,profile:{M:'14”',CC:'2+',CT:'2+',A:'1',PV:'2',Cd:'7',Sv:'5+'},weapons:[{name:'Canon à Plasma',type:'Lourde',range:'36”',attacks:'1',pap:'7+',pac:'7+',abilities:'Surcharge'},{name:'L’Épée du Corbeau',type:'Mêlée',range:'Mêlée',attacks:'Util.',pap:'7+',pac:'8+',abilities:'—'}],abilities:['Rites de Bataille','Grand Maître de la Ravenwing','Cercle Intérieur'],factionKeywords:['Imperium','Adeptus Astartes','Dark Angels','Ravenwing'],keywords:['Léger','Motard','Personnage','Grand Master','Vol','Sammael'],source:'FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 4'},
{id:'da-sammael-sableclaw',name:'Sammael dans Sableclaw',faction:'Dark Angels',power:13,profile:{M:'16”',CC:'2+',CT:'2+',A:'1',PV:'2',Cd:'7',Sv:'5+'},weapons:[{name:'Canon d’Assaut Jumelé',type:'Lourde',range:'24”',attacks:'4',pap:'6+',pac:'8+',abilities:'—'},{name:'Bolter Lourd Jumelé',type:'Lourde',range:'36”',attacks:'2',pap:'7+',pac:'9+',abilities:'—'},{name:'L’Épée du Corbeau',type:'Mêlée',range:'Mêlée',attacks:'Util.',pap:'7+',pac:'8+',abilities:'—'}],abilities:['Rites de Bataille','Grand Maître de la Ravenwing','Cercle Intérieur'],factionKeywords:['Imperium','Adeptus Astartes','Dark Angels','Ravenwing'],keywords:['Lourd','Véhicule','Personnage','Grand Master','Land Speeder','Vol','Sammael'],source:'FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 5'}
];

// Lot 2 : fiches Dark Angels, pages 32 à 50. Profils et rangs transcrits; détails d’armes/options à vérifier avant validation complète.
const batchDarkAngels = [
  {
    "id": "da-chapter-ancient",
    "name": "Chapter Ancient",
    "faction": "Dark Angels",
    "power": 5,
    "profile": {
      "M": "6”",
      "CC": "3+",
      "CT": "3+",
      "A": "1",
      "PV": "1",
      "Cd": "7",
      "Sv": "6+"
    },
    "weapons": [
      {
        "name": "Armes de Corps à Corps",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [
      "Bannière Chapitrale"
    ],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels"
    ],
    "keywords": [
      "Léger",
      "Infanterie",
      "Personnage",
      "Ancient",
      "Chapter Ancient"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 32",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-deathwing-ancient",
    "name": "Deathwing Ancient",
    "faction": "Dark Angels",
    "power": 5,
    "profile": {
      "M": "5”",
      "CC": "3+",
      "CT": "3+",
      "A": "1",
      "PV": "1",
      "Cd": "6",
      "Sv": "4+"
    },
    "weapons": [
      {
        "name": "Arme Énergétique de Terminator",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [
      "Frappe en Profondeur",
      "Bannière de la Compagnie Deathwing",
      "Cercle Intérieur"
    ],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels",
      "Deathwing"
    ],
    "keywords": [
      "Léger",
      "Infanterie",
      "Personnage",
      "Ancient",
      "Terminator"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 33",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-deathwing-apothecary",
    "name": "Deathwing Apothecary",
    "faction": "Dark Angels",
    "power": 5,
    "profile": {
      "M": "5”",
      "CC": "3+",
      "CT": "3+",
      "A": "1",
      "PV": "1",
      "Cd": "6",
      "Sv": "4+"
    },
    "weapons": [
      {
        "name": "Reductor",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [
      "Frappe en Profondeur",
      "Narthecium",
      "Cercle Intérieur"
    ],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels",
      "Deathwing"
    ],
    "keywords": [
      "Léger",
      "Infanterie",
      "Personnage",
      "Terminator",
      "Apothecary"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 34",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-deathwing-champion",
    "name": "Deathwing Champion",
    "faction": "Dark Angels",
    "power": 5,
    "profile": {
      "M": "5”",
      "CC": "2+",
      "CT": "3+",
      "A": "1",
      "PV": "1",
      "Cd": "6",
      "Sv": "4+"
    },
    "weapons": [
      {
        "name": "Hallebarde de Caliban",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [
      "Frappe en Profondeur",
      "L’Honneur ou la Mort",
      "Cercle Intérieur"
    ],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels",
      "Deathwing"
    ],
    "keywords": [
      "Léger",
      "Infanterie",
      "Personnage",
      "Terminator",
      "Deathwing Champion"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 35",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-deathwing-terminator-squad",
    "name": "Deathwing Terminator Squad",
    "faction": "Dark Angels",
    "power": 11,
    "profile": {
      "M": "5”",
      "CC": "3+",
      "CT": "3+",
      "A": "1 / 2",
      "PV": "2 / 4",
      "Cd": "7",
      "Sv": "4+"
    },
    "weapons": [
      {
        "name": "Bolters Storm",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Armes Énergétiques Deathwing",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Canon d’Assaut",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Lance-missiles Cyclone",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Lance-flammes Lourd",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Autocanon Reaper",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Canon à Plasma",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [
      "Frappe en Profondeur",
      "Cercle Intérieur"
    ],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels",
      "Deathwing"
    ],
    "keywords": [
      "Léger",
      "Infanterie",
      "Terminator",
      "Terminator Squad"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 36",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-deathwing-knights",
    "name": "Deathwing Knights",
    "faction": "Dark Angels",
    "power": 12,
    "profile": {
      "M": "5”",
      "CC": "3+",
      "CT": "3+",
      "A": "1 / 2",
      "PV": "2 / 4",
      "Cd": "7",
      "Sv": "3+"
    },
    "weapons": [
      {
        "name": "Armes de Deathwing Knight",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [
      "Frappe en Profondeur",
      "Cercle Intérieur"
    ],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels",
      "Deathwing"
    ],
    "keywords": [
      "Léger",
      "Infanterie",
      "Terminator",
      "Deathwing Knights"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 37",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-dreadnought",
    "name": "Dreadnought",
    "faction": "Dark Angels",
    "power": 7,
    "profile": {
      "M": "6”",
      "CC": "3+",
      "CT": "3+",
      "A": "2",
      "PV": "2",
      "Cd": "6",
      "Sv": "6+"
    },
    "weapons": [
      {
        "name": "Canon d’Assaut",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Lance-flammes Lourd",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Canon à Plasma Lourd",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Lance-missiles",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Multi-fuseur",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Autocanon Jumelé",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Bolter Lourd Jumelé",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Lance-flammes Lourd Jumelé",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Canon Laser Jumelé",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Bolter Storm",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Pieds Blindés",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Arme de Mêlée de Dreadnought",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels"
    ],
    "keywords": [
      "Lourd",
      "Véhicule",
      "Dreadnought"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 38",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-venerable-dreadnought",
    "name": "Venerable Dreadnought",
    "faction": "Dark Angels",
    "power": 8,
    "profile": {
      "M": "6”",
      "CC": "2+",
      "CT": "2+",
      "A": "2",
      "PV": "2",
      "Cd": "6",
      "Sv": "6+"
    },
    "weapons": [
      {
        "name": "Canon d’Assaut",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Lance-flammes Lourd",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Canon à Plasma Lourd",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Lance-missiles",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Multi-fuseur",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Autocanon Jumelé",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Bolter Lourd Jumelé",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Lance-flammes Lourd Jumelé",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Canon Laser Jumelé",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Bolter Storm",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Pieds Blindés",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Arme de Mêlée de Dreadnought",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [
      "Ignore les Dégâts (6+)"
    ],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels"
    ],
    "keywords": [
      "Lourd",
      "Véhicule",
      "Dreadnought",
      "Venerable Dreadnought"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 39",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-contemptor-dreadnought",
    "name": "Contemptor Dreadnought",
    "faction": "Dark Angels",
    "power": 8,
    "profile": {
      "M": "9”",
      "CC": "2+",
      "CT": "2+",
      "A": "2",
      "PV": "2",
      "Cd": "6",
      "Sv": "5+"
    },
    "weapons": [
      {
        "name": "Canon d’Assaut Modèle Kheres",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Multi-fuseur",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Combi-Bolter",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Arme de Mêlée de Dreadnought",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels"
    ],
    "keywords": [
      "Lourd",
      "Véhicule",
      "Dreadnought",
      "Contemptor Dreadnought"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 40",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-redemptor-dreadnought",
    "name": "Redemptor Dreadnought",
    "faction": "Dark Angels",
    "power": 10,
    "profile": {
      "M": "8”",
      "CC": "3+",
      "CT": "3+",
      "A": "2",
      "PV": "3",
      "Cd": "6",
      "Sv": "6+"
    },
    "weapons": [
      {
        "name": "Lance-flammes Lourd",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Canon Gatling Onslaught Lourd",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Nacelle Lance-roquettes Icarus",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Macro-incinérateur à Plasma",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Canon Gatling Onslaught",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Système d’Armes Défensives",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Poing de Redemptor",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels"
    ],
    "keywords": [
      "Lourd",
      "Véhicule",
      "Dreadnought",
      "Redemptor Dreadnought"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 41",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-ravenwing-ancient",
    "name": "Ravenwing Ancient",
    "faction": "Dark Angels",
    "power": 6,
    "profile": {
      "M": "14”",
      "CC": "3+",
      "CT": "3+",
      "A": "1",
      "PV": "1",
      "Cd": "6",
      "Sv": "5+"
    },
    "weapons": [
      {
        "name": "Serre à Plasma",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Lance-grenades Ravenwing",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Armes de Corps à Corps",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [
      "Bannière de la Ravenwing",
      "Cercle Intérieur"
    ],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels",
      "Ravenwing"
    ],
    "keywords": [
      "Léger",
      "Motard",
      "Personnage",
      "Ancient"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 42",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-ravenwing-apothecary",
    "name": "Ravenwing Apothecary",
    "faction": "Dark Angels",
    "power": 6,
    "profile": {
      "M": "14”",
      "CC": "3+",
      "CT": "3+",
      "A": "1",
      "PV": "1",
      "Cd": "6",
      "Sv": "5+"
    },
    "weapons": [
      {
        "name": "Serre à Plasma",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Lance-grenades Ravenwing",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Armes de Corps à Corps",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [
      "Narthecium",
      "Cercle Intérieur"
    ],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels",
      "Ravenwing"
    ],
    "keywords": [
      "Léger",
      "Motard",
      "Personnage",
      "Apothecary"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 43",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-ravenwing-champion",
    "name": "Ravenwing Champion",
    "faction": "Dark Angels",
    "power": 6,
    "profile": {
      "M": "14”",
      "CC": "2+",
      "CT": "3+",
      "A": "1",
      "PV": "1",
      "Cd": "6",
      "Sv": "5+"
    },
    "weapons": [
      {
        "name": "Lance-grenades Ravenwing",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Serre à Plasma",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Lame Relique",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [
      "L’Honneur ou la Mort",
      "Cercle Intérieur"
    ],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels",
      "Ravenwing"
    ],
    "keywords": [
      "Léger",
      "Motard",
      "Personnage",
      "Ravenwing Champion"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 44",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-aggressor-squad",
    "name": "Aggressor Squad",
    "faction": "Dark Angels",
    "power": 8,
    "profile": {
      "M": "5”",
      "CC": "3+",
      "CT": "3+",
      "A": "1 / 2",
      "PV": "2 / 4",
      "Cd": "6",
      "Sv": "5+"
    },
    "weapons": [
      {
        "name": "Gantelets Boltstorm Automatiques",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Gantelets Flamestorm",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Lance-grenades Fragstorm",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Gantelets d’Aggressor",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels"
    ],
    "keywords": [
      "Léger",
      "Infanterie",
      "Primaris",
      "Mk X Gravis",
      "Aggressor Squad"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 45",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-servitors",
    "name": "Servitors",
    "faction": "Dark Angels",
    "power": 2,
    "profile": {
      "M": "5”",
      "CC": "5+",
      "CT": "5+",
      "A": "1",
      "PV": "1",
      "Cd": "4",
      "Sv": "8+"
    },
    "weapons": [
      {
        "name": "Servobras",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Bolter Lourd",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Multi-fuseur",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Canon à Plasma",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [
      "Blocage Mental"
    ],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels"
    ],
    "keywords": [
      "Léger",
      "Infanterie",
      "Servitors"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 46",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-reiver-squad",
    "name": "Reiver Squad",
    "faction": "Dark Angels",
    "power": 6,
    "profile": {
      "M": "6”",
      "CC": "3+",
      "CT": "3+",
      "A": "1 / 2",
      "PV": "2 / 4",
      "Cd": "6",
      "Sv": "6+"
    },
    "weapons": [
      {
        "name": "Carabines Bolters",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Pistolets Bolters Lourds",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Lames de Reiver",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Armes de Corps à Corps",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [
      "Troupes de Terreur"
    ],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels"
    ],
    "keywords": [
      "Léger",
      "Infanterie",
      "Primaris",
      "Phobos",
      "Reiver Squad"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 47",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-scout-bike-squad",
    "name": "Scout Bike Squad",
    "faction": "Dark Angels",
    "power": 7,
    "profile": {
      "M": "16”",
      "CC": "3+",
      "CT": "3+",
      "A": "1 / 2 / 3",
      "PV": "1 / 2 / 3",
      "Cd": "6",
      "Sv": "7+"
    },
    "weapons": [
      {
        "name": "Bolters Jumelés",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Armes de Corps à Corps",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels"
    ],
    "keywords": [
      "Léger",
      "Motard",
      "Scout Bike Squad"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 48",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-assault-squad",
    "name": "Assault Squad",
    "faction": "Dark Angels",
    "power": 3,
    "profile": {
      "M": "6”",
      "CC": "3+",
      "CT": "3+",
      "A": "1 / 2",
      "PV": "1 / 2",
      "Cd": "6",
      "Sv": "6+"
    },
    "weapons": [
      {
        "name": "Pistolets Bolters",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Épées Tronçonneuses",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Eviscerator",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels"
    ],
    "keywords": [
      "Léger",
      "Infanterie",
      "Assault Squad"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 49",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  },
  {
    "id": "da-inceptor-squad",
    "name": "Inceptor Squad",
    "faction": "Dark Angels",
    "power": 11,
    "profile": {
      "M": "10”",
      "CC": "3+",
      "CT": "3+",
      "A": "1 / 2",
      "PV": "2 / 4",
      "Cd": "6",
      "Sv": "5+"
    },
    "weapons": [
      {
        "name": "Bolters d’Assaut",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Exterminateurs à Plasma",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      },
      {
        "name": "Armes de Corps à Corps",
        "type": "À vérifier sur fiche",
        "range": "—",
        "attacks": "—",
        "pap": "—",
        "pac": "—",
        "abilities": "—"
      }
    ],
    "abilities": [
      "Frappe en Profondeur"
    ],
    "factionKeywords": [
      "Imperium",
      "Adeptus Astartes",
      "Dark Angels"
    ],
    "keywords": [
      "Léger",
      "Infanterie",
      "Vol",
      "Réacteur Dorsal",
      "Primaris",
      "Mk X Gravis",
      "Inceptor Squad"
    ],
    "source": "FRE Apoc_Datasheet_Dark_Angels_web.pdf, p. 50",
    "dataStatus": "profil transcrit; détails d’armes/options à compléter"
  }
];
units.push(...batchDarkAngels);
// Import des fiches extraites des 40 PDF fournis. Les fiches déjà transcrites manuellement restent prioritaires.
const knownUnits=new Set(units.map(u=>(u.faction+'|'+u.name).toLowerCase()));
for(const u of pdfCatalogue){const key=(u.faction+'|'+u.name).toLowerCase();if(!knownUnits.has(key)){units.push(u);knownUnits.add(key)}}
const factionFilter=$('#unitFaction');
[...new Set(units.map(u=>u.faction))].sort((a,b)=>a.localeCompare(b,'fr')).forEach(f=>{const o=document.createElement('option');o.value=f;o.textContent=f;factionFilter.appendChild(o)});

let armies=get('ac_armies',[]),rules=get('ac_rules',[]),turn=get('ac_turn',1),done=get('ac_done',[]),notes=get('ac_notes','');
armies=armies.map((a,i)=>({...a,id:a.id||`army-${i}-${Date.now()}`,units:Array.isArray(a.units)?a.units:[]}));put('ac_armies',armies);
const phases=[['Initiative','Déterminer l’initiative du tour'],['Ordres','Donner les ordres aux détachements'],['Action','Résoudre les actions des unités'],['Dégâts','Résoudre les dégâts et leurs effets']];
function renderArmyTarget(){const sel=$('#armyTarget');if(!sel)return;sel.innerHTML=armies.length?armies.map(a=>`<option value="${esc(a.id)}">${esc(a.name)} — ${esc(a.faction)}</option>`).join(''):'<option value="">Créez d’abord une armée</option>'}
function renderArmies(){const el=$('#armyList');el.innerHTML=armies.length?armies.map((a,i)=>`<div class="item armyitem"><strong>${esc(a.name)}</strong><small>${esc(a.faction)} · ${a.units.length} unité(s) · ${a.units.reduce((n,u)=>n+(u.power||0),0)} points de puissance</small>${a.units.length?`<div class="unitinarmy">${a.units.map((u,j)=>`<div>${esc(u.name)} <small>(${u.power} PR)</small><button class="textbutton" data-del-unit="${i}:${j}">Retirer</button></div>`).join('')}</div>`:''}<button class="secondary" style="margin-top:9px" data-del-army="${i}">Supprimer l’armée</button></div>`).join(''):'<p class="notice">Aucune armée enregistrée pour le moment.</p>';
$$('[data-del-army]').forEach(b=>b.onclick=()=>{armies.splice(+b.dataset.delArmy,1);put('ac_armies',armies);renderArmies();renderArmyTarget()});
$$('[data-del-unit]').forEach(b=>b.onclick=()=>{const [i,j]=b.dataset.delUnit.split(':').map(Number);armies[i].units.splice(j,1);put('ac_armies',armies);renderArmies()});renderArmyTarget()}
function renderRules(){$('#ruleList').innerHTML=rules.map((r,i)=>`<div class="item"><strong>${esc(r.title)}</strong><small>${esc(r.text)}</small><button class="secondary" style="float:right;padding:6px 9px" data-del-rule="${i}">Supprimer</button></div>`).join('');$$('[data-del-rule]').forEach(b=>b.onclick=()=>{rules.splice(+b.dataset.delRule,1);put('ac_rules',rules);renderRules()})}
function renderUnits(){const q=($('#unitSearch')?.value||'').trim().toLowerCase();const faction=$('#unitFaction')?.value||'Toutes';const filtered=units.filter(u=>(faction==='Toutes'||u.faction===faction)&&(!q||[u.name,u.faction,...u.keywords,...u.factionKeywords].join(' ').toLowerCase().includes(q)));$('#unitCount').textContent=`${filtered.length} fiche(s) affichée(s) · ${units.length} fiche(s) indexée(s)`;$('#unitList').innerHTML=filtered.length?filtered.map(u=>`<article class="unitcard"><div class="unithead"><div><span class="eyebrow">${esc(u.faction)} · ${u.power} PR</span><h3>${esc(u.name)}</h3></div><button class="primary addunit" data-add-unit="${u.id}">Ajouter</button></div><div class="profilegrid">${Object.entries(u.profile).map(([k,v])=>`<div><small>${k}</small><b>${esc(v)}</b></div>`).join('')}</div><details><summary>Armes, aptitudes et mots-clés</summary><div class="detailbody"><h4>Armes structurées</h4>${u.weapons.length?u.weapons.map(w=>`<div class="weapon"><b>${esc(w.name)}</b><small>${esc(w.type)} · ${esc(w.range)} · A ${esc(w.attacks)} · PAp ${esc(w.pap)} · PAc ${esc(w.pac)} · ${esc(w.abilities)}</small></div>`).join(''):'<p>Voir le texte source ci-dessous.</p>'}<h4>Aptitudes (noms)</h4><p>${u.abilities.map(esc).join(' · ')}</p><h4>Mots-clés de faction</h4><p>${u.factionKeywords.map(esc).join(', ')}</p><h4>Mots-clés</h4><p>${u.keywords.map(esc).join(', ')}</p>${u.sourceText?`<h4>Transcription intégrale de la fiche PDF</h4><pre class="sourcetext">${esc(u.sourceText)}</pre>`:''}<small class="source">Source : ${esc(u.source)}</small><small class="source">${esc(u.dataStatus||'Fiche transcrite manuellement')}</small></div></details></article>`).join(''):'<p class="notice">Aucune fiche ne correspond. Le catalogue est encore en cours d’indexation.</p>';
$$('[data-add-unit]').forEach(b=>b.onclick=()=>{const target=$('#armyTarget')?.value;const army=armies.find(a=>a.id===target);if(!army){alert('Créez d’abord une armée dans l’onglet Armées.');tab('armies');return}const u=units.find(x=>x.id===b.dataset.addUnit);army.units.push({id:u.id,name:u.name,power:u.power});put('ac_armies',armies);renderArmies();alert(`${u.name} ajouté à ${army.name}.`)})}
function renderBattle(){$('#turnNum').textContent=turn;$('#phases').innerHTML=phases.map(([name,desc],i)=>`<label class="phase ${done.includes(i)?'done':''}"><input type="checkbox" data-phase="${i}" ${done.includes(i)?'checked':''}><span>${name}<small>${desc}</small></span></label>`).join('');$$('[data-phase]').forEach(c=>c.onchange=()=>{let n=+c.dataset.phase;done=c.checked?[...new Set([...done,n])]:done.filter(x=>x!==n);put('ac_done',done);renderBattle()})}
$('#saveArmy').onclick=()=>{let name=$('#armyName').value.trim();if(!name){alert('Donnez un nom à votre armée.');return}armies.push({id:`army-${Date.now()}`,name,faction:$('#faction').value,units:[]});put('ac_armies',armies);$('#armyName').value='';renderArmies()};
$('#saveRule').onclick=()=>{let title=$('#ruleTitle').value.trim(),text=$('#ruleText').value.trim();if(!title||!text){alert('Renseignez le titre et le contenu.');return}rules.push({title,text});put('ac_rules',rules);$('#ruleTitle').value='';$('#ruleText').value='';renderRules()};
$('#nextTurn').onclick=()=>{turn++;done=[];put('ac_turn',turn);put('ac_done',done);renderBattle()};$('#prevTurn').onclick=()=>{turn=Math.max(1,turn-1);done=[];put('ac_turn',turn);put('ac_done',done);renderBattle()};$('#battleNotes').value=notes;$('#saveNotes').onclick=()=>{notes=$('#battleNotes').value;put('ac_notes',notes);alert('Notes enregistrées sur cet appareil.')};
$('#unitSearch').oninput=renderUnits;$('#unitFaction').onchange=renderUnits;
renderArmies();renderRules();renderUnits();renderBattle();if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js'));
