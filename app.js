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
const loadedPdfCatalogue = Array.isArray(window.pdfCatalogue) ? window.pdfCatalogue : null;
if (!loadedPdfCatalogue || loadedPdfCatalogue.length === 0) {
  console.error('Catalogue PDF absent : catalogue-pdf.js ne s’est pas chargé.');
  const count = $('#unitCount');
  if (count) count.textContent = 'Erreur : catalogue des factions non chargé. Rechargez la page ; si le problème persiste, vérifiez que catalogue-pdf.js est bien publié à la racine du site.';
}
const knownUnits=new Set(units.map(u=>(u.faction+'|'+u.name).toLowerCase()));
for(const u of (loadedPdfCatalogue || [])){const key=(u.faction+'|'+u.name).toLowerCase();if(!knownUnits.has(key)){units.push(u);knownUnits.add(key)}}
const factionFilter=$('#unitFaction');
[...new Set(units.map(u=>u.faction))].sort((a,b)=>a.localeCompare(b,'fr')).forEach(f=>{const o=document.createElement('option');o.value=f;o.textContent=f;factionFilter.appendChild(o)});

let armies=get('ac_armies',[]),rules=get('ac_rules',[]),turn=get('ac_turn',1),done=get('ac_done',[]),notes=get('ac_notes','');
/* Protection contre les anciennes sauvegardes locales mal formées. */
if(!Array.isArray(armies)) armies=[];
if(!Array.isArray(rules)) rules=[];
if(!Array.isArray(done)) done=[];
if(!Number.isFinite(Number(turn)) || Number(turn)<1) turn=1;
if(typeof notes!=='string') notes=String(notes??'');

let battleArmyId=get('ac_battle_army','');
let orderLog=get('ac_order_log',{});
const phases=[['Initiative','Déterminer l’initiative du tour'],['Ordres','Donner les ordres aux détachements'],['Action','Résoudre les actions des unités'],['Dégâts','Résoudre les dégâts et leurs effets']];
const roleNames=['QG','Troupes','Élite','Attaque rapide','Soutien','Aéronef','Fortification','Seigneur des Batailles','Transport assigné'];
const detachmentTypes={
 'bataillon':{name:'Détachement de Bataillon',kind:'base',sameFaction:true,roles:{'QG':[0,3],'Troupes':[3,6],'Élite':[0,6],'Attaque rapide':[0,3],'Soutien':[0,3]},bonus:'Aptitude de faction ; les unités Troupes gagnent Objectif Sécurisé.'},
 'fer-de-lance':{name:'Détachement de Fer de Lance',kind:'base',sameFaction:true,roles:{'QG':[0,2],'Troupes':[0,3],'Élite':[0,2],'Attaque rapide':[0,2],'Soutien':[3,6]},bonus:'Aptitude de faction.'},
 'eclaireurs':{name:'Détachement d’Éclaireurs',kind:'base',sameFaction:true,roles:{'QG':[0,2],'Troupes':[0,3],'Élite':[0,2],'Attaque rapide':[3,6],'Soutien':[0,2]},bonus:'Aptitude de faction.'},
 'avant-garde':{name:'Détachement d’Avant-garde',kind:'special',roles:{'QG':[0,2],'Troupes':[0,3],'Élite':[3,6],'Attaque rapide':[0,2],'Soutien':[0,2]},sameFaction:true,bonus:'Aptitude de faction.'},
 'patrouille':{name:'Détachement de Patrouille',kind:'special',roles:{'QG':[0,2],'Troupes':[1,3],'Élite':[0,2],'Attaque rapide':[0,2],'Soutien':[0,2]},sameFaction:true,bonus:'Aptitude de faction si le détachement comprend au moins 3 unités.'},
 'escadrille':{name:'Détachement d’Escadrille',kind:'special',roles:{'Aéronef':[1,5]},sameFaction:true,orderOnly:'avance',bonus:'Aptitude de faction si le détachement comprend au moins 3 unités.'},
 'super-lourd':{name:'Détachement Super-lourd',kind:'special',roles:{'Seigneur des Batailles':[3,5]},sameFaction:true,bonus:'Aptitude de faction.'},
 'etat-major':{name:'Détachement d’État-major suprême',kind:'special',roles:{'QG':[3,5],'Élite':[0,1],'Seigneur des Batailles':[0,1]},sameFaction:true,unique:true,bonus:'Aptitude de faction. Le Maître de Guerre doit être une unité de ce détachement.'},
 'fortifications':{name:'Détachement de Réseau de fortifications',kind:'special',roles:{'Fortification':[1,3]},orderOnly:'tir',bonus:'Aucun bonus indiqué.'},
 'auxiliaire-super-lourd':{name:'Détachement Auxiliaire super-lourd',kind:'special',roles:{'Seigneur des Batailles':[1,1]},bonus:'Aucun bonus de commandement.'},
 'ad-hoc':{name:'Détachement Ad Hoc',kind:'special',roles:{},unique:true,bonus:'Aucun bonus de commandement. Son commandant ne peut jamais devenir Maître de Guerre.'}
};
const factionAbilities={
 'Adepta Sororitas':{name:'Martyre',text:'Chaque fois qu’une unité PERSONNAGE ADEPTA SORORITAS de ce Détachement est détruite, générez 1 Atour de Commandement.'},
 'Adeptus Astartes':{name:'Et Ils ne Connaîtront pas la Peur',text:'Relancez les tests de Moral ratés des unités ADEPTUS ASTARTES de ce Détachement.'},
 'Adeptus Custodes':{name:'Élus de l’Empereur',text:'Les unités ADEPTUS CUSTODES de ce Détachement ne subissent pas de malus pour avoir subi des dégâts critiques.'},
 'Adeptus Mechanicus':{name:'Bénédictions de l’Omnimessie',text:'Relancez les jets de sauvegarde de 1 effectués pour les unités ADEPTUS MECHANICUS de ce Détachement.'},
 'Astra Militarum':{name:'Commandement Verbal',text:'Les unités ASTRA MILITARUM de ce Détachement peuvent utiliser la caractéristique de Commandement de leur Commandant au lieu de la leur.'},
 'Asuryani':{name:'Transe Guerrière',text:'Lorsque vous exécutez un ordre Assaut, après avoir effectué une action de Mouvement avec toutes les unités de ce Détachement souhaitées, les unités ASURYANI de ce Détachement peuvent effectuer une action de Tir à la place d’une action de Combat, mais ne peuvent dans ce cas attaquer qu’avec des Armes Légères.'},
 'Drukhari':{name:'La Puissance par la Souffrance',text:'Les unités DRUKHARI de ce Détachement ont l’aptitude Ignore les Dégâts (6+).'},
 'Genestealer Cults':{name:'Embuscade du Culte',text:'Les unités GENESTEALER CULTS LÉGÈRES de ce Détachement ont l’aptitude Frappe en Profondeur. De plus, chaque fois qu’une unité GENESTEALER CULTS LÉGÈRE de ce Détachement effectue une action de Mouvement, elle peut se replier dans l’ombre au lieu d’effectuer un mouvement : retirez-la du champ de bataille et placez-la en Réserves Tactiques. Jusqu’à D3 pions Dégâts peuvent lui être retirés et elle peut être replacée sur le champ de bataille lors d’un tour suivant. Une unité ne peut pas se replier dans l’ombre au tour où elle est placée sur le champ de bataille, ni si elle est en contact socle à socle avec une unité ennemie, ni tant qu’il y a au moins 1 pion Explosion à côté d’elle. Les unités en Réserves Tactiques suite à un repli dans l’ombre comptent comme détruites si elles ne sont pas arrivées à la fin de la bataille, plutôt qu’à la fin du 4e tour.'},
 'Harlequins':{name:'Champs Dominos',text:'Soustrayez 1 aux jets de touche des attaques qui ciblent les unités HARLEQUINS de ce Détachement.'},
 'Heretic Astartes':{name:'Que Brûle la Galaxie',text:'Relancez les jets de blessure de 1 pour les attaques effectuées par les unités HERETIC ASTARTES de ce Détachement.'},
 'Imperial Knights':{name:'Lances de Knights',text:'Une unité IMPERIAL KNIGHTS de ce Détachement devient un PERSONNAGE, et est ainsi un SEIGNEUR DE GUERRE si elle est le Commandant du Détachement. De plus, cette unité a un Trait de Maître de Guerre même si elle n’est pas votre Maître de Guerre (si l’unité est votre Maître de Guerre, alors elle a 2 Traits de Maître de Guerre – relancez les doublons lorsque vous les déterminez).'},
 'Legiones Daemonica':{name:'Invulnérabilité Démoniaque',text:'Chaque fois que vous résolvez des dégâts pour une unité LEGIONES DAEMONICA de ce Détachement, vous pouvez jeter un D12 pour un des jets de sauvegarde de cette unité au lieu d’un D6.'},
 'Nécrons':{name:'Métal Vivant',text:'Au début de chaque tour, jetez un D6 pour chaque pion Dégâts à côté de chaque unité NÉCRONS de ce Détachement ; pour chaque jet de 5+, retirez 1 pion Dégât de l’unité pour laquelle vous jetez le dé.'},
 'Orks':{name:'Waaagh!',text:'Chaque fois que vous obtenez un jet de touche non modifié de 6+ pour une attaque effectuée par une unité ORKS de ce Détachement, vous pouvez aussitôt effectuer 1 attaque additionnelle sur la même cible en utilisant la même arme (cette attaque additionnelle ne peut pas en générer d’autres).'},
 'Questor Traitoris':{name:'Cours Déchues',text:'1 unité QUESTOR TRAITORIS de ce Détachement devient un PERSONNAGE, et est ainsi un SEIGNEUR DE GUERRE si elle est le Commandant du Détachement. De plus, cette unité a un Trait de Maître de Guerre même si elle n’est pas votre Maître de Guerre (si l’unité est votre Maître de Guerre, alors elle a 2 Traits de Maître de Guerre – relancez les doublons lorsque vous les déterminez).'},
 'T’au Empire':{name:'Pour le Bien Suprême',text:'Si ce Détachement exécute un ordre Tir Ajusté, alors jusqu’à la fin du tour, les unités T’AU EMPIRE de ce Détachement peuvent quand même effectuer une action de Tir si les unités ennemies sont en contact socle à socle avec elles, et elles peuvent cibler les unités ennemies en contact socle à socle avec les unités T’AU EMPIRE amies de ce Détachement. Toutefois, si elles font l’un ou l’autre, soustrayez 1 aux jets de touche pour les attaques effectuées par ces unités en résolvant ces attaques.'},
 'Flottes Ruches Tyranides':{name:'Synapse',text:'Les unités FLOTTE RUCHE TYRANIDES de ce Détachement réussissent leurs tests de Moral automatiquement tant qu’elles sont à 12” ou moins d’une unité SYNAPSE amie.'}
};
const factionAliases={'Adepta Sororitas':'Adepta Sororitas','Adeptus Astartes':'Adeptus Astartes','Dark Angels':'Adeptus Astartes','Space Marines':'Adeptus Astartes','Astra Militarum':'Astra Militarum','Adeptus Mechanicus':'Adeptus Mechanicus','Adeptus Custodes':'Adeptus Custodes','Heretic Astartes':'Heretic Astartes','Chaos Space Marines':'Heretic Astartes','Necrons':'Nécrons','T’au Empire':"T’au Empire",'Tau Empire':"T’au Empire",'Imperial Knights':'Imperial Knights','Chaos Knights':'Questor Traitoris'};
function abilityForFaction(f){return factionAbilities[factionAliases[f]||f]||null}
function saveArmies(){put('ac_armies',armies)}
// Migration douce : les anciennes unités restent dans l'armée mais sont signalées comme non affectées.
armies=armies.map((a,i)=>{const x={...a,id:a.id||`army-${i}-${Date.now()}`,detachments:Array.isArray(a.detachments)?a.detachments:[],unassignedUnits:Array.isArray(a.unassignedUnits)?a.unassignedUnits:[]};if(Array.isArray(a.units)&&a.units.length)x.unassignedUnits.push(...a.units.map(u=>({...u,role:u.role||'À définir'})));delete x.units;return x});saveArmies();
function totalPower(list){return list.reduce((n,u)=>n+(Number(u.power)||0),0)}
function detName(d){return d.customName||detachmentTypes[d.type]?.name||'Détachement'}
function getArmy(id){return armies.find(a=>a.id===id)}
function getDetachment(army,id){return army?.detachments.find(d=>d.id===id)}
function allArmyUnits(a){return [...a.detachments.flatMap(d=>d.units||[]),...(a.unassignedUnits||[])]}
function renderArmyTarget(){const sel=$('#armyTarget');if(sel)sel.innerHTML=armies.length?armies.map(a=>`<option value="${esc(a.id)}">${esc(a.name)} — ${esc(a.faction)}</option>`).join(''):'<option value="">Créez d’abord une armée</option>';renderDetachmentTarget()}
function renderDetachmentTarget(){const army=getArmy($('#armyTarget')?.value)||armies[0];const sel=$('#detachmentTarget');if(sel)sel.innerHTML=army?.detachments.length?army.detachments.map(d=>`<option value="${esc(d.id)}">${esc(detName(d))}</option>`).join(''):'<option value="">Créez d’abord un détachement</option>'}
function renderDetachmentSelectors(){const armySel=$('#detachmentArmy'),parentSel=$('#parentDetachment');if(armySel)armySel.innerHTML=armies.length?armies.map(a=>`<option value="${esc(a.id)}">${esc(a.name)}</option>`).join(''):'<option value="">Créez d’abord une armée</option>';renderParentDetachment()}
function renderParentDetachment(){const a=getArmy($('#detachmentArmy')?.value)||armies[0],sel=$('#parentDetachment');if(!sel)return;const bases=(a?.detachments||[]).filter(d=>detachmentTypes[d.type]?.kind==='base');sel.innerHTML=bases.length?bases.map(d=>`<option value="${esc(d.id)}">${esc(detName(d))}</option>`).join(''):'<option value="">Ajoutez d’abord un détachement de base</option>'}
function validateDetachment(a,d){const t=detachmentTypes[d.type],issues=[];if(!t)return ['Type de détachement inconnu'];const counts={};for(const r of roleNames)counts[r]=(d.units||[]).filter(u=>u.role===r).length;for(const [r,range] of Object.entries(t.roles)){if(counts[r]<range[0])issues.push(`${r} : ${counts[r]}/${range[0]} minimum`);if(counts[r]>range[1])issues.push(`${r} : ${counts[r]}/${range[1]} maximum`)}if(t.sameFaction){const wrong=(d.units||[]).filter(u=>u.faction&&u.faction!==a.faction&&!((u.factionKeywords||[]).includes(a.faction)));if(wrong.length)issues.push('Les unités doivent être de la même faction que le détachement.');}if(t.unique&&a.detachments.filter(x=>x.type===d.type).length>1)issues.push('Un seul exemplaire de ce détachement est autorisé par armée.');if(t.kind==='special'){const parent=getDetachment(a,d.parentId);if(!parent||detachmentTypes[parent.type]?.kind!=='base')issues.push('Ce détachement spécial doit être rattaché à un détachement de base.');else{const linked=a.detachments.filter(x=>x.parentId===d.parentId&&detachmentTypes[x.type]?.kind==='special').length;if(linked>3)issues.push('Maximum de trois détachements spéciaux par détachement de base.');}}return issues}
function renderArmies(){const el=$('#armyList');if(!el)return;el.innerHTML=armies.length?armies.map(a=>{const unitsIn=allArmyUnits(a),armyPower=totalPower(unitsIn);return `<article class="item armyitem"><div class="unithead"><div><strong>${esc(a.name)}</strong><small>${esc(a.faction)} · ${unitsIn.length} unité(s) · ${armyPower} PR</small></div><button class="textbutton" data-del-army="${esc(a.id)}">Supprimer</button></div><div class="unitinarmy"><strong>Détachements (${a.detachments.length})</strong>${a.detachments.length?a.detachments.map(d=>{const t=detachmentTypes[d.type],issues=validateDetachment(a,d),ab=abilityForFaction(a.faction),orderName=({avance:'Avance',assaut:'Assaut',tir:'Tir Ajusté'})[d.order]||'Non défini';return `<div class="card"><div class="unithead"><div><strong>${esc(detName(d))}</strong><small>${(d.units||[]).length} unité(s) · ${totalPower(d.units||[])} PR · Ordre : ${orderName}</small></div><button class="textbutton" data-del-det="${esc(a.id)}:${esc(d.id)}">Supprimer</button></div><small>${esc(t?.bonus||'')}</small>${issues.length?`<p class="notice">À corriger : ${issues.map(esc).join(' · ')}</p>`:`<p class="status">Effectifs conformes aux contrôles disponibles</p>`}${ab&&issues.length===0&&t?.bonus?.includes('Aptitude de faction')?`<div class="notice"><strong>Aptitude : ${esc(ab.name)}</strong><br>${esc(ab.text)}</div>`:''}<div class="unitinarmy">${(d.units||[]).map(u=>`<div>${esc(u.name)} <small>· ${esc(u.role||'À définir')} · ${Number(u.power)||0} PR</small><button class="textbutton" data-move-unit="${esc(a.id)}:${esc(d.id)}:${esc(u.instanceId)}">Déplacer</button><button class="textbutton" data-remove-unit="${esc(a.id)}:${esc(d.id)}:${esc(u.instanceId)}">Retirer</button></div>`).join('')||'<small>Aucune unité affectée.</small>'}</div></div>`}).join(''):'<p class="notice">Aucun détachement. Créez-en un ci-dessus.</p>'}</div>${a.unassignedUnits.length?`<div class="notice"><strong>${a.unassignedUnits.length} unité(s) non affectée(s)</strong>${a.unassignedUnits.map(u=>`<div>${esc(u.name)} <button class="textbutton" data-assign-old="${esc(a.id)}:${esc(u.id)}">Affecter</button></div>`).join('')}</div>`:''}</article>`}).join(''):'<p class="notice">Aucune armée enregistrée pour le moment.</p>';
$$('[data-del-army]').forEach(b=>b.onclick=()=>{if(confirm('Supprimer cette armée et tous ses détachements ?')){armies=armies.filter(a=>a.id!==b.dataset.delArmy);saveArmies();renderAll()}});
$$('[data-del-det]').forEach(b=>b.onclick=()=>{const [aid,did]=b.dataset.delDet.split(':');const a=getArmy(aid);if(a&&confirm('Supprimer ce détachement ? Ses unités seront replacées dans les unités non affectées.')){const d=getDetachment(a,did);a.unassignedUnits.push(...(d?.units||[]));a.detachments=a.detachments.filter(x=>x.id!==did);saveArmies();renderAll()}});
$$('[data-assign-old]').forEach(b=>b.onclick=()=>{const [aid,uid]=b.dataset.assignOld.split(':');const a=getArmy(aid),u=a?.unassignedUnits.find(x=>String(x.id)===uid);if(!a||!u)return;if(!a.detachments.length){alert('Créez un détachement avant d’affecter cette unité.');return}const choice=prompt('Affecter à :\n'+a.detachments.map((d,i)=>`${i+1}. ${detName(d)}`).join('\n')+'\nSaisissez le numéro.');const d=a.detachments[Number(choice)-1];if(d){const role=prompt('Rôle tactique (QG, Troupes, Élite, Attaque rapide, Soutien, Aéronef, Fortification, Seigneur des Batailles ou À définir) :',u.role||'À définir')||'À définir';d.units.push({...u,instanceId:`unit-${Date.now()}`,role});a.unassignedUnits=a.unassignedUnits.filter(x=>String(x.id)!==uid);saveArmies();renderAll()}});
$$('[data-remove-unit]').forEach(b=>b.onclick=()=>{const [aid,did,uid]=b.dataset.removeUnit.split(':');const a=getArmy(aid),d=getDetachment(a,did);if(!d)return;const u=d.units.find(x=>x.instanceId===uid);d.units=d.units.filter(x=>x.instanceId!==uid);if(u)a.unassignedUnits.push(u);saveArmies();renderAll()});
$$('[data-move-unit]').forEach(b=>b.onclick=()=>{const [aid,did,uid]=b.dataset.moveUnit.split(':');const a=getArmy(aid),from=getDetachment(a,did),u=from?.units.find(x=>x.instanceId===uid);if(!u)return;const destinations=a.detachments.filter(d=>d.id!==did);if(!destinations.length){alert('Créez un autre détachement avant de déplacer cette unité.');return}const choice=prompt('Déplacer vers :\n'+destinations.map((d,i)=>`${i+1}. ${detName(d)}`).join('\n')+'\nSaisissez le numéro.');const target=destinations[Number(choice)-1];if(target){from.units=from.units.filter(x=>x.instanceId!==uid);target.units.push(u);saveArmies();renderAll()}});
renderArmyTarget();renderDetachmentSelectors();}
function renderRules(){$('#ruleList').innerHTML=rules.map((r,i)=>`<div class="item"><strong>${esc(r.title)}</strong><small>${esc(r.text)}</small><button class="secondary" style="float:right;padding:6px 9px" data-del-rule="${i}">Supprimer</button></div>`).join('');$$('[data-del-rule]').forEach(b=>b.onclick=()=>{rules.splice(+b.dataset.delRule,1);put('ac_rules',rules);renderRules()})}
function renderUnits(){const q=($('#unitSearch')?.value||'').trim().toLowerCase(),faction=$('#unitFaction')?.value||'Toutes';const filtered=units.filter(u=>(faction==='Toutes'||u.faction===faction)&&(!q||[u.name,u.faction,...(u.keywords||[]),...(u.factionKeywords||[])].join(' ').toLowerCase().includes(q)));$('#unitCount').textContent=`${filtered.length} fiche(s) affichée(s) · ${units.length} fiche(s) indexée(s)`;$('#unitList').innerHTML=filtered.length?filtered.map(u=>`<article class="unitcard"><div class="unithead"><div><span class="eyebrow">${esc(u.faction)} · ${u.power?`${u.power} PR`:`PR non renseigné`}</span><h3>${esc(u.name)}</h3><div class="roleline"><span>Rôle tactique</span><strong>${esc(u.tacticalRole||'À définir')}</strong>${u.roleVerified?'<em>✓ symbole officiel</em>':'<em>à vérifier</em>'}</div></div><button class="primary addunit" data-add-unit="${esc(u.id)}">Ajouter</button></div><div class="profilegrid">${Object.entries(u.profile||{}).map(([k,v])=>`<div><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('')}</div><details><summary>Armes, aptitudes et mots-clés</summary><div class="detailbody"><h4>Armes structurées</h4>${u.weapons?.length?u.weapons.map(w=>`<div class="weapon"><b>${esc(w.name)}</b><small>${esc(w.type)} · ${esc(w.range)} · A ${esc(w.attacks)} · PAp ${esc(w.pap)} · PAc ${esc(w.pac)} · ${esc(w.abilities)}</small></div>`).join(''):'<p>Voir le texte source ci-dessous.</p>'}<h4>Aptitudes (noms)</h4><p>${(u.abilities||[]).map(esc).join(' · ')}</p><h4>Mots-clés de faction</h4><p>${(u.factionKeywords||[]).map(esc).join(', ')}</p><h4>Mots-clés</h4><p>${(u.keywords||[]).map(esc).join(', ')}</p>${u.sourceText?`<h4>Transcription intégrale de la fiche PDF</h4><pre class="sourcetext">${esc(u.sourceText)}</pre>`:''}<small class="source">Source : ${esc(u.source||'')}</small><small class="source">${esc(u.dataStatus||'Fiche transcrite manuellement')}</small></div></details></article>`).join(''):'<p class="notice">Aucune fiche ne correspond.</p>';
$$('[data-add-unit]').forEach(b=>b.onclick=()=>{const a=getArmy($('#armyTarget')?.value),d=getDetachment(a,$('#detachmentTarget')?.value),u=units.find(x=>String(x.id)===b.dataset.addUnit);if(!a){alert('Créez d’abord une armée.');tab('armies');return}if(!d){alert('Créez puis sélectionnez un détachement avant d’ajouter une unité.');tab('armies');return}const role=u.tacticalRole||$('#unitRole')?.value||'À définir';d.units=d.units||[];d.units.push({instanceId:`unit-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,id:u.id,name:u.name,power:u.power||0,faction:u.faction,factionKeywords:u.factionKeywords||[],keywords:u.keywords||[],role});a.unassignedUnits=(a.unassignedUnits||[]).filter(x=>x.id!==u.id);saveArmies();renderArmies();alert(`${u.name} ajouté à ${detName(d)} avec le rôle ${role}${u.roleVerified?' (validé par la fiche officielle)':''}.`)})}
function orderLabel(v){return ({avance:'Avance',assaut:'Assaut',tir:'Tir Ajusté'})[v]||'Non défini'}
function orderFor(a,d){return orderLog[`${turn}:${a.id}:${d.id}`]||''}
function setOrder(a,d,value){const key=`${turn}:${a.id}:${d.id}`;if(value)orderLog[key]=value;else delete orderLog[key];put('ac_order_log',orderLog)}
function renderBattle(){const armySel=$('#battleArmy');if(armySel){armySel.innerHTML=armies.length?armies.map(a=>`<option value="${esc(a.id)}">${esc(a.name)}</option>`).join(''):'<option value="">Aucune armée</option>';if(battleArmyId&&getArmy(battleArmyId))armySel.value=battleArmyId;else{battleArmyId=armies[0]?.id||'';armySel.value=battleArmyId;put('ac_battle_army',battleArmyId)}}$('#turnNum').textContent=turn;$('#phases').innerHTML=phases.map(([name,desc],i)=>`<label class="phase ${done.includes(i)?'done':''}"><input type="checkbox" data-phase="${i}" ${done.includes(i)?'checked':''}><span>${name}<small>${desc}</small></span></label>`).join('');$$('[data-phase]').forEach(c=>c.onchange=()=>{const n=+c.dataset.phase;done=c.checked?[...new Set([...done,n])]:done.filter(x=>x!==n);put('ac_done',done);renderBattle()});const a=getArmy(battleArmyId),orders=$('#battleOrders');if(orders)orders.innerHTML=a?.detachments.length?a.detachments.map(d=>{const type=detachmentTypes[d.type],current=orderFor(a,d);const opts=[['avance','Avance','arrow-up'],['assaut','Assaut','swords'],['tir','Tir Ajusté','crosshair']];return `<div class="item"><strong>${esc(detName(d))}</strong><small>${(d.units||[]).length} unité(s)</small><div class="orderchoices">${opts.map(([v,label,ic])=>`<button class="${current===v?'primary':'secondary'}" data-order="${esc(d.id)}:${v}" ${type?.orderOnly&&type.orderOnly!==v?'disabled':''}>${label}</button>`).join('')}</div>${type?.orderOnly?`<small>Ordre imposé par la règle : ${orderLabel(type.orderOnly)}</small>`:''}<small>Ordre du tour ${turn} : <strong>${orderLabel(current)}</strong></small></div>`}).join(''):'<p class="notice">Aucun détachement dans cette armée. Ajoutez-en dans Mes armées.</p>';
$$('[data-order]').forEach(b=>b.onclick=()=>{const [did,v]=b.dataset.order.split(':');const army=getArmy(battleArmyId),d=getDetachment(army,did);if(!army||!d)return;const allowed=detachmentTypes[d.type]?.orderOnly;if(allowed&&allowed!==v)return;setOrder(army,d,v);renderBattle()});const hist=$('#orderHistory');if(hist){const entries=Object.entries(orderLog).filter(([k])=>k.includes(`:${battleArmyId}:`)).sort((x,y)=>Number(x[0].split(':')[0])-Number(y[0].split(':')[0]));hist.innerHTML=entries.length?entries.map(([k,v])=>{const [t,,did]=k.split(':'),d=getDetachment(a,did);return `<div class="item"><strong>Tour ${t} · ${esc(d?detName(d):'Détachement supprimé')}</strong><small>${orderLabel(v)}</small></div>`}).join(''):'<small>Aucun ordre enregistré.</small>'}}
$('#saveArmy').onclick=()=>{const name=$('#armyName').value.trim();if(!name){alert('Donnez un nom à votre armée.');return}armies.push({id:`army-${Date.now()}`,name,faction:$('#faction').value,detachments:[],unassignedUnits:[]});saveArmies();$('#armyName').value='';renderAll()};
$('#createDetachment').onclick=()=>{const a=getArmy($('#detachmentArmy').value),type=$('#detachmentType').value,t=detachmentTypes[type];if(!a||!t){alert('Sélectionnez une armée et un type de détachement.');return}let parentId='';if(t.kind==='special'){parentId=$('#parentDetachment').value;if(!parentId){alert('Un détachement spécial doit être rattaché à un détachement de base.');return}const siblings=a.detachments.filter(d=>d.parentId===parentId&&detachmentTypes[d.type]?.kind==='special');if(siblings.length>=3){alert('Cette formation de base possède déjà trois détachements spéciaux.');return}}if(t.unique&&a.detachments.some(d=>d.type===type)){alert('Ce détachement est limité à un exemplaire par armée.');return}a.detachments.push({id:`det-${Date.now()}`,type,parentId,customName:$('#detachmentName').value.trim(),units:[]});$('#detachmentName').value='';saveArmies();renderAll();alert(`${t.name} ajouté à ${a.name}.`)};
$('#exportData').onclick=()=>{const backup={format:'apocalypse-companion-backup',version:1,exportedAt:new Date().toISOString(),data:{ac_armies:armies,ac_rules:rules,ac_turn:turn,ac_done:done,ac_notes:notes,ac_battle_army:battleArmyId,ac_order_log:orderLog}};const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=`apocalypse-companion-${new Date().toISOString().slice(0,10)}.json`;link.click();URL.revokeObjectURL(url)};
$('#importData').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{const backup=JSON.parse(await file.text()),data=backup.data||backup;if(!Array.isArray(data.ac_armies))throw new Error('Fichier de sauvegarde invalide : liste des armées absente.');if(!confirm('Importer cette sauvegarde et remplacer les données locales actuelles ?'))return;armies=data.ac_armies;rules=Array.isArray(data.ac_rules)?data.ac_rules:[];turn=Math.max(1,Number(data.ac_turn)||1);done=Array.isArray(data.ac_done)?data.ac_done:[];notes=String(data.ac_notes||'');battleArmyId=String(data.ac_battle_army||armies[0]?.id||'');orderLog=data.ac_order_log&&typeof data.ac_order_log==='object'?data.ac_order_log:{};saveArmies();put('ac_rules',rules);put('ac_turn',turn);put('ac_done',done);put('ac_notes',notes);put('ac_battle_army',battleArmyId);put('ac_order_log',orderLog);renderAll();renderRules();$('#battleNotes').value=notes;alert('Sauvegarde importée.')}catch(err){alert(err.message||'Impossible de lire ce fichier JSON.')}finally{e.target.value=''}};
$('#saveRule').onclick=()=>{const title=$('#ruleTitle').value.trim(),text=$('#ruleText').value.trim();if(!title||!text){alert('Renseignez le titre et le contenu.');return}rules.push({title,text});put('ac_rules',rules);$('#ruleTitle').value='';$('#ruleText').value='';renderRules()};
$('#nextTurn').onclick=()=>{turn++;done=[];put('ac_turn',turn);put('ac_done',done);renderBattle()};$('#prevTurn').onclick=()=>{turn=Math.max(1,turn-1);done=[];put('ac_turn',turn);put('ac_done',done);renderBattle()};$('#battleNotes').value=notes;$('#saveNotes').onclick=()=>{notes=$('#battleNotes').value;put('ac_notes',notes);alert('Notes enregistrées sur cet appareil.')};
$('#unitSearch').oninput=renderUnits;$('#unitFaction').onchange=renderUnits;$('#armyTarget').onchange=renderDetachmentTarget;$('#detachmentArmy').onchange=renderParentDetachment;$('#detachmentType').onchange=()=>{const t=detachmentTypes[$('#detachmentType').value];$('#parentDetachment').disabled=t?.kind!=='special';renderParentDetachment()};$('#battleArmy').onchange=()=>{battleArmyId=$('#battleArmy').value;put('ac_battle_army',battleArmyId);renderBattle()};
function renderAll(){renderArmies();renderArmyTarget();renderDetachmentSelectors();renderBattle()}
/* La bibliothèque est rendue en premier : une erreur dans les données d'armée ne doit pas la masquer. */
try{renderUnits()}catch(err){console.error('Erreur bibliothèque Apocalypse Companion:',err);const count=$('#unitCount'),list=$('#unitList');if(count)count.textContent='Erreur de chargement du catalogue — consultez la console.';if(list)list.innerHTML='<p class="notice">Le catalogue n’a pas pu être affiché. Rechargez la page après avoir vérifié les données locales.</p>'}
try{renderAll()}catch(err){console.error('Erreur initialisation armées/bataille:',err)}
try{renderRules()}catch(err){console.error('Erreur règles sauvegardées:',err);const list=$('#ruleList');if(list)list.innerHTML='<p class="notice">Les notes sauvegardées sont illisibles. La bibliothèque reste disponible.</p>'}
try{renderBattle()}catch(err){console.error('Erreur initialisation bataille:',err)}
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js'));
