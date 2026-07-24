import { describe, test, expect } from 'vitest';

import { toArabic, toRoman } from './roman-numerals.js';

describe('Roman Numerals', () => {
  describe('toArabic', () => {
    test('All positive singles', () => {
      expect(toArabic('I')).toBe(1);
      expect(toArabic('V')).toBe(5);
      expect(toArabic('X')).toBe(10);
      expect(toArabic('L')).toBe(50);
      expect(toArabic('C')).toBe(100);
      expect(toArabic('D')).toBe(500);
      expect(toArabic('M')).toBe(1000);
    });
    test('All positive multiple', () => {
      expect(toArabic('II')).toBe(2);
      expect(toArabic('XX')).toBe(20);
      expect(toArabic('CC')).toBe(200);
      expect(toArabic('MM')).toBe(2000);
    });
    test('All positive combination', () => {
      expect(toArabic('VI')).toBe(6);
      expect(toArabic('XV')).toBe(15);
      expect(toArabic('CL')).toBe(150);
      expect(toArabic('MD')).toBe(1500);
    });
    test('All negtive combination', () => {
      expect(toArabic('IV')).toBe(4);
      expect(toArabic('IX')).toBe(9);
      expect(toArabic('IC')).toBe(99);
      expect(toArabic('VC')).toBe(95);
      expect(toArabic('XC')).toBe(90);
      expect(toArabic('IM')).toBe(999);
      expect(toArabic('VM')).toBe(995);
      expect(toArabic('XM')).toBe(990);
      expect(toArabic('LM')).toBe(950);
      expect(toArabic('CM')).toBe(900);
      expect(toArabic('MCM')).toBe(1900);
    });
  });

  describe('toRoman', () => {
    test('Direct values (single)', () => {
      expect(toRoman(1000)).toBe('M');
      expect(toRoman(3000)).toBe('MMM');
      expect(toRoman(5000)).toBe('MMMMM');
      expect(toRoman(500)).toBe('D');
      expect(toRoman(100)).toBe('C');
      expect(toRoman(200)).toBe('CC');
      expect(toRoman(50)).toBe('L');
      expect(toRoman(10)).toBe('X');
      expect(toRoman(20)).toBe('XX');
      expect(toRoman(5)).toBe('V');
      expect(toRoman(1)).toBe('I');
      expect(toRoman(2)).toBe('II');
    });
    test('Direct values (multi)', () => {
      expect(toRoman(1500)).toBe('MD');
      expect(toRoman(1100)).toBe('MC');
      expect(toRoman(1600)).toBe('MDC');
      expect(toRoman(1610)).toBe('MDCX');
      expect(toRoman(1650)).toBe('MDCL');
      expect(toRoman(1660)).toBe('MDCLX');
      expect(toRoman(1661)).toBe('MDCLXI');
      expect(toRoman(1665)).toBe('MDCLXV');
      expect(toRoman(1666)).toBe('MDCLXVI');
      expect(toRoman(2777)).toBe('MMDCCLXXVII');
    });
    test('Direct values (negated)', () => {
      expect(toRoman(999)).toBe('IM');
      expect(toRoman(995)).toBe('VM');
      expect(toRoman(990)).toBe('XM');
      expect(toRoman(950)).toBe('LM');
      expect(toRoman(900)).toBe('CM');
      expect(toRoman(499)).toBe('ID');
      expect(toRoman(495)).toBe('VD');
      expect(toRoman(490)).toBe('XD');
      expect(toRoman(450)).toBe('LD');
      expect(toRoman(400)).toBe('CD');
      expect(toRoman(99)).toBe('IC');
      expect(toRoman(95)).toBe('VC');
      expect(toRoman(90)).toBe('XC');
      expect(toRoman(49)).toBe('IL');
      expect(toRoman(45)).toBe('VL');
      expect(toRoman(40)).toBe('XL');
      expect(toRoman(9)).toBe('IX');
      expect(toRoman(4)).toBe('IV');
    });
  });
});
