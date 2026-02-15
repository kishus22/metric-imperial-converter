function ConvertHandler() {

  const galToL = 3.78541;
  const lbsToKg = 0.453592;
  const miToKm = 1.60934;

  const validUnits = ['gal', 'l', 'mi', 'km', 'lbs', 'kg'];

  // ===============================
  // GET NUMBER
  // ===============================
  this.getNum = function(input) {

    const result = input.match(/^[^a-zA-Z]*/)[0];

    // default to 1
    if (result === '') return 1;

    // double fraction
    if ((result.match(/\//g) || []).length > 1) {
      return 'invalid number';
    }

    // fraction
    if (result.includes('/')) {
      const parts = result.split('/');
      if (parts.length !== 2) return 'invalid number';

      const numerator = parseFloat(parts[0]);
      const denominator = parseFloat(parts[1]);

      if (isNaN(numerator) || isNaN(denominator)) {
        return 'invalid number';
      }

      return numerator / denominator;
    }

    const num = parseFloat(result);
    if (isNaN(num)) return 'invalid number';

    return num;
  };

  // ===============================
  // GET UNIT
  // ===============================
  this.getUnit = function(input) {

    const match = input.match(/[a-zA-Z]+$/);
    if (!match) return 'invalid unit';

    let unit = match[0].toLowerCase();

    if (!validUnits.includes(unit)) {
      return 'invalid unit';
    }

    // return capital L for liters
    if (unit === 'l') return 'L';

    return unit;
  };

  // ===============================
  // GET RETURN UNIT
  // ===============================
  this.getReturnUnit = function(initUnit) {

    switch(initUnit.toLowerCase()) {
      case 'gal': return 'L';
      case 'l': return 'gal';
      case 'mi': return 'km';
      case 'km': return 'mi';
      case 'lbs': return 'kg';
      case 'kg': return 'lbs';
    }
  };

  // ===============================
  // SPELL OUT UNIT
  // ===============================
  this.spellOutUnit = function(unit) {

    switch(unit.toLowerCase()) {
      case 'gal': return 'gallons';
      case 'l': return 'liters';
      case 'mi': return 'miles';
      case 'km': return 'kilometers';
      case 'lbs': return 'pounds';
      case 'kg': return 'kilograms';
    }
  };

  // ===============================
  // CONVERT
  // ===============================
  this.convert = function(initNum, initUnit) {

    let result;

    switch(initUnit.toLowerCase()) {
      case 'gal': result = initNum * galToL; break;
      case 'l': result = initNum / galToL; break;
      case 'mi': result = initNum * miToKm; break;
      case 'km': result = initNum / miToKm; break;
      case 'lbs': result = initNum * lbsToKg; break;
      case 'kg': result = initNum / lbsToKg; break;
    }

    return parseFloat(result.toFixed(5));
  };

  // ===============================
  // GET STRING
  // ===============================
  this.getString = function(initNum, initUnit, returnNum, returnUnit) {
    return `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`;
  };

}

module.exports = ConvertHandler;
