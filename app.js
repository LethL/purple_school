class Person {
    race;
    name;
    language;

    constructor(race, name, language) {
        this.race = race;
        this.name = name;
        this.language = language;
    }

    speak() {
        console.log(this.name, this.language);
    }
}

class Ork extends Person {
    weapon;
    constructor(race, name, language, weapon) {
        super(race, name, language)
        this.weapon = weapon;
    }

    speak() {
        console.log(this.name + "ork", this.language + "ork");
    }

    hit() {
        console.log(this.weapon);
    }
}

class Elf extends Person {
    spell;
    constructor(race, name, language, spell) {
        super(race, name, language)
        this.spell = spell;
    }

    speak() {
        console.log(this.name + "elf", this.language + "elf");
    }

    createSpell() {
        console.log(this.spell)
    }
}