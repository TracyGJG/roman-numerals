/*
I	1
V	5
X	10
L	50
C	100
D	500
M	1000

IM  999
VM  995
XM  990
LM  950
CM  900

ID  499
VD  495
XD  490
LD  450
CD  400

IC  99
VC  95
XC  90

IL  49
VL  45
XL  40

IX  9
IV  4

*/

const ROMAN = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

export function toArabic(roman) {
  return [...roman]
    .reverse()
    .reduce(
      (arabic, letter, index, _roman) =>
        arabic +
        (ROMAN[letter] < ROMAN[_roman[index - 1]] ? -1 : 1) * ROMAN[letter],
      0,
    );
}

export function toRoman(arabic) {
  return Object.entries(ROMAN)
    .sort((a, b) => b[1] - a[1])
    .reduce((roman, [letter, value], index, ARABIC) => {
      if (arabic) {
        const result = Math.floor(arabic / value);
        const remain = arabic % value;

        roman.push(letter.repeat(result));
        arabic -= result * value;

        const neg = ARABIC.find(
          ([_, val], index) =>
            val == value - remain && val < value / 2 && val < value,
        ) ?? ['', 0];

        if (neg[1]) {
          roman.push(neg[0], letter);
          arabic -= value - neg[1];
        }
      }
      return roman;
    }, [])
    .join('');
}
