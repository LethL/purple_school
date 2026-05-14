const data = fetch('https://pokeapi.co/api/v2/pokemon/ditto')
.then(response => response.json())
.then(res => fetch(res.abilities[0].ability.url))
.then(response => response.json())
.then(res => console.log(res.effect_entries.find((e) => e.language.name === 'en').effect))
.catch(err => console.error(err));