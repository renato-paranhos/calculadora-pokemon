const API_BASE = "https://pokeapi.co/api/v2";
const CACHE_OFICIAIS = "pokeapi_lista_formas_cache_v3";
const CACHE_FORMAS = "pokeapi_formas_alternativas_cache_v1";
const CACHE_DETALHES = "pokeapi_detalhes_cache_v3";
const CACHE_GOLPES = "pokeapi_golpes_cache_v2";
const CACHE_LISTA_GOLPES = "pokeapi_lista_golpes_cache_v1";
const MEUS_KEY = "meus_pokemon_v1";
const MEUS_ARQUIVO = "meus-pokemon.json";
let meusPokemonArquivoCarregado = false;
let indiceEditando = null;
const CACHE_ITENS_BATALHA = "pokeapi_itens_batalha_cache_v1";
const CACHE_DETALHE_ITEM = "pokeapi_item_detalhes_cache_v1";
const CACHE_HABILIDADES = "pokeapi_habilidades_cache_v1";

const WEATHER_EFFECTS = {
  none: { label: "Nenhum (Clima Limpo)", multiplier: 1 },
  sun: { label: "Sol Forte", fire: 1.5, water: 0.5 },
  rain: { label: "Chuva", water: 1.5, fire: 0.5 },
  sandstorm: { label: "Tempestade de Areia", rockSpDef: 1.5 },
  snow: { label: "Neve", iceDef: 1.5 },
  hail: { label: "Granizo", multiplier: 1 },
  "harsh-sun": { label: "Sol Extremamente Forte", fire: 1.5, water: 0 },
  "heavy-rain": { label: "Chuva Pesada", water: 1.5, fire: 0 },
  "strong-winds": { label: "Ventos Fortes", multiplier: 1 }
};

const TERRAIN_RULES = {
  none: { label: "Nenhum (Sem Terreno)" },
  electric: { label: "Terreno Elétrico", boostType: "electric", powerMove: "rising-voltage" },
  grassy: { label: "Terreno Gramado", boostType: "grass", powerMoves: ["earthquake", "bulldoze", "magnitude"] },
  psychic: { label: "Terreno Psíquico", boostType: "psychic", powerMove: "expanding-force" },
  misty: { label: "Terreno de Névoa", powerMove: "misty-explosion" }
};

const TERRAIN_GAME_MULTIPLIERS = {
  "ultra-sun-ultra-moon": 1.5,
  "omega-ruby-alpha-sapphire": 1.5,
  "sword-shield": 1.3,
  "scarlet-violet": 1.3,
  "meu-jogo": 1.3,
  "shine-rage": 1.3
};

const ABILITY_EFFECTS = {
  "mold-breaker": { side: "atk", breakAbilities: true },
  "cloud-nine": { side: "atk", ignoresWeather: true },
  "air-lock": { side: "atk", ignoresWeather: true },
  "sand-force": { side: "atk", weather: "sandstorm", powerTypes: ["rock", "ground", "steel"], powerMult: 1.3 },
  "huge-power": { side: "atk", atkMult: 2 },
  "pure-power": { side: "atk", atkMult: 2 },
  "hustle": { side: "atk", atkMult: 1.5 },
  "guts": { side: "atk", atkMult: 1.5 },
  "solar-power": { side: "atk", spAtkMult: 1.5 },
  "gorilla-tactics": { side: "atk", atkMult: 1.5 },
  "technician": { side: "atk", maxBasePower: 60, powerMult: 1.5 },
  "iron-fist": { side: "atk", powerMult: 1.2, moveKeyword: ["punch"] },
  "strong-jaw": { side: "atk", powerMult: 1.5, moveKeyword: ["bite", "fang", "crunch"] },
  "tough-claws": { side: "atk", category: "physical", powerMult: 1.3 },
  "sheer-force": { side: "atk", powerMult: 1.3 },
  "adaptability": { side: "atk", overrideStab: 2 },
  "tinted-lens": { side: "atk", notVeryEffectiveMult: 2 },
  "blaze": { side: "atk", boostType: "fire", powerMult: 1.5 },
  "torrent": { side: "atk", boostType: "water", powerMult: 1.5 },
  "overgrow": { side: "atk", boostType: "grass", powerMult: 1.5 },
  "swarm": { side: "atk", boostType: "bug", powerMult: 1.5 },
  "levitate": { side: "def", immuneType: "ground" },
  "flash-fire": { side: "def", immuneType: "fire" },
  "water-absorb": { side: "def", immuneType: "water" },
  "storm-drain": { side: "def", immuneType: "water" },
  "dry-skin": { side: "def", immuneType: "water" },
  "volt-absorb": { side: "def", immuneType: "electric" },
  "lightning-rod": { side: "def", immuneType: "electric" },
  "motor-drive": { side: "def", immuneType: "electric" },
  "sap-sipper": { side: "def", immuneType: "grass" },
  "earth-eater": { side: "def", immuneType: "ground" },
  "wonder-guard": { side: "def", wonderGuard: true },
  "thick-fat": { side: "def", resistTypes: ["fire", "ice"], dmgMult: 0.5 },
  "heatproof": { side: "def", resistTypes: ["fire"], dmgMult: 0.5 },
  "purifying-salt": { side: "def", resistTypes: ["ghost"], dmgMult: 0.5 },
  "filter": { side: "def", superEffectiveMult: 0.75 },
  "solid-rock": { side: "def", superEffectiveMult: 0.75 },
  "prism-armor": { side: "def", superEffectiveMult: 0.75 },
  "multiscale": { side: "def", dmgMult: 0.5 },
  "shadow-shield": { side: "def", dmgMult: 0.5 },
  "fur-coat": { side: "def", defMult: 2 },
  "ice-scales": { side: "def", spDefMult: 2 }
};

const ITEM_MODIFIERS = {
  "choice-band": { stat: "attack", multiplier: 1.5 },
  "choice-specs": { stat: "special-attack", multiplier: 1.5 },
  "light-ball": { attack: 2, specialAttack: 2, species: ["pikachu"] },
  "thick-club": { attack: 2, species: ["cubone", "marowak"] },
  "deep-sea-tooth": { specialAttack: 2, species: ["clamperl"] },
  "assault-vest": { stat: "special-defense", multiplier: 1.5 },
  "eviolite": { stat: "defense-special-defense", multiplier: 1.5 },
  "deep-sea-scale": { stat: "special-defense", multiplier: 2, species: ["clamperl"] },
  "metal-powder": { stat: "defense", multiplier: 2, species: ["ditto"] },
  "life-orb": { finalDamage: 1.3 },
  "muscle-band": { physicalPower: 1.1 },
  "wise-glasses": { specialPower: 1.1 },
  "expert-belt": { superEffectiveDamage: 1.2 },
  "metronome": { metronome: true },
  "charcoal": { type: "fire", power: 1.2 }, "flame-plate": { type: "fire", power: 1.2 },
  "mystic-water": { type: "water", power: 1.2 }, "splash-plate": { type: "water", power: 1.2 },
  "miracle-seed": { type: "grass", power: 1.2 }, "meadow-plate": { type: "grass", power: 1.2 },
  "magnet": { type: "electric", power: 1.2 }, "zap-plate": { type: "electric", power: 1.2 },
  "never-melt-ice": { type: "ice", power: 1.2 }, "icicle-plate": { type: "ice", power: 1.2 },
  "black-belt": { type: "fighting", power: 1.2 }, "fist-plate": { type: "fighting", power: 1.2 },
  "poison-barb": { type: "poison", power: 1.2 }, "toxic-plate": { type: "poison", power: 1.2 },
  "soft-sand": { type: "ground", power: 1.2 }, "earth-plate": { type: "ground", power: 1.2 },
  "sharp-beak": { type: "flying", power: 1.2 }, "sky-plate": { type: "flying", power: 1.2 },
  "twisted-spoon": { type: "psychic", power: 1.2 }, "mind-plate": { type: "psychic", power: 1.2 },
  "silver-powder": { type: "bug", power: 1.2 }, "insect-plate": { type: "bug", power: 1.2 },
  "hard-stone": { type: "rock", power: 1.2 }, "stone-plate": { type: "rock", power: 1.2 },
  "spell-tag": { type: "ghost", power: 1.2 }, "spooky-plate": { type: "ghost", power: 1.2 },
  "dragon-fang": { type: "dragon", power: 1.2 }, "draco-plate": { type: "dragon", power: 1.2 },
  "black-glasses": { type: "dark", power: 1.2 }, "dread-plate": { type: "dark", power: 1.2 },
  "metal-coat": { type: "steel", power: 1.2 }, "iron-plate": { type: "steel", power: 1.2 },
  "fairy-feather": { type: "fairy", power: 1.2 }, "pixie-plate": { type: "fairy", power: 1.2 }
};

let metronomeUses = 0;

const TIPOS = [
  "normal", "fire", "water", "electric", "grass", "ice",
  "fighting", "poison", "ground", "flying", "psychic", "bug",
  "rock", "ghost", "dragon", "dark", "steel", "fairy"
];

const TYPE_CHART = {
  normal: { rock: 0.5, ghost: 0, steel: 0.5 },
  fire: { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water: { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  electric: { water: 2, electric: 0.5, grass: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  grass: { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
  ice: { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: 0.5 },
  poison: { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
  ground: { fire: 2, electric: 2, grass: 0.5, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying: { electric: 0.5, grass: 2, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic: { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug: { fire: 0.5, grass: 2, fighting: 0.5, poison: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5, fairy: 0.5 },
  rock: { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost: { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon: { dragon: 2, steel: 0.5, fairy: 0 },
  dark: { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
  steel: { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
  fairy: { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 }
};

let listaCompleta = [];
let atkAtual = null;
let defAtual = null;

function preencherSelectsTipos() {
  const opts = TIPOS.map(t => `<option value="${t}">${t.toUpperCase()}</option>`).join("");
  document.getElementById("moveType").innerHTML = opts;
  document.getElementById("customType1").innerHTML = opts;
  document.getElementById("customType2").innerHTML = `<option value="">Nenhum</option>${opts}`;
}

function lerMeusPokemon() {
  try {
    return JSON.parse(localStorage.getItem(MEUS_KEY) || "[]");
  } catch (error) {
    return [];
  }
}

async function carregarItensBatalha() {
  let itens = JSON.parse(localStorage.getItem(CACHE_ITENS_BATALHA) || "null");

  if (!Array.isArray(itens) || itens.length === 0) {
    itens = [];
    const categorias = ["held-items", "choice", "plates", "type-enhancement"];

    await Promise.all(categorias.map(async categoria => {
      try {
        const resposta = await fetch(`${API_BASE}/item-category/${categoria}`);
        if (!resposta.ok) return;
        const dados = await resposta.json();
        dados.items?.forEach(item => {
          if (item.name && !itens.includes(item.name)) itens.push(item.name);
        });
      } catch (error) {
        // Categoria indisponível: ignora e mantém as demais.
      }
    }));

    Object.keys(ITEM_MODIFIERS).forEach(nome => {
      if (!itens.includes(nome)) itens.push(nome);
    });

    itens.sort((a, b) => a.localeCompare(b));
    localStorage.setItem(CACHE_ITENS_BATALHA, JSON.stringify(itens));
  }

  const datalist = document.getElementById("lista-itens-batalha");
  if (datalist) {
    datalist.innerHTML = itens.map(nome => `<option value="${nome}">`).join("");
  }
}

async function buscarDetalhesItem(nomeItem) {
  const nome = nomeItem.trim().toLowerCase();
  if (!nome) return null;

  const cache = JSON.parse(localStorage.getItem(CACHE_DETALHE_ITEM) || "{}");
  if (cache[nome]) return cache[nome];

  try {
    const resposta = await fetch(`${API_BASE}/item/${encodeURIComponent(nome)}`);
    if (!resposta.ok) return null;
    const dados = await resposta.json();
    const efeito = dados.effect_entries?.find(entry => entry.language?.name === "en")
      || dados.effect_entries?.[0]
      || dados.flavor_text_entries?.find(entry => entry.language?.name === "en");

    const detalhe = {
      name: dados.name,
      shortEffect: efeito?.short_effect || efeito?.text || "Sem descrição disponível"
    };
    cache[nome] = detalhe;
    localStorage.setItem(CACHE_DETALHE_ITEM, JSON.stringify(cache));
    return detalhe;
  } catch (error) {
    return null;
  }
}

async function atualizarDescricaoItem(inputId, statusId) {
  const input = document.getElementById(inputId);
  const status = document.getElementById(statusId);
  if (!input || !status) return;

  const nome = input.value.trim().toLowerCase();
  if (!nome) {
    status.textContent = "Nenhum item aplicado.";
    calcularDano();
    return;
  }

  status.textContent = "Consultando efeito do item...";
  const detalhe = await buscarDetalhesItem(nome);
  if (detalhe) {
    status.textContent = detalhe.shortEffect;
  } else if (ITEM_MODIFIERS[nome]) {
    status.textContent = "Efeito matemático configurado para este item.";
  } else {
    status.textContent = "Item não reconhecido como modificador de dano.";
  }
  metronomeUses = 0;
  calcularDano();
}

async function carregarHabilidadesGerais() {
  let habilidades = JSON.parse(localStorage.getItem(CACHE_HABILIDADES) || "null");
  if (!Array.isArray(habilidades) || habilidades.length === 0) {
    try {
      const resposta = await fetch(`${API_BASE}/ability?limit=400&offset=0`);
      if (!resposta.ok) throw new Error("Falha ao carregar habilidades");
      const dados = await resposta.json();
      habilidades = dados.results.map(habilidade => habilidade.name).sort((a, b) => a.localeCompare(b));
      localStorage.setItem(CACHE_HABILIDADES, JSON.stringify(habilidades));
    } catch (error) {
      habilidades = Object.keys(ABILITY_EFFECTS).sort((a, b) => a.localeCompare(b));
    }
  }
  return habilidades;
}

async function preencherHabilidades(selectId, poke) {
  const select = document.getElementById(selectId);
  if (!select) return;

  let opcoes = [{ name: "none", isHidden: false }];
  if (poke?.origem === "oficial" && Array.isArray(poke.abilities)) {
    opcoes = opcoes.concat(poke.abilities);
  } else {
    const habilidades = await carregarHabilidadesGerais();
    opcoes = opcoes.concat(habilidades.map(name => ({ name, isHidden: false })));
  }

  const nomeAtual = select.value;
  select.innerHTML = opcoes.map(habilidade => {
    const nome = habilidade.name || habilidade;
    if (nome === "none") return '<option value="none">Nenhuma / Sem efeito</option>';
    const rotulo = nome.replace(/-/g, " ").replace(/\b\w/g, letra => letra.toUpperCase());
    const hidden = habilidade.isHidden || habilidade.is_hidden;
    return `<option value="${nome}">${rotulo}${hidden ? " (Hidden)" : ""}</option>`;
  }).join("");

  if (opcoes.some(habilidade => (habilidade.name || habilidade) === nomeAtual)) {
    select.value = nomeAtual;
  } else {
    select.value = "none";
  }
}

function habilidadeSelecionada(side) {
  const select = document.getElementById(side === "atk" ? "atkAbility" : "defAbility");
  const nome = select?.value?.trim().toLowerCase();
  if (!nome || nome === "none") return null;
  return { name: nome, effect: ABILITY_EFFECTS[nome] || null };
}

async function carregarMeusPokemonDoArquivo() {
  try {
    const resposta = await fetch(MEUS_ARQUIVO, { cache: "no-store" });
    if (!resposta.ok) throw new Error("Arquivo não encontrado");

    const pokemonArquivo = await resposta.json();
    if (!Array.isArray(pokemonArquivo)) throw new Error("Formato JSON inválido");

    meusPokemonArquivoCarregado = true;
    if (pokemonArquivo.length > 0) {
      localStorage.setItem(MEUS_KEY, JSON.stringify(pokemonArquivo));
    } else {
      const pokemonLocal = lerMeusPokemon();
      if (pokemonLocal.length > 0) {
        localStorage.setItem(MEUS_KEY, JSON.stringify(pokemonLocal));
      }
    }
    atualizarStatusArquivo("Arquivo externo carregado: " + MEUS_ARQUIVO);
  } catch (error) {
    meusPokemonArquivoCarregado = false;
    atualizarStatusArquivo("Arquivo externo não disponível. Usando localStorage.");
  }
}

function atualizarStatusArquivo(mensagem) {
  const status = document.getElementById("statusArquivoPokemon");
  if (status) status.textContent = mensagem;
}

function exportarMeusPokemon() {
  const dados = JSON.stringify(lerMeusPokemon(), null, 2);
  const blob = new Blob([dados], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = MEUS_ARQUIVO;
  link.click();
  URL.revokeObjectURL(url);
  atualizarStatusArquivo("Arquivo exportado. Substitua " + MEUS_ARQUIVO + " pelo download.");
}

async function importarMeusPokemon(input) {
  const arquivo = input.files?.[0];
  if (!arquivo) return;

  try {
    const pokemon = JSON.parse(await arquivo.text());
    if (!Array.isArray(pokemon)) throw new Error("O arquivo deve conter uma lista JSON.");
    localStorage.setItem(MEUS_KEY, JSON.stringify(pokemon));
    atualizarContadores();
    await carregarLista1050();
    atualizarStatusArquivo("Arquivo externo importado: " + arquivo.name);
  } catch (error) {
    alert("Não foi possível importar o arquivo: " + error.message);
  } finally {
    input.value = "";
  }
}

function atualizarContadores() {
  const meus = lerMeusPokemon();
  const totalGolpes = meus.reduce((acc, p) => acc + (p.moves ? p.moves.length : 0), 0);
  const contador = document.getElementById("contadoresSlots");
  if (contador) contador.textContent = `Meus Pokémon: ${meus.length}/25 | Golpes: ${totalGolpes}/9`;

  const lista = document.getElementById("meusList");
  if (!lista) return;
  if (meus.length === 0) {
    lista.innerHTML = '<p class="meus-list-empty">Nenhum Pokémon cadastrado ainda.</p>';
    return;
  }

  lista.innerHTML = meus.map((pokemon, indice) => {
    const tipos = (Array.isArray(pokemon.types) ? pokemon.types : []).join("/") || "Sem tipo";
    const golpes = Array.isArray(pokemon.moves) ? pokemon.moves : [];
    const nomesGolpes = golpes.map(golpe => golpe.name).filter(Boolean).join(", ");
    const nomeSeguro = escaparHTML(pokemon.nome || `Pokémon ${indice + 1}`);
    const tiposSeguros = escaparHTML(tipos);
    const golpesSeguros = escaparHTML(nomesGolpes);
    const resumoGolpes = golpesSeguros ? `<small class="meu-golpes">Golpes: ${golpesSeguros}</small>` : "";

    return `<article class="meu-item">
      <div class="meu-item-info">
        <strong>#${1026 + indice} ${nomeSeguro}</strong>
        <small>${tiposSeguros} • ${golpes.length} golpe(s)</small>
        ${resumoGolpes}
      </div>
      <div class="meu-item-actions">
        <button type="button" class="edit-pokemon-button" aria-label="Editar ${nomeSeguro}" onclick="editarMeuPokemon(${indice})">Editar</button>
        <button type="button" aria-label="Remover ${nomeSeguro}" onclick="removerMeuPokemon(${indice})">Remover</button>
      </div>
    </article>`;
  }).join("");
}

function escaparHTML(valor) {
  return String(valor).replace(/[&<>"']/g, caractere => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caractere]);
}

function adicionarLinhaGolpe() {
  const tbody = document.getElementById("customMovesTable");
  const tr = document.createElement("tr");
  const optsTipos = TIPOS.map(t => `<option value="${t}">${t.toUpperCase()}</option>`).join("");
  tr.innerHTML = `
    <td style="padding:4px;"><input type="text" class="g-nome" placeholder="Ex.: Chama Viva" style="margin:0;"></td>
    <td style="padding:4px;"><input type="number" class="g-poder" value="80" min="0" style="margin:0;"></td>
    <td style="padding:4px;"><select class="g-tipo" style="margin:0;">${optsTipos}</select></td>
    <td style="padding:4px;"><select class="g-cat" style="margin:0;"><option value="physical">Físico</option><option value="special">Especial</option><option value="status">Status</option></select></td>
    <td style="padding:4px;text-align:center;"><button type="button" onclick="this.closest('tr').remove()" style="margin:0;padding:6px 10px;background:#dc2626;">X</button></td>`;
  tbody.appendChild(tr);
}

async function carregarListaGolpesOficiais() {
  let golpes = JSON.parse(localStorage.getItem(CACHE_LISTA_GOLPES) || "null");
  if (!golpes || golpes.length === 0) {
    try {
      const res = await fetch(`${API_BASE}/move?limit=1000&offset=0`);
      if (!res.ok) return;
      const data = await res.json();
      golpes = data.results.map(m => m.name).sort();
      localStorage.setItem(CACHE_LISTA_GOLPES, JSON.stringify(golpes));
    } catch (e) {
      golpes = [];
    }
  }
  document.getElementById("lista-golpes-oficiais").innerHTML = golpes.map(nome => `<option value="${nome}">`).join("");
}

function adicionarLinhaGolpeExistente() {
  const tr = document.createElement("tr");
  const optsTipos = TIPOS.map(t => `<option value="${t}">${t.toUpperCase()}</option>`).join("");
  tr.innerHTML = `
    <td style="padding:4px;"><input type="text" list="lista-golpes-oficiais" class="m-nome" placeholder="Ex.: flamethrower" onchange="preencherDadosGolpeOficial(this)"></td>
    <td style="padding:4px;"><input type="number" class="m-power" value="0" min="0"></td>
    <td style="padding:4px;"><select class="m-type">${optsTipos}</select></td>
    <td style="padding:4px;"><select class="m-cat"><option value="physical">Físico</option><option value="special">Especial</option><option value="status">Status</option></select></td>
    <td style="padding:4px;"><button type="button" onclick="this.closest('tr').remove()" style="margin:0;padding:6px;background:#dc2626;">X</button></td>`;
  document.getElementById("existingMovesTable").appendChild(tr);
}

async function preencherDadosGolpeOficial(inputEl) {
  const moveName = inputEl.value.trim().toLowerCase();
  if (!moveName) return;
  const tr = inputEl.closest("tr");
  const cacheGolpes = JSON.parse(localStorage.getItem(CACHE_GOLPES) || "{}");
  let mData = cacheGolpes[moveName];

  if (!mData) {
    try {
      const res = await fetch(`${API_BASE}/move/${encodeURIComponent(moveName)}`);
      if (!res.ok) return;
      const json = await res.json();
      mData = { power: json.power || 0, type: json.type.name, category: json.damage_class.name };
      cacheGolpes[moveName] = mData;
      localStorage.setItem(CACHE_GOLPES, JSON.stringify(cacheGolpes));
    } catch (e) { return; }
  }
  tr.querySelector(".m-power").value = mData.power;
  tr.querySelector(".m-type").value = mData.type;
  tr.querySelector(".m-cat").value = mData.category;
}

async function salvarMeuPokemon() {
  const meus = lerMeusPokemon();
  if (indiceEditando === null && meus.length >= 25) return alert("Limite de 25 Pokémon atingido.");
  const nome = document.getElementById("customName").value.trim();
  if (!nome) return alert("Digite o nome do Pokémon.");

  const t1 = document.getElementById("customType1").value;
  const t2 = document.getElementById("customType2").value;
  const types = t2 && t2 !== t1 ? [t1, t2] : [t1];
  const stats = {
    hp: +document.getElementById("cHp").value || 80,
    attack: +document.getElementById("cAtk").value || 80,
    defense: +document.getElementById("cDef").value || 80,
    "special-attack": +document.getElementById("cSpA").value || 80,
    "special-defense": +document.getElementById("cSpD").value || 80
  };

  const moves = [];
  document.querySelectorAll("#customMovesTable tr").forEach(tr => {
    const nomeEl = tr.querySelector(".g-nome");
    if (!nomeEl?.value.trim()) return;
    moves.push({
      name: nomeEl.value.trim(),
      power: +tr.querySelector(".g-poder").value || 0,
      type: tr.querySelector(".g-tipo").value,
      category: tr.querySelector(".g-cat").value,
      isOfficial: false
    });
  });

  for (const tr of document.querySelectorAll("#existingMovesTable tr")) {
    const nomeEl = tr.querySelector(".m-nome");
    if (!nomeEl?.value.trim()) continue;
    if (+tr.querySelector(".m-power").value === 0) await preencherDadosGolpeOficial(nomeEl);
    moves.push({
      name: nomeEl.value.trim(),
      power: +tr.querySelector(".m-power").value || 0,
      type: tr.querySelector(".m-type").value,
      category: tr.querySelector(".m-cat").value,
      isOfficial: true
    });
  }

  const pokemonAtualizado = { nome, types, stats, moves };
  if (indiceEditando !== null) {
    meus[indiceEditando] = pokemonAtualizado;
    indiceEditando = null;
  } else {
    meus.push(pokemonAtualizado);
  }
  localStorage.setItem(MEUS_KEY, JSON.stringify(meus));
  limparFormularioPokemon();
  atualizarContadores();
  carregarLista1050();
}

async function editarMeuPokemon(idx) {
  const meus = lerMeusPokemon();
  const pokemon = meus[idx];
  if (!pokemon) return;

  indiceEditando = idx;
  document.getElementById("customName").value = pokemon.nome || "";
  document.getElementById("customType1").value = pokemon.types?.[0] || TIPOS[0];
  document.getElementById("customType2").value = pokemon.types?.[1] || "";
  document.getElementById("cHp").value = pokemon.stats?.hp ?? 80;
  document.getElementById("cAtk").value = pokemon.stats?.attack ?? 95;
  document.getElementById("cDef").value = pokemon.stats?.defense ?? 75;
  document.getElementById("cSpA").value = pokemon.stats?.["special-attack"] ?? 90;
  document.getElementById("cSpD").value = pokemon.stats?.["special-defense"] ?? 75;

  const customMovesTable = document.getElementById("customMovesTable");
  const existingMovesTable = document.getElementById("existingMovesTable");
  customMovesTable.innerHTML = "";
  existingMovesTable.innerHTML = "";

  const listaCache = JSON.parse(localStorage.getItem(CACHE_LISTA_GOLPES) || "[]");
  if (!Array.isArray(listaCache) || listaCache.length === 0) {
    await carregarListaGolpesOficiais();
  }
  const golpesOficiais = new Set([
    ...(Array.isArray(listaCache) ? listaCache : []),
    ...Array.from(document.querySelectorAll("#lista-golpes-oficiais option"), option => option.value)
  ].map(nome => String(nome).toLowerCase()));
  const cacheDetalhes = JSON.parse(localStorage.getItem(CACHE_GOLPES) || "{}");

  (Array.isArray(pokemon.moves) ? pokemon.moves : []).forEach(golpe => {
    const nomeGolpe = String(golpe.name || "").toLowerCase();
    const oficial = golpe.isOfficial === true
      || (golpe.isOfficial !== false && (golpesOficiais.has(nomeGolpe) || Boolean(cacheDetalhes[nomeGolpe])));

    if (oficial) {
      adicionarLinhaGolpeExistente();
      const linha = existingMovesTable.lastElementChild;
      linha.querySelector(".m-nome").value = golpe.name || "";
      linha.querySelector(".m-power").value = golpe.power ?? 0;
      linha.querySelector(".m-type").value = golpe.type || TIPOS[0];
      linha.querySelector(".m-cat").value = golpe.category || "physical";
    } else {
      adicionarLinhaGolpe();
      const linha = customMovesTable.lastElementChild;
      linha.querySelector(".g-nome").value = golpe.name || "";
      linha.querySelector(".g-poder").value = golpe.power ?? 80;
      linha.querySelector(".g-tipo").value = golpe.type || TIPOS[0];
      linha.querySelector(".g-cat").value = golpe.category || "physical";
    }
  });

  if (!customMovesTable.rows.length) adicionarLinhaGolpe();
  if (!existingMovesTable.rows.length) adicionarLinhaGolpeExistente();

  document.getElementById("saveCustomPokemon").textContent = "Atualizar Pokémon";
  document.getElementById("cancelEditPokemon").hidden = false;
  document.getElementById("customPokemonForm").scrollIntoView({ behavior: "smooth", block: "start" });
}

function limparFormularioPokemon() {
  document.getElementById("customName").value = "";
  document.getElementById("customType1").value = TIPOS[0];
  document.getElementById("customType2").value = "";
  document.getElementById("cHp").value = 80;
  document.getElementById("cAtk").value = 95;
  document.getElementById("cDef").value = 75;
  document.getElementById("cSpA").value = 90;
  document.getElementById("cSpD").value = 75;
  document.getElementById("customMovesTable").innerHTML = "";
  document.getElementById("existingMovesTable").innerHTML = "";
  adicionarLinhaGolpe();
  adicionarLinhaGolpeExistente();
  document.getElementById("saveCustomPokemon").textContent = "Salvar em Meus Pokémon";
  document.getElementById("cancelEditPokemon").hidden = true;
}

function cancelarEdicao() {
  indiceEditando = null;
  limparFormularioPokemon();
}

function removerMeuPokemon(idx) {
  const meus = lerMeusPokemon();
  meus.splice(idx, 1);
  localStorage.setItem(MEUS_KEY, JSON.stringify(meus));
  atualizarContadores();
  carregarLista1050();
}

function montarRotuloForma(pokemon) {
  if (!pokemon.forma) return pokemon.nome;

  const nomeBase = pokemon.nome.replace(/-/g, " ");
  const rotulos = {
    mega: "Mega Evolução",
    gmax: "Gigantamax",
    battle: "Forma exclusiva de batalha",
    regional: `Forma Regional: ${pokemon.forma}`
  };

  return `${nomeBase} — ${rotulos[pokemon.tipoForma] || `Forma: ${pokemon.forma}`}`;
}

async function buscarMetadadosForma(pokemon) {
  const cache = JSON.parse(localStorage.getItem(CACHE_FORMAS) || "{}");
  if (cache[pokemon.nome]) return cache[pokemon.nome];

  try {
    const pokemonRes = await fetch(`${API_BASE}/pokemon/${encodeURIComponent(pokemon.nome)}`);
    if (!pokemonRes.ok) return null;
    const pokemonData = await pokemonRes.json();

    for (const formInfo of pokemonData.forms || []) {
      const formRes = await fetch(formInfo.url);
      if (!formRes.ok) continue;
      const formData = await formRes.json();

      if (formData.is_mega) {
        const metadados = { forma: formData.form_name || "mega", tipoForma: "mega" };
        cache[pokemon.nome] = metadados;
        localStorage.setItem(CACHE_FORMAS, JSON.stringify(cache));
        return metadados;
      }

      const formName = (formData.form_name || "").toLowerCase();
      if (formName.includes("gmax") || formName.includes("gigantamax")) {
        const metadados = { forma: formName, tipoForma: "gmax" };
        cache[pokemon.nome] = metadados;
        localStorage.setItem(CACHE_FORMAS, JSON.stringify(cache));
        return metadados;
      }

      if (formName && /^(alola|galar|hisui|paldea)(-|$)/.test(formName)) {
        const metadados = { forma: formName, tipoForma: "regional" };
        cache[pokemon.nome] = metadados;
        localStorage.setItem(CACHE_FORMAS, JSON.stringify(cache));
        return metadados;
      }

      if (formData.is_battle_only) {
        const metadados = { forma: formName || "battle-only", tipoForma: "battle" };
        cache[pokemon.nome] = metadados;
        localStorage.setItem(CACHE_FORMAS, JSON.stringify(cache));
        return metadados;
      }

      if (formName) {
        const metadados = { forma: formName, tipoForma: "outra" };
        cache[pokemon.nome] = metadados;
        localStorage.setItem(CACHE_FORMAS, JSON.stringify(cache));
        return metadados;
      }
    }
  } catch (error) {
    return null;
  }

  cache[pokemon.nome] = null;
  localStorage.setItem(CACHE_FORMAS, JSON.stringify(cache));
  return null;
}

async function enriquecerFormasAlternativas(oficiais) {
  const candidatos = oficiais.filter(p => /-(mega|gmax|alola|galar|hisui|paldea|primal|battle|belle|cosplay|original|partner|starter|totem|own-tempo|eternamax|zen|dusk|midnight|school|busted|disguised|hangry|noice|crowned|roaming)/.test(p.nome));

  for (let i = 0; i < candidatos.length; i += 8) {
    const lote = candidatos.slice(i, i + 8);
    await Promise.all(lote.map(async pokemon => {
      const metadados = await buscarMetadadosForma(pokemon);
      if (metadados) Object.assign(pokemon, metadados);
    }));
  }

  return oficiais;
}

async function carregarLista1050() {
  let oficiais = JSON.parse(localStorage.getItem(CACHE_OFICIAIS) || "null");
  if (!oficiais || oficiais.length <= 1025) {
    try {
      const res = await fetch(`${API_BASE}/pokemon?limit=2000&offset=0`);
      if (!res.ok) throw new Error("Falha ao buscar lista");
      const data = await res.json();
      oficiais = data.results.map(p => {
        const id = Number(p.url.match(/\/pokemon\/(\d+)\/?$/)?.[1]);
        return { id, nome: p.name, origem: "oficial" };
      });
      oficiais = await enriquecerFormasAlternativas(oficiais);
      localStorage.setItem(CACHE_OFICIAIS, JSON.stringify(oficiais));
    } catch (e) {
      oficiais = [];
    }
  }

  const meus = lerMeusPokemon().map((p, idx) => ({ id: 1026 + idx, nome: p.nome, origem: "meu", dados: p }));
  listaCompleta = [...oficiais, ...meus];
  document.getElementById("lista-pokemon").innerHTML = listaCompleta
    .map(p => {
      if (p.origem !== "oficial") return `<option value="${p.nome} [#${p.id}]">${p.nome}</option>`;

      const rotulo = montarRotuloForma(p);
      const nomeSimples = p.nome.replace(/-/g, " ");
      const valorComForma = rotulo !== p.nome ? `${rotulo} [#${p.id}]` : `${nomeSimples} [#${p.id}]`;
      return `<option value="${valorComForma}">${nomeSimples}</option>`;
    })
    .join("");

  const datalistPokemon = document.getElementById("lista-pokemon");
  datalistPokemon.innerHTML = listaCompleta
    .map(p => {
      if (p.origem !== "oficial") return `<option value="${p.nome} [#${p.id}]">${p.nome}</option>`;

      const rotulo = montarRotuloForma(p);
      const nomeSimples = p.nome.replace(/-/g, " ");
      const valorComForma = rotulo !== p.nome ? `${rotulo} [#${p.id}]` : `${nomeSimples} [#${p.id}]`;
      return `<option value="${valorComForma}">${nomeSimples}</option>`;
    })
    .join("");

}

function calcStatReal(base, level, isHp) {
  if (isHp) return Math.floor(((2 * base + 31) * level) / 100) + level + 10;
  return Math.floor(((2 * base + 31) * level) / 100) + 5;
}

function encontrarItemNaLista(textoInput) {
  const limpo = textoInput.trim().toLowerCase();
  if (!limpo) return null;
  const limpoSemId = limpo.replace(/\s*\[#\d+\]$/, "").trim();

  const matchId = limpo.match(/(?:^#|\[#)(\d+)\]?$/);
  if (matchId) {
    const achado = listaCompleta.find(p => p.id === parseInt(matchId[1], 10));
    if (achado) return achado;
  }

  if (/^\d+$/.test(limpo)) {
    const achado = listaCompleta.find(p => p.id === parseInt(limpo, 10));
    if (achado) return achado;
  }

  const porRotulo = listaCompleta.find(p => {
    if (p.origem !== "oficial") return p.nome.toLowerCase() === limpoSemId;
    return montarRotuloForma(p).toLowerCase() === limpoSemId;
  });
  if (porRotulo) return porRotulo;

  const porNome = listaCompleta.find(p => p.nome.toLowerCompare?.() === limpoSemId);
  if (porNome) return porNome;

  return null;
}

async function obterDadosPokemon(textoInput, infoElId) {
  const infoEl = document.getElementById(infoElId);
  const item = encontrarItemNaLista(textoInput);
  if (!item) return null;
  if (item.origem === "meu" && item.dados) {
    infoEl.textContent = `Carregado: #${item.id} ${item.nome} (Personalizado)`;
    return { id: item.id, nome: item.nome, origem: "meu", types: item.dados.types, stats: item.dados.stats, customMoves: item.dados.moves };
  }
  const identificador = item.id || item.nome;
  const cacheDet = JSON.parse(localStorage.getItem(CACHE_DETALHES) || "{}");
  if (cacheDet[identificador]) {
    const c = cacheDet[identificador];
    infoEl.textContent = `Carregado: #${c.id} ${c.nome}`;
    return c;
  }
  try {
    infoEl.textContent = "Buscando na PokéAPI...";
    const res = await fetch(`${API_BASE}/pokemon/${encodeURIComponent(identificador)}`);
    if (!res.ok) {
      infoEl.textContent = "Pokémon não encontrado. Verifique o nome ou número.";
      return null;
    }
    const data = await res.json();
    const stats = {};
    data.stats.forEach(s => { stats[s.stat.name] = s.base_stat; });
    const obj = {
      id: data.id,
      nome: data.name,
      origem: "oficial",
      types: data.types.map(t => t.type.name),
      abilities: data.abilities.map(habilidade => ({
        name: habilidade.ability.name,
        isHidden: habilidade.is_hidden
      })),
      stats,
      moves: data.moves.map(m => ({ name: m.move.name, versions: m.version_group_details.map(v => v.version_group.name) }))
    };
    cacheDet[data.id] = obj;
    cacheDet[data.name] = obj;
    localStorage.setItem(CACHE_DETALHES, JSON.stringify(cacheDet));
    infoEl.textContent = `Carregado: #${obj.id} ${obj.nome}`;
    return obj;
  } catch (err) {
    infoEl.textContent = "Erro de rede ao consultar a PokéAPI.";
    return null;
  }
}

function filtrarTiposPorJogo(types, game) {
  const tipos = Array.isArray(types) ? types : [];
  if (game === "red-blue") return tipos.filter(t => t !== "steel" && t !== "dark" && t !== "fairy");
  if (["crystal", "emerald", "heartgold-soulsilver", "black-2-white-2"].includes(game)) return tipos.map(t => t === "fairy" ? "normal" : t);
  return tipos;
}

async function atualizarAtacante() {
  const val = document.getElementById("atkSearch").value;
  if (!val.trim()) return;
  const poke = await obterDadosPokemon(val, "atkInfo");
  if (!poke) return;
  atkAtual = poke;
  await preencherHabilidades("atkAbility", poke);
  const game = obterJogoEfetivo(document.getElementById("atkGame").value, poke);
  const lv = +document.getElementById("atkLevel").value || 50;
  const tiposAtivos = filtrarTiposPorJogo(poke.types, game);
  document.getElementById("atkTypes").innerHTML = tiposAtivos.map(t => `<span class="badge">${t}</span>`).join("");
  document.getElementById("atkStat").value = calcStatReal(poke.stats.attack, lv, false);
  document.getElementById("spAtkStat").value = calcStatReal(poke.stats["special-attack"], lv, false);

  const moveSel = document.getElementById("moveSelect");
  if (poke.origem === "meu") {
    const listaMeusGolpes = poke.customMoves || poke.moves || [];
    moveSel.innerHTML = listaMeusGolpes.length
      ? listaMeusGolpes.map((m, i) => `<option value="meu:${i}">${m.name} (${m.power} / ${m.type.toUpperCase()})</option>`).join("")
      : '<option value="">Sem golpes cadastrados</option>';
  } else {
    const filtrados = poke.moves.filter(m => m.versions.includes(game));
    const listaFinal = filtrados.length ? filtrados : poke.moves;
    moveSel.innerHTML = listaFinal.sort((a, b) => a.name.localeCompare(b.name)).map(m => `<option value="api:${m.name}">${m.name}</option>`).join("");
  }
  await aplicarGolpeSelecionado();
}

async function aplicarGolpeSelecionado() {
  metronomeUses = 0;
  const val = document.getElementById("moveSelect").value;
  const moveInfo = document.getElementById("moveInfo");
  if (!val) return;
  if (val.startsWith("meu:") && atkAtual) {
    const idx = parseInt(val.split(":")[1], 10);
    const m = atkAtual.customMoves[idx];
    if (m) {
      document.getElementById("movePower").value = m.power;
      document.getElementById("moveType").value = m.type;
      document.getElementById("moveCategory").value = m.category;
      moveInfo.textContent = `Golpe personalizado: ${m.name}`;
    }
    atualizarEfetividadeECalcular();
    return;
  }
  if (val.startsWith("api:")) {
    const moveName = val.split(":")[1];
    const cacheGolpes = JSON.parse(localStorage.getItem(CACHE_GOLPES) || "{}");
    let mData = cacheGolpes[moveName];
    if (!mData) {
      try {
        moveInfo.textContent = `Carregando dados de ${moveName}...`;
        const res = await fetch(`${API_BASE}/move/${encodeURIComponent(moveName)}`);
        if (!res.ok) throw new Error("Erro ao buscar golpe");
        const json = await res.json();
        mData = { power: json.power || 0, type: json.type.name, category: json.damage_class.name };
        cacheGolpes[moveName] = mData;
        localStorage.setItem(CACHE_GOLPES, JSON.stringify(cacheGolpes));
      } catch (err) {
        moveInfo.textContent = "Não foi possível carregar os detalhes deste golpe.";
        return;
      }
    }
    document.getElementById("movePower").value = mData.power;
    document.getElementById("moveType").value = mData.type;
    document.getElementById("moveCategory").value = mData.category;
    moveInfo.textContent = `Golpe: ${moveName} | Poder: ${mData.power} | Tipo: ${mData.type.toUpperCase()}`;
    atualizarEfetividadeECalcular();
  }
}

async function atualizarDefensor() {
  const val = document.getElementById("defSearch").value;
  if (!val.trim()) return;
  const poke = await obterDadosPokemon(val, "defInfo");
  if (!poke) return;
  defAtual = poke;
  await preencherHabilidades("defAbility", poke);
  const game = obterJogoEfetivo(document.getElementById("defGame").value, poke);
  const lv = +document.getElementById("defLevel").value || 50;
  const tiposAtivos = filtrarTiposPorJogo(poke.types, game);
  document.getElementById("defTypes").innerHTML = tiposAtivos.map(t => `<span class="badge">${t}</span>`).join("");
  document.getElementById("defHp").value = calcStatReal(poke.stats.hp, lv, true);
  document.getElementById("defStat").value = calcStatReal(poke.stats.defense, lv, false);
  document.getElementById("spDefStat").value = calcStatReal(poke.stats["special-defense"], lv, false);
  atualizarEfetividadeECalcular();
}

function calcularEfetividadeAutomatica() {
  if (!defAtual) return;
  const moveType = document.getElementById("moveType").value;
  const defGameSelecionado = document.getElementById("defGame").value;
  const defGame = obterJogoEfetivo(defGameSelecionado, defAtual);
  const defTypes = filtrarTiposPorJogo(defAtual.types, defGame);
  let mult = 1;
  defTypes.forEach(dt => { const row = TYPE_CHART[moveType] || {}; if (row[dt] !== undefined) mult *= row[dt]; });
  document.getElementById("effectiveness").value = mult;
}

function atualizarEfetividadeECalcular() {
  calcularEfetividadeAutomatica();
  calcularDano();
}

function obterClimaEfetivo() {
  const selecionado = document.getElementById("battleWeather")?.value || "none";
  const habilidades = [habilidadeSelecionada("atk")?.name, habilidadeSelecionada("def")?.name];
  if (habilidades.includes("cloud-nine") || habilidades.includes("air-lock")) return "none";
  return selecionado;
}

function obterNomeGolpeAtual() {
  const valor = document.getElementById("moveSelect")?.value || "";
  if (valor.startsWith("api:")) return valor.slice(4).toLowerCase();
  if (valor.startsWith("meu:") && atkAtual?.customMoves) {
    const indice = parseInt(valor.split(":")[1], 10);
    return String(atkAtual.customMoves[indice]?.name || "").trim().toLowerCase();
  }
  return "";
}

function ajustarPoderETipoPorClima(poder, tipo, categoria) {
  const clima = obterClimaEfetivo();
  const nomeGolpe = obterNomeGolpeAtual();

  let power = poder;
  let moveType = tipo;

  if (nomeGolpe === "weather-ball" && clima !== "none" && clima !== "strong-winds") {
    power = 100;
    if (["sun", "harsh-sun"].includes(clima)) moveType = "fire";
    else if (["rain", "heavy-rain"].includes(clima)) moveType = "water";
    else if (clima === "sandstorm") moveType = "rock";
    else if (["snow", "hail"].includes(clima)) moveType = "ice";

    const powerInput = document.getElementById("movePower");
    const typeInput = document.getElementById("moveType");
    if (powerInput) powerInput.value = 100;
    if (typeInput) typeInput.value = moveType;
    calcularEfetividadeAutomatica();
  }

  if (["solar-beam", "solar-blade"].includes(nomeGolpe) && ["rain", "sandstorm", "snow", "hail"].includes(clima)) {
    power = Math.floor(power * 0.5);
  }

  return { power, moveType };
}

function aplicarMultiplicadoresDefesaClima(def, spDef, cat) {
  const clima = obterClimaEfetivo();
  const tiposDefensor = filtrarTiposPorJogo(defAtual?.types || [], document.getElementById("defGame")?.value || "scarlet-violet");

  if (clima === "sandstorm" && cat === "special" && tiposDefensor.includes("rock")) {
    spDef = Math.floor(spDef * 1.5);
  }
  if (clima === "snow" && cat === "physical" && tiposDefensor.includes("ice")) {
    def = Math.floor(def * 1.5);
  }

  return { def, spDef };
}

function calcularEfetividadeClima(efetividade, moveType) {
  const clima = obterClimaEfetivo();
  if (clima !== "strong-winds" || !defAtual) return efetividade;

  const tiposDefensor = defAtual.types || [];
  if (!tiposDefensor.includes("flying") || efetividade < 2) return efetividade;

  const row = TYPE_CHART[moveType] || {};
  if (row["flying"] >= 2) {
    let mult = 1;
    tiposDefensor.forEach(tipo => {
      const valor = tipo === "flying" ? 1 : (row[tipo] !== undefined ? row[tipo] : 1);
      mult *= valor;
    });
    return mult;
  }

  return efetividade;
}

function calcularMultiplicadorClima(moveType) {
  const clima = obterClimaEfetivo();
  const efeitos = WEATHER_EFFECTS[clima];
  if (!efeitos) return { multiplier: 1, clima };

  if (["sun", "rain", "harsh-sun", "heavy-rain"].includes(clima)) {
    if (moveType === "fire" && efeitos.fire !== undefined) return { multiplier: efeitos.fire, clima };
    if (moveType === "water" && efeitos.water !== undefined) return { multiplier: efeitos.water, clima };
  }

  return { multiplier: 1, clima };
}

function isGrounded(pokemon, ability, item, game, attackerAbility = null) {
  const tipos = filtrarTiposPorJogo(pokemon?.types || [], game);
  const nomeHabilidade = typeof ability === "string" ? ability : ability?.name;
  const nomeItem = typeof item === "string" ? item : item?.name;
  const nomeHabilidadeAtacante = typeof attackerAbility === "string" ? attackerAbility : attackerAbility?.name;
  const quebraHabilidades = ["mold-breaker", "teravolt", "turboblaze"].includes(nomeHabilidadeAtacante);

  if (tipos.includes("flying")) return false;
  if (nomeHabilidade?.toLowerCase() === "levitate" && !quebraHabilidades) return false;
  if (nomeItem?.toLowerCase() === "air-balloon") return false;
  return true;
}

function motivoPokemonForaDoChao(pokemon, ability, item, game, attackerAbility = null) {
  const tipos = filtrarTiposPorJogo(pokemon?.types || [], game);
  const nomeHabilidade = typeof ability === "string" ? ability : ability?.name;
  const nomeItem = typeof item === "string" ? item : item?.name;
  const nomeHabilidadeAtacante = typeof attackerAbility === "string" ? attackerAbility : attackerAbility?.name;
  const quebraHabilidades = ["mold-breaker", "teravolt", "turboblaze"].includes(nomeHabilidadeAtacante);
  const motivos = [];

  if (tipos.includes("flying")) motivos.push("Voador");
  if (nomeHabilidade?.toLowerCase() === "levitate" && !quebraHabilidades) motivos.push("Levitate");
  if (nomeItem?.toLowerCase() === "air-balloon") motivos.push("Air Balloon");
  return motivos.join("/ ") || "fora do chão";
}

function calcularModificadoresTerreno(power, moveType) {
  const terreno = document.getElementById("battleTerrain")?.value || "none";
  const regra = TERRAIN_RULES[terreno] || TERRAIN_RULES.none;
  const nomeGolpe = obterNomeGolpeAtual();
  const habilidadeAtk = habilidadeSelecionada("atk");
  const habilidadeDef = habilidadeSelecionada("def");
  const itemAtk = nomeDoItem("atkItem");
  const itemDef = nomeDoItem("defItem");
  const jogoAtk = obterJogoEfetivo(document.getElementById("atkGame")?.value || "scarlet-violet", atkAtual);
  const jogoDef = obterJogoEfetivo(document.getElementById("defGame")?.value || "scarlet-violet", defAtual);
  const atacanteNoChao = isGrounded(atkAtual, habilidadeAtk, itemAtk, jogoAtk);
  const defensorNoChao = isGrounded(defAtual, habilidadeDef, itemDef, jogoDef, habilidadeAtk);
  const multiplicadorTerreno = TERRAIN_GAME_MULTIPLIERS[jogoAtk] || 1.3;
  const detalhes = [];
  let poder = power;
  let multiplicadorDano = 1;

  if (terreno === "none") {
    return { power: poder, multiplier: multiplicadorDano, terreno, label: regra.label, detalhes };
  }

  if (regra.boostType && moveType === regra.boostType) {
    if (atacanteNoChao) {
      multiplicadorDano *= multiplicadorTerreno;
      detalhes.push(`${regra.label}: ${multiplicadorTerreno}x`);
    } else {
      const motivo = motivoPokemonForaDoChao(atkAtual, habilidadeAtk, itemAtk, jogoAtk);
      detalhes.push(`Terreno ignorado (Atacante fora do chão: ${motivo})`);
    }
  }

  if (terreno === "electric" && nomeGolpe === regra.powerMove) {
    if (defensorNoChao) {
      poder = Math.floor(poder * 2);
      detalhes.push("Rising Voltage: poder x2 (Defensor no chão)");
    } else {
      const motivo = motivoPokemonForaDoChao(defAtual, habilidadeDef, itemDef, jogoDef, habilidadeAtk);
      detalhes.push(`Rising Voltage sem bônus (Defensor fora do chão: ${motivo})`);
    }
  }

  if (terreno === "grassy" && regra.powerMoves.includes(nomeGolpe)) {
    if (defensorNoChao) {
      multiplicadorDano *= 0.5;
      detalhes.push("Terreno Gramado: dano x0.5");
    } else {
      const motivo = motivoPokemonForaDoChao(defAtual, habilidadeDef, itemDef, jogoDef, habilidadeAtk);
      detalhes.push(`Terreno ignorado (Defensor fora do chão: ${motivo})`);
    }
  }

  if (terreno === "psychic" && nomeGolpe === regra.powerMove) {
    if (atacanteNoChao) {
      poder = Math.floor(poder * 1.5);
      detalhes.push("Expanding Force: poder x1.5");
    } else {
      const motivo = motivoPokemonForaDoChao(atkAtual, habilidadeAtk, itemAtk, jogoAtk);
      detalhes.push(`Expanding Force sem bônus (Atacante fora do chão: ${motivo})`);
    }
  }

  if (terreno === "misty" && moveType === "dragon") {
    if (defensorNoChao) {
      multiplicadorDano *= 0.5;
      detalhes.push("Terreno de Névoa: dano Dragão x0.5");
    } else {
      const motivo = motivoPokemonForaDoChao(defAtual, habilidadeDef, itemDef, jogoDef, habilidadeAtk);
      detalhes.push(`Terreno ignorado (Defensor fora do chão: ${motivo})`);
    }
  }

  if (terreno === "misty" && nomeGolpe === regra.powerMove) {
    if (atacanteNoChao) {
      poder = Math.floor(poder * 1.5);
      detalhes.push("Misty Explosion: poder x1.5");
    } else {
      const motivo = motivoPokemonForaDoChao(atkAtual, habilidadeAtk, itemAtk, jogoAtk);
      detalhes.push(`Misty Explosion sem bônus (Atacante fora do chão: ${motivo})`);
    }
  }

  return {
    power: poder,
    multiplier: multiplicadorDano,
    terreno,
    label: regra.label,
    detalhes: detalhes.length ? detalhes : ["sem modificador aplicável ao golpe"]
  };
}

function resumoTerreno(dadosTerreno) {
  return `Terreno: ${dadosTerreno.label} — ${dadosTerreno.detalhes.join("; ")}`;
}

function nomeEspecieBase(pokemon) {
  if (!pokemon) return "";
  const nome = String(pokemon.nome || pokemon.name || "").toLowerCase();
  return nome.split("-")[0];
}

function nomeDoItem(inputId) {
  const input = document.getElementById(inputId);
  return input ? input.value.trim().toLowerCase() : "";
}

function obterMultiplicadorMetronome() {
  return Math.min(2, 1 + (Math.max(0, metronomeUses) * 0.2));
}

function aplicarItensStats(atkBase, spAtkBase, defBase, spDefBase, cat) {
  let atk = atkBase;
  let spAtk = spAtkBase;
  let def = defBase;
  let spDef = spDefBase;

  const nomeAtkItem = nomeDoItem("atkItem");
  const efeitoAtkItem = ITEM_MODIFIERS[nomeAtkItem];
  if (efeitoAtkItem) {
    if (efeitoAtkItem.stat === "attack" && cat === "physical") atk = Math.floor(atk * efeitoAtkItem.multiplier);
    if (efeitoAtkItem.stat === "special-attack" && cat === "special") spAtk = Math.floor(spAtk * efeitoAtkItem.multiplier);

    if (efeitoAtkItem.attack && nomeEspecieBase(atkAtual) === "pikachu") atk = Math.floor(atk * efeitoAtkItem.attack);
    if (efeitoAtkItem.specialAttack && nomeEspecieBase(atkAtual) === "pikachu") spAtk = Math.floor(spAtk * efeitoAtkItem.specialAttack);
    if (efeitoAtkItem.attack && ["cubone", "marowak"].includes(nomeEspecieBase(atkAtual)) && cat === "physical") atk = Math.floor(atk * efeitoAtkItem.attack);
    if (efeitoAtkItem.specialAttack && nomeEspecieBase(atkAtual) === "clamperl" && cat === "special") spAtk = Math.floor(spAtk * efeitoAtkItem.specialAttack);
  }

  const nomeDefItem = nomeDoItem("defItem");
  const efeitoDefItem = ITEM_MODIFIERS[nomeDefItem];
  if (efeitoDefItem) {
    if (efeitoDefItem.stat === "defense-special-defense") {
      def = Math.floor(def * efeitoDefItem.multiplier);
      spDef = Math.floor(spDef * efeitoDefItem.multiplier);
    }
    if (efeitoDefItem.stat === "special-defense" && cat === "special") {
      if (!efeitoDefItem.species || efeitoDefItem.species.includes(nomeEspecieBase(defAtual))) {
        spDef = Math.floor(spDef * efeitoDefItem.multiplier);
      }
    }
    if (efeitoDefItem.stat === "defense" && cat === "physical" && nomeEspecieBase(defAtual) === "ditto") {
      def = Math.floor(def * efeitoDefItem.multiplier);
    }
  }

  return { atk, spAtk, def, spDef };
}

function calcularModificadoresPoder(cat, moveType, efetividade) {
  let powerMultiplier = 1;
  let finalDamageMultiplier = 1;
  const nomeAtkItem = nomeDoItem("atkItem");
  const efeitoAtkItem = ITEM_MODIFIERS[nomeAtkItem];

  if (efeitoAtkItem?.type === moveType) powerMultiplier *= efeitoAtkItem.power;
  if (nomeAtkItem === "muscle-band" && cat === "physical") powerMultiplier *= 1.1;
  if (nomeAtkItem === "wise-glasses" && cat === "special") powerMultiplier *= 1.1;
  if (nomeAtkItem === "life-orb") finalDamageMultiplier *= 1.3;
  if (nomeAtkItem === "expert-belt" && efetividade > 1) finalDamageMultiplier *= 1.2;
  if (nomeAtkItem === "metronome") finalDamageMultiplier *= obterMultiplicadorMetronome();

  return { powerMultiplier, finalDamageMultiplier };
}

function aplicarHabilidadesStats(atk, spAtk, def, spDef, cat) {
  const atkAbility = habilidadeSelecionada("atk");
  const defAbility = habilidadeSelecionada("def");
  const efeitoAtk = atkAbility?.effect;
  const efeitoDef = defAbility?.effect;

  if (efeitoAtk?.atkMult && cat === "physical") atk = Math.floor(atk * efeitoAtk.atkMult);
  if (efeitoAtk?.spAtkMult && cat === "special") {
    if (atkAbility.name !== "solar-power" || ["sun", "harsh-sun"].includes(obterClimaEfetivo())) {
      spAtk = Math.floor(spAtk * efeitoAtk.spAtkMult);
    }
  }
  if (efeitoDef?.defMult) def = Math.floor(def * efeitoDef.defMult);
  if (efeitoDef?.spDefMult && cat === "special") spDef = Math.floor(spDef * efeitoDef.spDefMult);

  return { atk, spAtk, def, spDef };
}

function calcularModificadoresHabilidade(cat, power, moveType, efetividade) {
  const atkAbility = habilidadeSelecionada("atk");
  const defAbility = habilidadeSelecionada("def");
  const efeitoAtk = atkAbility?.effect;
  const efeitoDef = defAbility?.effect;
  const habilidadeQuebra = atkAbility && ["mold-breaker", "teravolt", "turboblaze"].includes(atkAbility.name);
  let powerMultiplier = 1;
  let finalDamageMultiplier = 1;
  const habilidadesAtivas = [];
  const nomeGolpe = obterNomeGolpeAtual();

  if (efeitoAtk) {
    if (efeitoAtk.breakAbilities) habilidadesAtivas.push(atkAbility.name);
    if (efeitoAtk.maxBasePower && power <= efeitoAtk.maxBasePower) {
      powerMultiplier *= efeitoAtk.powerMult;
      habilidadesAtivas.push(atkAbility.name);
    }
    if (efeitoAtk.category === cat) {
      powerMultiplier *= efeitoAtk.powerMult;
      habilidadesAtivas.push(atkAbility.name);
    }
    if (efeitoAtk.moveKeyword?.some(keyword => nomeGolpe.includes(keyword))) {
      powerMultiplier *= efeitoAtk.powerMult;
      habilidadesAtivas.push(atkAbility.name);
    }
    if (efeitoAtk.boostType === moveType) {
      powerMultiplier *= efeitoAtk.powerMult;
      habilidadesAtivas.push(atkAbility.name);
    }
    if (efeitoAtk.powerMult && !efeitoAtk.maxBasePower && !efeitoAtk.category && !efeitoAtk.moveKeyword && !efeitoAtk.boostType) {
      powerMultiplier *= efeitoAtk.powerMult;
      habilidadesAtivas.push(atkAbility.name);
    }
    if (efeitoAtk.weather === obterClimaEfetivo() && efeitoAtk.powerTypes?.includes(moveType)) {
      powerMultiplier *= efeitoAtk.powerMult;
      habilidadesAtivas.push(atkAbility.name);
    }
  }

  if (!habilidadeQuebra && efeitoDef) {
    if (efeitoDef.immuneType === moveType) {
      return { imunidade: true, nomeHabilidade: defAbility.name, powerMultiplier, finalDamageMultiplier, habilidadesAtivas };
    }
    if (efeitoDef.wonderGuard && efetividade < 2) {
      return { imunidade: true, nomeHabilidade: defAbility.name, wonderGuard: true, powerMultiplier, finalDamageMultiplier, habilidadesAtivas };
    }
    if (efeitoDef.dmgMult && (!efeitoDef.resistTypes || efeitoDef.resistTypes.includes(moveType))) {
      finalDamageMultiplier *= efeitoDef.dmgMult;
      habilidadesAtivas.push(defAbility.name);
    }
    if (efeitoDef.superEffectiveMult && efetividade >= 2) {
      finalDamageMultiplier *= efeitoDef.superEffectiveMult;
      habilidadesAtivas.push(defAbility.name);
    }
  }

  if (efeitoAtk?.notVeryEffectiveMult && efetividade > 0 && efetividade < 1) {
    finalDamageMultiplier *= efeitoAtk.notVeryEffectiveMult;
    habilidadesAtivas.push(atkAbility.name);
  }

  return { powerMultiplier, finalDamageMultiplier, habilidadesAtivas: [...new Set(habilidadesAtivas)] };
}

function calcularDano() {
  const lv = +document.getElementById("atkLevel").value || 1;
  const powerOriginal = +document.getElementById("movePower").value || 0;
  const cat = document.getElementById("moveCategory").value;
  const moveTypeOriginal = document.getElementById("moveType").value;
  const effOriginal = +document.getElementById("effectiveness").value;
  const defHp = +document.getElementById("defHp").value || 1;

  const ajusteClima = ajustarPoderETipoPorClima(powerOriginal, moveTypeOriginal, cat);
  const moveType = ajusteClima.moveType;
  const ajusteTerreno = calcularModificadoresTerreno(ajusteClima.power, moveType);
  const power = ajusteTerreno.power;
  const textoTerreno = resumoTerreno(ajusteTerreno);
  const effAutomatico = +document.getElementById("effectiveness").value;
  const eff = calcularEfetividadeClima(effAutomatico || effOriginal, moveType);

  if (cat === "status" || power === 0) {
    document.getElementById("resultBox").innerHTML = `<div class="result-main">Golpe de Status ou Poder 0 — Dano: 0</div><div class="result-sub">${textoTerreno}</div>`;
    return;
  }
  const atkBase = cat === "physical" ? (+document.getElementById("atkStat").value || 1) : (+document.getElementById("spAtkStat").value || 1);
  const spAtkBase = +document.getElementById("spAtkStat").value || 1;
  const defBase = cat === "physical" ? (+document.getElementById("defStat").value || 1) : (+document.getElementById("spDefStat").value || 1);
  const spDefBase = +document.getElementById("spDefStat").value || 1;
  const statsComItens = aplicarItensStats(atkBase, spAtkBase, defBase, spDefBase, cat);
  const statsComHabilidades = aplicarHabilidadesStats(
    statsComItens.atk,
    statsComItens.spAtk,
    statsComItens.def,
    statsComItens.spDef,
    cat
  );
  const statsComClima = aplicarMultiplicadoresDefesaClima(
    cat === "physical" ? statsComHabilidades.def : statsComHabilidades.def,
    cat === "special" ? statsComHabilidades.spDef : statsComHabilidades.spDef,
    cat
  );
  const atk = cat === "physical" ? statsComHabilidades.atk : statsComHabilidades.spAtk;
  const def = cat === "physical" ? statsComClima.def : statsComClima.spDef;

  const modificadoresHabilidade = calcularModificadoresHabilidade(cat, power, moveType, eff);
  if (modificadoresHabilidade.imunidade) {
    document.getElementById("resultBox").innerHTML = modificadoresHabilidade.wonderGuard
      ? `<div class="result-main">Dano: 0 — Wonder Guard bloqueou o golpe</div><div class="result-sub">Habilidade ativa: wonder-guard | ${textoTerreno}</div>`
      : `<div class="result-main">Dano: 0 — Imunidade por ${modificadoresHabilidade.nomeHabilidade}</div><div class="result-sub">Habilidade ativa: ${modificadoresHabilidade.nomeHabilidade} | ${textoTerreno}</div>`;
    return;
  }

  const atkGameSelecionado = document.getElementById("atkGame").value;
  const atkGame = obterJogoEfetivo(atkGameSelecionado, atkAtual);
  const atkTypes = filtrarTiposPorJogo(atkAtual?.types, atkGame);
  const atkAbility = habilidadeSelecionada("atk");
  const stabBase = atkTypes.includes(moveType) ? (atkAbility?.effect?.overrideStab || 1.5) : 1;
  const stab = stabBase;
  const dadosClima = calcularMultiplicadorClima(moveType);
  const multiplicadorClima = dadosClima.multiplier;
  const modificadores = calcularModificadoresPoder(cat, moveType, eff);
  const powerComItens = Math.max(0, Math.floor(power * modificadores.powerMultiplier * modificadoresHabilidade.powerMultiplier));

  const step1 = Math.floor((2 * lv) / 5) + 2;
  const step2 = Math.floor((step1 * powerComItens * atk) / def);
  const baseDamage = Math.floor(step2 / 50) + 2;
  const critMult = atkGame === "red-blue" ? 2 : 1.5;
  const calcFinal = (roll, isCrit) => {
    let d = baseDamage;
    if (isCrit) d = Math.floor(d * critMult);
    d = Math.floor(d * roll);
    d = Math.floor(d * stab);
    d = Math.floor(d * eff);
    d = Math.floor(d * modificadores.finalDamageMultiplier);
    d = Math.floor(d * modificadoresHabilidade.finalDamageMultiplier);
    d = Math.floor(d * multiplicadorClima);
    d = Math.floor(d * ajusteTerreno.multiplier);
    return eff === 0 || multiplicadorClima === 0 ? 0 : Math.max(1, d);
  };
  const minDmg = calcFinal(0.85, false);
  const maxDmg = calcFinal(1.0, false);
  const critMin = calcFinal(0.85, true);
  const critMax = calcFinal(1.0, true);
  const minPct = ((minDmg / defHp) * 100).toFixed(1);
  const maxPct = ((maxDmg / defHp) * 100).toFixed(1);
  const atkItemNome = nomeDoItem("atkItem") || "Nenhum";
  const defItemNome = nomeDoItem("defItem") || "Nenhum";
  const atkAbilityNome = habilidadeSelecionada("atk")?.name || "Nenhuma";
  const defAbilityNome = habilidadeSelecionada("def")?.name || "Nenhuma";
  const habilidadesAtivas = modificadoresHabilidade.habilidadesAtivas?.join(", ") || "Nenhuma";
  const climaAtivo = WEATHER_EFFECTS[dadosClima.clima]?.label || "Nenhum";
  document.getElementById("resultBox").innerHTML = `<div class="result-main">Dano: ${minDmg} – ${maxDmg} (${minPct}% – ${maxPct}% do HP)</div><div class="result-sub"> Crítico: ${critMin} – ${critMax} | STAB: ${stab}x | Efetividade: ${eff}x | Habilidade Atacante: ${atkAbilityNome} | Habilidade Defensor: ${defAbilityNome} | Habilidades ativadas: ${habilidadesAtivas} | Item Atacante: ${atkItemNome} | Item Defensor: ${defItemNome} | HP Defensor: ${defHp} | Clima: ${climaAtivo} (${dadosClima.multiplier}x) | ${textoTerreno}</div>`;
  if (nomeDoItem("atkItem") === "metronome") metronomeUses = Math.min(5, metronomeUses + 1);
}

["change", "blur"].forEach(evt => {
  document.getElementById("atkSearch").addEventListener(evt, atualizarAtacante);
  document.getElementById("defSearch").addEventListener(evt, atualizarDefensor);
});
document.getElementById("atkSearch").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); atualizarAtacante(); } });
document.getElementById("defSearch").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); atualizarDefensor(); } });
document.getElementById("atkGame").addEventListener("change", atualizarAtacante);
document.getElementById("atkLevel").addEventListener("input", () => {
  if (atkAtual) {
    const lv = +document.getElementById("atkLevel").value || 50;
    document.getElementById("atkStat").value = calcStatReal(atkAtual.stats.attack, lv, false);
    document.getElementById("spAtkStat").value = calcStatReal(atkAtual.stats["special-attack"], lv, false);
  }
  calcularDano();
});
document.getElementById("defGame").addEventListener("change", atualizarDefensor);
document.getElementById("defLevel").addEventListener("input", () => {
  if (defAtual) {
    const lv = +document.getElementById("defLevel").value || 50;
    document.getElementById("defHp").value = calcStatReal(defAtual.stats.hp, lv, true);
    document.getElementById("defStat").value = calcStatReal(defAtual.stats.defense, lv, false);
    document.getElementById("spDefStat").value = calcStatReal(defAtual.stats["special-defense"], lv, false);
  }
  calcularDano();
});
document.getElementById("moveSelect").addEventListener("change", aplicarGolpeSelecionado);
document.getElementById("moveType").addEventListener("change", atualizarEfetividadeECalcular);
document.getElementById("atkItem").addEventListener("change", () => atualizarDescricaoItem("atkItem", "atkItemEffect"));
document.getElementById("defItem").addEventListener("change", () => atualizarDescricaoItem("defItem", "defItemEffect"));
document.getElementById("atkAbility").addEventListener("change", calcularDano);
document.getElementById("defAbility").addEventListener("change", calcularDano);
document.getElementById("battleWeather").addEventListener("change", calcularDano);
document.getElementById("battleTerrain").addEventListener("change", calcularDano);
["atkStat", "spAtkStat", "movePower", "moveCategory", "defHp", "defStat", "spDefStat", "effectiveness"]
  .forEach(id => document.getElementById(id).addEventListener("input", calcularDano));

async function selecionarAba(nomeAba) {
  const abas = ["calculadora", "cadastro"];
  abas.forEach(nome => {
    const ativa = nome === nomeAba;
    document.getElementById(`tab-${nome}`).style.display = ativa ? "block" : "none";
    const botao = document.getElementById(`tab-button-${nome}`);
    botao.classList.toggle("active", ativa);
    botao.setAttribute("aria-selected", String(ativa));
  });

  if (nomeAba === "calculadora") {
    await carregarLista1050();
  }
}

document.getElementById("tab-button-calculadora").addEventListener("click", () => selecionarAba("calculadora"));
document.getElementById("tab-button-cadastro").addEventListener("click", () => selecionarAba("cadastro"));

async function inicializarAplicacao() {
  preencherSelectsTipos();
  adicionarLinhaGolpe();
  adicionarLinhaGolpeExistente();
  await carregarMeusPokemonDoArquivo();
  await carregarItensBatalha();
  await carregarHabilidadesGerais();
  atualizarContadores();
  await carregarLista1050();
  await carregarListaGolpesOficiais();
}

inicializarAplicacao();

function obterJogoEfetivo(selectedGame, pokemon) {
  if (selectedGame !== "shine-rage") return selectedGame;
  return pokemon?.origem === "meu" ? "shine-rage" : "scarlet-violet";
}
