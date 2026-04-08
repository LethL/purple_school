class Billing {
    _amount = 0;

    constructor(amount = 0) {
        this._amount = amount;
    }

    get amount() {
        return this._amount;
    }

    calculateTotal() {
        return this._amount;
    }
}

class FixedBilling extends Billing {}

class HourBilling extends Billing {
    _hours = 0;

    constructor(amount, hours) {
        super(amount);
        this._hours = hours;
    }

    calculateTotal() {
        return this._amount * this._hours;
    }
}

class ItemBilling extends Billing {
    _items = 0;

    constructor(amount, items) {
        super(amount);
        this._items = items;
    }

    calculateTotal() {
        return this._amount * this._items;
    }
}